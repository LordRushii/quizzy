"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { QuizQuestion } from "@/components/QuizQuestion";
import { ChevronLeft, ChevronRight, LayoutGrid, Loader2 } from "lucide-react";
import Link from "next/link";

interface Question {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

const FALLBACK: Question[] = [
  {
    question: "What is Next.js 15 primary focus?",
    options: [
      "A. Performance & Reliability",
      "B. New Design Language",
      "C. Removing React Support",
      "D. Mobile-only Features",
    ],
    correctIndex: 0,
    explanation: "Next.js 15 focuses on performance and reliability improvements.",
  },
  {
    question: "Which hook is used for client-side navigation in Next.js?",
    options: ["A. useRouter", "B. useEffect", "C. useSearchParams", "D. usePathname"],
    correctIndex: 0,
    explanation: "useRouter provides access to the router instance for programmatic navigation.",
  },
  {
    question: "Tailwind CSS is a...",
    options: [
      "A. Utility-first CSS framework",
      "B. Backend database",
      "C. JavaScript bundler",
      "D. UI library for Python",
    ],
    correctIndex: 0,
    explanation: "Tailwind CSS is a utility-first CSS framework for building modern designs.",
  },
];

function QuizContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [questions, setQuestions] = useState<Question[]>(FALLBACK);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [revealed, setRevealed] = useState<Record<number, boolean>>({});

  useEffect(() => {
    const raw = searchParams.get("data");
    if (raw) {
      try {
        const parsed = JSON.parse(decodeURIComponent(raw)) as Question[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          setQuestions(parsed);
        }
      } catch {
        // fallback to default questions
      }
    }
  }, [searchParams]);

  const handleSelect = (index: number) => {
    if (revealed[current]) return;
    setAnswers({ ...answers, [current]: index });
    setRevealed({ ...revealed, [current]: true });
  };

  const next = () => {
    if (current < questions.length - 1) {
      setCurrent(current + 1);
    } else {
      const score = Object.entries(answers).filter(
        ([i, ans]) => ans === questions[Number(i)].correctIndex
      ).length;
      router.push(`/results?score=${score}&total=${questions.length}`);
    }
  };

  const prev = () => {
    if (current > 0) setCurrent(current - 1);
  };

  const progress = ((current + 1) / questions.length) * 100;
  const currentQ = questions[current];

  return (
    <div className="min-h-screen bg-[#FDFCF8] dark:bg-background flex flex-col p-4 md:p-12">
      <header className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8 md:mb-12">
        <div className="flex-1 w-full md:max-w-xl md:pr-8">
          <Progress value={progress} className="h-2 md:h-3 rounded-full" />
          <p className="mt-2 text-[10px] md:text-sm font-bold text-muted-foreground uppercase tracking-widest">
            Question {current + 1} of {questions.length}
          </p>
        </div>

        <Button
          variant="outline"
          size="sm"
          className="w-full md:w-auto gap-2 rounded-xl border-2 font-bold shadow-sm"
          asChild
        >
          <Link href="/flashcard">
            <LayoutGrid className="h-4 w-4" />
            Switch Flash
          </Link>
        </Button>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center gap-6 py-6 md:py-12">
        <QuizQuestion
          question={currentQ.question}
          options={currentQ.options}
          selectedOption={answers[current]}
          correctOption={revealed[current] ? currentQ.correctIndex : undefined}
          onSelect={handleSelect}
        />

        {revealed[current] && currentQ.explanation && (
          <div className="w-full max-w-2xl mx-auto px-4 md:px-0">
            <div className="bg-primary/5 border border-primary/20 rounded-2xl px-5 py-4 text-sm md:text-base text-left text-foreground/80">
              <span className="font-bold text-primary">Explanation: </span>
              {currentQ.explanation}
            </div>
          </div>
        )}
      </main>

      <footer className="mt-auto flex flex-row gap-4 justify-between items-center max-w-2xl w-full mx-auto pb-4">
        <Button
          variant="ghost"
          size="lg"
          onClick={prev}
          disabled={current === 0}
          className="gap-1 md:gap-2 font-bold text-base md:text-lg px-2 md:px-4"
        >
          <ChevronLeft className="h-5 w-5 md:h-6 md:w-6" />
          Previous
        </Button>

        <Button
          variant="default"
          size="lg"
          onClick={next}
          disabled={!revealed[current] && answers[current] === undefined}
          className="gap-1 md:gap-2 font-bold text-base md:text-lg px-6 md:px-8 rounded-xl md:rounded-2xl shadow-lg"
        >
          {current === questions.length - 1 ? "Finish" : "Next"}
          <ChevronRight className="h-5 w-5 md:h-6 md:w-6" />
        </Button>
      </footer>
    </div>
  );
}

export default function QuizPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-[#FDFCF8] dark:bg-background">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      }
    >
      <QuizContent />
    </Suspense>
  );
}
