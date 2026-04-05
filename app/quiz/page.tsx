"use client";

import { useState } from "react";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { QuizQuestion } from "@/components/QuizQuestion";
import { ChevronLeft, ChevronRight, LayoutGrid } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

const questions = [
  {
    question: "What is Next.js 15 primary focus?",
    options: ["Performance & Reliability", "New Design Language", "Removing React Support", "Mobile-only Features"],
  },
  {
    question: "Which hook is used for client-side navigation in Next.js?",
    options: ["useRouter", "useEffect", "useSearchParams", "usePathname"],
  },
  {
    question: "Tailwind CSS is a...",
    options: ["Utility-first CSS framework", "Backend database", "JavaScript bundler", "UI library for Python"],
  },
];

export default function QuizPage() {
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const router = useRouter();

  const handleSelect = (index: number) => {
    setAnswers({ ...answers, [current]: index });
  };

  const next = () => {
    if (current < questions.length - 1) {
      setCurrent(current + 1);
    } else {
      router.push("/results");
    }
  };

  const prev = () => {
    if (current > 0) setCurrent(current - 1);
  };

  const progress = ((current + 1) / questions.length) * 100;

  return (
    <div className="min-h-screen bg-[#FDFCF8] dark:bg-background flex flex-col p-6 md:p-12">
      <header className="flex items-center justify-between mb-12">
        <div className="flex-1 max-w-xl pr-8">
           <Progress value={progress} className="h-3 rounded-full" />
           <p className="mt-2 text-sm font-bold text-muted-foreground uppercase tracking-wider">
             Question {current + 1} of {questions.length}
           </p>
        </div>
        
        <Button variant="outline" className="gap-2 rounded-xl border-2 font-bold shadow-sm" asChild>
          <Link href="/flashcard">
            <LayoutGrid className="h-4 w-4" />
            Switch Flash
          </Link>
        </Button>
      </header>

      <main className="flex-1 flex items-center justify-center py-12">
        <QuizQuestion
          question={questions[current].question}
          options={questions[current].options}
          selectedOption={answers[current]}
          onSelect={handleSelect}
        />
      </main>

      <footer className="mt-auto flex justify-between items-center max-w-2xl w-full mx-auto">
        <Button
          variant="ghost"
          size="lg"
          onClick={prev}
          disabled={current === 0}
          className="gap-2 font-bold text-lg"
        >
          <ChevronLeft className="h-6 w-6" />
          Previous
        </Button>
        
        <Button
          variant="default"
          size="lg"
          onClick={next}
          className="gap-2 font-bold text-lg px-8 rounded-2xl shadow-lg"
        >
          {current === questions.length - 1 ? "Finish" : "Next"}
          <ChevronRight className="h-6 w-6" />
        </Button>
      </footer>
    </div>
  );
}
