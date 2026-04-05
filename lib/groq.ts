import Groq from "groq-sdk";

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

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
  count: number = 10
): Promise<GeneratedContent> {
  const quizPrompt = `You are a quiz generator. Based on the study notes below, generate exactly ${count} multiple-choice quiz questions.

STUDY NOTES:
${notes}

STRICT RULES:
- Return ONLY a valid JSON object. No markdown, no code fences, no introductory text.
- The JSON object MUST contain a single key "items" which is an array.
- Each item in the array MUST have exactly these fields: "question", "options", "correctIndex", "explanation"
- "options" MUST be an array of exactly 4 strings, each prefixed with "A. ", "B. ", "C. ", "D. "
- "correctIndex" MUST be an integer 0-3 matching the correct option
- "explanation" MUST be a concise 1-2 sentence explanation of the correct answer
- Generate exactly ${count} questions, no more, no less

OUTPUT FORMAT (return a JSON object):
{
  "items": [
    {
      "question": "What is ...?",
      "options": ["A. ...", "B. ...", "C. ...", "D. ..."],
      "correctIndex": 0,
      "explanation": "... because ..."
    }
  ]
}`;

  const flashcardPrompt = `You are a flashcard generator. Based on the study notes below, generate exactly ${count} flashcard pairs.

STUDY NOTES:
${notes}

STRICT RULES:
- Return ONLY a valid JSON object. No markdown, no code fences, no introductory text.
- The JSON object MUST contain a single key "items" which is an array.
- Each item MUST have exactly two fields: "front" and "back"
- "front" is a concise question or term (max 15 words)
- "back" is the clear, direct answer or definition (max 30 words)
- Generate exactly ${count} flashcards, no more, no less

OUTPUT FORMAT (return a JSON object):
{
  "items": [
    {
      "front": "What is ...?",
      "back": "It is ..."
    }
  ]
}`;

  const prompt = mode === "quiz" ? quizPrompt : flashcardPrompt;

  const chatCompletion = await groq.chat.completions.create({
    messages: [
      {
        role: "user",
        content: prompt
      }
    ],
    model: "llama-3.1-8b-instant",
    temperature: 0.3,
    response_format: { type: "json_object" },
  });

  const text = chatCompletion.choices[0]?.message?.content || "";
  let parsed;
  try {
    parsed = JSON.parse(text);
  } catch (e) {
    throw new Error("Failed to parse JSON from Groq response.");
  }

  if (!parsed || !Array.isArray(parsed.items)) {
    throw new Error("Groq API did not return the expected JSON format with an 'items' array.");
  }

  if (mode === "quiz") {
    return { mode: "quiz", items: parsed.items as QuizQuestion[] };
  } else {
    return { mode: "flashcard", items: parsed.items as FlashcardItem[] };
  }
}
