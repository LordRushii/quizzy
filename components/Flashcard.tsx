"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { Card } from "@/components/ui/card";

interface FlashcardProps {
  front: string;
  back: string;
}

export function Flashcard({ front, back }: FlashcardProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div 
      className="perspective-1000 w-full max-w-lg h-[400px] cursor-pointer"
      onClick={() => setIsFlipped(!isFlipped)}
    >
      <div className={cn(
        "relative w-full h-full transition-transform duration-500 transform-style-3d",
        isFlipped ? "rotate-y-180" : ""
      )}>
        {/* Front */}
        <Card className="absolute inset-0 flex flex-col items-center justify-center p-12 backface-hidden border-2 shadow-xl bg-card">
          <div className="absolute top-4 left-4 text-[10px] uppercase tracking-widest text-muted-foreground font-bold">Question</div>
          <p className="text-2xl font-medium text-center leading-relaxed italic text-foreground">
            {front}
          </p>
          <div className="mt-auto text-xs text-muted-foreground animate-pulse">
            Tap to flip
          </div>
        </Card>

        {/* Back */}
        <Card className="absolute inset-0 flex flex-col items-center justify-center p-12 backface-hidden rotate-y-180 border-2 shadow-xl bg-muted/30">
          <div className="absolute top-4 left-4 text-[10px] uppercase tracking-widest text-muted-foreground font-bold">Answer</div>
          <p className="text-2xl font-bold text-center leading-relaxed text-primary">
            {back}
          </p>
          <div className="mt-auto text-xs text-muted-foreground">
            Tap to see question
          </div>
        </Card>
      </div>
    </div>
  );
}
