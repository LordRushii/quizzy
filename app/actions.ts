"use server";

import { redirect } from "next/navigation";
import { isRedirectError } from "next/dist/client/components/redirect-error";
import { generateQuizOrFlashcard } from "@/lib/groq";
import PDFParser from "pdf2json";
import mammoth from "mammoth";
import { ConvexHttpClient } from "convex/browser";
import { api } from "@/convex/_generated/api";

export type ActionResult =
  | { success: true }
  | { success: false; error: string };

const convex = new ConvexHttpClient(process.env.NEXT_PUBLIC_CONVEX_URL!);

function extractPDFText(buffer: Buffer): Promise<string> {
  return new Promise((resolve, reject) => {
    const pdfParser = new (PDFParser as any)(null, 1); // 1 = flag to extract text
    
    pdfParser.on("pdfParser_dataError", (errData: any) => {
      reject(errData.parserError);
    });
    
    pdfParser.on("pdfParser_dataReady", () => {
      resolve(pdfParser.getRawTextContent());
    });
    
    pdfParser.parseBuffer(buffer);
  });
}

export async function generateContent(formData: FormData): Promise<ActionResult> {
  const mode = formData.get("mode") as "quiz" | "flashcard";
  const notesText = formData.get("notes") as string || "";
  const file = formData.get("file") as File | null;

  let finalContent = notesText;

  if (file && file.size > 0) {
    try {
      const buffer = Buffer.from(await file.arrayBuffer());
      
      if (file.type === "application/pdf" || file.name.endsWith(".pdf")) {
        const text = await extractPDFText(buffer);
        finalContent += "\n\n" + text;
      } else if (file.name.endsWith(".docx")) {
        const result = await mammoth.extractRawText({ buffer });
        finalContent += "\n\n" + result.value;
      } else if (file.type === "text/plain") {
        finalContent += "\n\n" + buffer.toString('utf-8');
      }
    } catch (e) {
      console.error("Server-side extraction error:", e);
      return { success: false, error: "Failed to extract text from file. Please paste notes instead." };
    }
  }

  if (!finalContent || finalContent.trim().length < 10) {
    return { success: false, error: "Please provide study notes or a non-empty file." };
  }

  try {
    const result = await generateQuizOrFlashcard(finalContent.trim(), mode, 10);
    
    let topicName = notesText.trim().split("\n")[0].substring(0, 40) || "Study Session";
    if (file && file.name) {
      topicName = file.name;
    }

    await convex.mutation(api.history.saveHistory, {
      topic: topicName,
      mode: mode,
      data: result.items as any,
    });

    const encoded = encodeURIComponent(JSON.stringify(result.items));

    if (mode === "quiz") {
      redirect(`/quiz?data=${encoded}`);
    } else {
      redirect(`/flashcard?data=${encoded}`);
    }
  } catch (e) {
    if (isRedirectError(e)) throw e;
    const message = e instanceof Error ? e.message : "Something went wrong at the AI model. Try again.";
    return { success: false, error: message };
  }
}
