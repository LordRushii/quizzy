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
      className="perspective-1000 w-full max-w-[90vw] sm:max-w-lg h-[350px] md:h-[400px] cursor-pointer"
      onClick={() => setIsFlipped(!isFlipped)}
    >
      <div className={cn(
        "relative w-full h-full transition-transform duration-500 transform-style-3d",
        isFlipped ? "rotate-y-180" : ""
      )}>
        {/* Front */}
        <Card className="absolute inset-0 flex flex-col items-center justify-center p-6 md:p-12 backface-hidden border-2 shadow-xl bg-card rounded-[2rem]">
          <div className="absolute top-4 left-4 text-[8px] md:text-[10px] uppercase tracking-widest text-muted-foreground font-black">Question</div>
          <p className="text-lg md:text-2xl font-medium text-center leading-relaxed italic text-foreground px-2">
            {front}
          </p>
          <div className="mt-8 md:mt-auto text-[10px] md:text-xs text-muted-foreground animate-pulse font-bold tracking-widest uppercase">
            Tap to flip
          </div>
        </Card>

        {/* Back */}
        <Card className="absolute inset-0 flex flex-col items-center justify-center p-6 md:p-12 backface-hidden rotate-y-180 border-2 shadow-xl bg-muted/40 rounded-[2rem]">
          <div className="absolute top-4 left-4 text-[8px] md:text-[10px] uppercase tracking-widest text-muted-foreground font-black">Answer</div>
          <p className="text-xl md:text-2xl font-bold text-center leading-relaxed text-primary px-2">
            {back}
          </p>
          <div className="mt-8 md:mt-auto text-[10px] md:text-xs text-muted-foreground font-bold tracking-widest uppercase">
            Tap to see question
          </div>
        </Card>
      </div>
    </div>
  );
}
