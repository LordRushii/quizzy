"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { ScoreCircle } from "@/components/ScoreCircle";
import { Button } from "@/components/ui/button";
import { Home, RotateCcw, Loader2 } from "lucide-react";
import Link from "next/link";

function ResultsContent() {
  const searchParams = useSearchParams();
  const score = Number(searchParams.get("score") ?? 8);
  const total = Number(searchParams.get("total") ?? 10);

  const percentage = Math.round((score / total) * 100);
  const message =
    percentage >= 80 ? "Excellent!" : percentage >= 60 ? "Well Done!" : "Keep Practicing!";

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
          <h2 className="text-3xl font-black">{message}</h2>
          <p className="text-muted-foreground font-medium uppercase tracking-widest text-sm">
            Your final score
          </p>
        </div>

        <ScoreCircle score={score} total={total} />

        <div className="flex flex-col sm:flex-row gap-4 w-full justify-center">
          <Button
            size="lg"
            variant="outline"
            className="h-14 px-8 rounded-2xl font-bold text-base gap-3 border-2"
            asChild
          >
            <Link href="/">
              <Home className="h-5 w-5" />
              New Quiz
            </Link>
          </Button>
          <Button
            size="lg"
            className="h-14 px-8 rounded-2xl font-bold text-base gap-3 shadow-xl hover:scale-105 transition-transform"
            asChild
          >
            <Link href="/">
              <RotateCcw className="h-5 w-5" />
              Try Again
            </Link>
          </Button>
        </div>
      </main>
    </div>
  );
}

export default function ResultsPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-[#FDFCF8] dark:bg-background">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      }
    >
      <ResultsContent />
    </Suspense>
  );
}
