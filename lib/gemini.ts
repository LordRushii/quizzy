import { GoogleGenerativeAI, Part } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

export interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface FlashcardItem {
  front: string;
  back: string;
}

export type GeneratedContent =
  | { mode: "quiz"; items: QuizQuestion[] }
  | { mode: "flashcard"; items: FlashcardItem[] };

export async function generateQuizOrFlashcard(
  notes: string,
  mode: "quiz" | "flashcard",
  count: number = 10,
  fileData?: { mimeType: string, base64: string }
): Promise<GeneratedContent> {
  const model = genAI.getGenerativeModel({
    model: "gemini-2.0-flash",
    generationConfig: {
      responseMimeType: "application/json",
      temperature: 0.3,
    },
  });

  const sourceDescription = fileData
    ? "the document/file provided"
    : `the study notes below:\n\n${notes}`;

  const quizPrompt = `You are a quiz generator. Based on ${sourceDescription}, generate exactly ${count} multiple-choice quiz questions.

STRICT RULES:
- Return ONLY a raw JSON array. No markdown, no code fences, no explanation.
- Each item MUST have exactly these fields: "question", "options", "correctIndex", "explanation"
- "options" MUST be an array of exactly 4 strings, each prefixed with "A. ", "B. ", "C. ", "D. "
- "correctIndex" MUST be an integer 0-3 matching the correct option
- "explanation" MUST be a concise 1-2 sentence explanation of the correct answer
- Generate exactly ${count} questions, no more, no less

OUTPUT FORMAT (return this exact structure, no wrapper):
[
  {
    "question": "What is ...?",
    "options": ["A. ...", "B. ...", "C. ...", "D. ..."],
    "correctIndex": 0,
    "explanation": "... because ..."
  }
]`;

  const flashcardPrompt = `You are a flashcard generator. Based on ${sourceDescription}, generate exactly ${count} flashcard pairs.

STRICT RULES:
- Return ONLY a raw JSON array. No markdown, no code fences, no explanation.
- Each item MUST have exactly two fields: "front" and "back"
- "front" is a concise question or term (max 15 words)
- "back" is the clear, direct answer or definition (max 30 words)
- Generate exactly ${count} flashcards, no more, no less

OUTPUT FORMAT (return this exact structure, no wrapper):
[
  {
    "front": "What is ...?",
    "back": "It is ..."
  }
]`;

  const prompt = mode === "quiz" ? quizPrompt : flashcardPrompt;

  const parts: Part[] = [];

  if (fileData) {
    parts.push({
      inlineData: {
        mimeType: fileData.mimeType,
        data: fileData.base64,
      },
    });
  }

  // If there's text notes alongside the file, we can optionally append them. But mostly text or file.
  if (notes) {
      parts.push({ text: prompt + `\n\nAdditional Notes:\n${notes}` });
  } else {
      parts.push({ text: prompt });
  }

  const result = await model.generateContent(parts);
  const text = result.response.text();
  const parsed = JSON.parse(text);

  if (!Array.isArray(parsed)) {
    throw new Error("Gemini did not return a JSON array.");
  }

  if (mode === "quiz") {
    return { mode: "quiz", items: parsed as QuizQuestion[] };
  } else {
    return { mode: "flashcard", items: parsed as FlashcardItem[] };
  }
}
