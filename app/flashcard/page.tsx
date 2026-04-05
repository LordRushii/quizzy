"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Flashcard } from "@/components/Flashcard";
import { ChevronLeft, ChevronRight, LayoutGrid } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

const cards = [
  { front: "What is SSR?", back: "Server-Side Rendering" },
  { front: "What is SSG?", back: "Static Site Generation" },
  { front: "What is ISR?", back: "Incremental Static Regeneration" },
  { front: "Define Hydration", back: "The process of attaching event listeners to static HTML" },
];

export default function FlashcardsPage() {
  const [current, setCurrent] = useState(0);

  return (
    <div className="min-h-screen bg-[#FDFCF8] dark:bg-background flex flex-col p-6 md:p-12">
      <header className="flex items-center justify-between mb-12">
        <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
          {cards.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={cn(
                "w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all border-2 shrink-0",
                current === i 
                  ? "bg-primary text-primary-foreground border-primary shadow-md scale-110" 
                  : "bg-card text-muted-foreground border-border hover:border-primary/50"
              )}
            >
              {i + 1}
            </button>
          ))}
        </div>
        
        <Button variant="outline" className="gap-2 rounded-xl border-2 font-bold shadow-sm" asChild>
          <Link href="/quiz">
            <LayoutGrid className="h-4 w-4" />
            Switch Quiz
          </Link>
        </Button>
      </header>

      <main className="flex-1 flex items-center justify-center py-8">
        <Flashcard 
          key={current} // Key to reset flip state
          front={cards[current].front}
          back={cards[current].back} 
        />
      </main>

      <footer className="mt-auto flex justify-between items-center max-w-lg w-full mx-auto">
        <Button
          variant="ghost"
          size="lg"
          onClick={() => setCurrent(Math.max(0, current - 1))}
          disabled={current === 0}
          className="gap-2 font-bold text-lg"
        >
          <ChevronLeft className="h-6 w-6" />
          Previous
        </Button>
        
        <Button
          variant="default"
          size="lg"
          onClick={() => setCurrent(Math.min(cards.length - 1, current + 1))}
          disabled={current === cards.length - 1}
          className="gap-2 font-bold text-lg px-8 rounded-2xl shadow-lg"
        >
          Next
          <ChevronRight className="h-6 w-6" />
        </Button>
      </footer>
    </div>
  );
}
