"use client";

import { ScoreCircle } from "@/components/ScoreCircle";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { CheckCircle2, Home, RotateCcw } from "lucide-react";
import Link from "next/link";

const reviews = [
  { question: "What is Next.js 15 primary focus?", answer: "Performance & Reliability", correct: true },
  { question: "Which hook is used for client-side navigation in Next.js?", answer: "useRouter", correct: true },
  { question: "Tailwind CSS is a...", answer: "Utility-first CSS framework", correct: true },
];

export default function ResultsPage() {
  return (
    <div className="min-h-screen bg-[#FDFCF8] dark:bg-background p-6 md:p-12 flex flex-col items-center">
      <div className="w-full max-w-2xl flex items-center justify-start mb-8">
        <Button variant="ghost" className="gap-2 font-bold rounded-xl" asChild>
          <Link href="/">
            <Home className="h-5 w-5" />
            Home
          </Link>
        </Button>
      </div>

      <main className="w-full max-w-2xl flex flex-col items-center space-y-12">
        <div className="text-center space-y-4">
             <h2 className="text-3xl font-black">Well Done!</h2>
             <p className="text-muted-foreground font-medium uppercase tracking-widest text-sm">Your final score</p>
        </div>

        <ScoreCircle score={8} total={10} />

        <div className="w-full space-y-4">
          <h3 className="text-xl font-bold px-2">Review Results</h3>
          <div className="space-y-3">
            {reviews.map((item, i) => (
              <Card key={i} className="p-5 border-2 rounded-2xl flex items-start gap-4 bg-card/50">
                <CheckCircle2 className="h-6 w-6 text-green-500 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <p className="font-bold text-foreground/90">{item.question}</p>
                  <p className="text-sm text-muted-foreground">Correct answer: <span className="text-primary font-medium">{item.answer}</span></p>
                </div>
              </Card>
            ))}
          </div>
        </div>

        <Button size="lg" className="h-16 px-12 rounded-3xl font-bold text-lg gap-3 shadow-xl hover:scale-105 transition-transform" asChild>
           <Link href="/quiz">
            <RotateCcw className="h-6 w-6" />
            Retry Quiz
           </Link>
        </Button>
      </main>
    </div>
  );
}
