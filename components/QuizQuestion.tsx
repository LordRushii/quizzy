"use client";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface QuizQuestionProps {
  question: string;
  options: string[];
  selectedOption?: number;
  onSelect: (index: number) => void;
}

export function QuizQuestion({
  question,
  options,
  selectedOption,
  onSelect,
}: QuizQuestionProps) {
  const letters = ["A", "B", "C", "D"];

  return (
    <div className="flex flex-col gap-8 w-full max-w-2xl mx-auto">
      <h2 className="text-2xl md:text-3xl font-semibold text-center leading-tight">
        {question}
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {options.map((option, index) => (
          <Button
            key={index}
            variant={selectedOption === index ? "default" : "outline"}
            onClick={() => onSelect(index)}
            className={cn(
              "h-auto min-h-[100px] flex items-center justify-start gap-4 px-6 py-4 text-left border-2 transition-all hover:scale-[1.02] active:scale-[0.98]",
              selectedOption === index 
                ? "border-primary bg-primary text-primary-foreground shadow-lg" 
                : "border-border/60 bg-card hover:bg-accent hover:border-accent shadow-sm"
            )}
          >
            <span className={cn(
              "flex items-center justify-center w-8 h-8 rounded-full text-sm font-bold shrink-0",
              selectedOption === index ? "bg-primary-foreground text-primary" : "bg-muted text-muted-foreground"
            )}>
              {letters[index]}
            </span>
            <span className="text-lg font-medium">{option}</span>
          </Button>
        ))}
      </div>
    </div>
  );
}
