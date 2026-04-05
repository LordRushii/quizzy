"use client";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface QuizQuestionProps {
  question: string;
  options: string[];
  selectedOption?: number;
  correctOption?: number;
  onSelect: (index: number) => void;
}

export function QuizQuestion({
  question,
  options,
  selectedOption,
  correctOption,
  onSelect,
}: QuizQuestionProps) {
  const letters = ["A", "B", "C", "D"];
  const isRevealed = correctOption !== undefined;

  const getVariant = (index: number) => {
    if (!isRevealed) return selectedOption === index ? "default" : "outline";
    return "outline";
  };

  const getClassName = (index: number) => {
    if (isRevealed) {
      if (index === correctOption) {
        return "border-green-500 bg-green-500/10 text-green-700 dark:text-green-400 hover:bg-green-500/10";
      }
      if (index === selectedOption && index !== correctOption) {
        return "border-destructive bg-destructive/10 text-destructive hover:bg-destructive/10";
      }
      return "border-border/60 bg-card text-muted-foreground";
    }
    return selectedOption === index
      ? "border-primary bg-primary text-primary-foreground shadow-lg"
      : "border-border/60 bg-card hover:bg-accent hover:border-accent shadow-sm";
  };

  const getBadgeClassName = (index: number) => {
    if (isRevealed) {
      if (index === correctOption) return "bg-green-500 text-white";
      if (index === selectedOption && index !== correctOption) return "bg-destructive text-white";
      return "bg-muted text-muted-foreground";
    }
    return selectedOption === index
      ? "bg-primary-foreground text-primary"
      : "bg-muted text-muted-foreground";
  };

  return (
    <div className="flex flex-col gap-6 md:gap-8 w-full max-w-2xl mx-auto px-4 md:px-0">
      <h2 className="text-xl md:text-3xl font-bold text-center leading-tight">{question}</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
        {options.map((option, index) => (
          <Button
            key={index}
            variant={getVariant(index)}
            onClick={() => onSelect(index)}
            disabled={isRevealed}
            className={cn(
              "h-auto min-h-[80px] md:min-h-[100px] flex items-center justify-start gap-4 px-4 md:px-6 py-4 text-left border-2 transition-all active:scale-[0.98]",
              getClassName(index)
            )}
          >
            <span
              className={cn(
                "flex items-center justify-center w-6 h-6 md:w-8 md:h-8 rounded-full text-xs md:text-sm font-bold shrink-0",
                getBadgeClassName(index)
              )}
            >
              {letters[index]}
            </span>
            <span className="text-base md:text-lg font-medium leading-snug">{option}</span>
          </Button>
        ))}
      </div>
    </div>
  );
}
