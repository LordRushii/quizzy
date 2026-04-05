"use client";

import { useState } from "react";
import { Sidebar } from "@/components/Sidebar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Upload, ArrowRight, Zap, BookOpen } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export default function HomePage() {
  const [difficulty, setDifficulty] = useState("Intermediate");
  const [selectedModes, setSelectedModes] = useState<string[]>(["quiz"]);

  const toggleMode = (mode: string) => {
    if (selectedModes.includes(mode)) {
      if (selectedModes.length > 1) {
        setSelectedModes(selectedModes.filter((m) => m !== mode));
      }
    } else {
      setSelectedModes([...selectedModes, mode]);
    }
  };

  const isSelected = (mode: string) => selectedModes.includes(mode);

  return (
    <div className="min-h-screen bg-[#FDFCF8] dark:bg-background">
      <Sidebar />
      
      <main className="pl-64 flex flex-col items-center justify-center min-h-screen p-8">
        <div className="w-full max-w-2xl space-y-12 text-center">
          <div className="space-y-4">
            <h1 className="text-6xl font-black tracking-tight text-foreground/90">
              Quizzy <span className="text-primary italic">AI</span>
            </h1>
            <p className="text-xl text-muted-foreground font-medium">
              Learn any topic with fun
            </p>
          </div>

          <Card className="p-8 border-2 shadow-[0_8px_30px_rgb(0,0,0,0.04)] bg-card/60 backdrop-blur-md rounded-3xl space-y-8">
            {/* Drop Zone */}
            <div className="group relative border-2 border-dashed border-muted-foreground/20 rounded-2xl p-12 transition-all hover:border-primary/50 hover:bg-primary/5 flex flex-col items-center gap-4 cursor-pointer">
              <div className="bg-primary/10 p-4 rounded-full group-hover:scale-110 transition-transform">
                <Upload className="h-8 w-8 text-primary" />
              </div>
              <div className="text-center">
                <p className="text-lg font-semibold">Drop your notes here</p>
                <p className="text-sm text-muted-foreground">PDF, Image or Text files (Max 10MB)</p>
              </div>
              <input type="file" className="absolute inset-0 opacity-0 cursor-pointer" />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <Button
                variant={isSelected("quiz") ? "default" : "outline"}
                className={cn(
                  "h-20 gap-3 text-lg font-bold rounded-2xl border-2 transition-all",
                  isSelected("quiz") ? "shadow-lg scale-[1.02]" : "hover:bg-accent"
                )}
                onClick={() => toggleMode("quiz")}
              >
                <Zap className={cn("h-6 w-6", isSelected("quiz") ? "fill-current" : "")} />
                Quiz
              </Button>
              <Button
                variant={isSelected("flashcard") ? "default" : "outline"}
                className={cn(
                  "h-20 gap-3 text-lg font-bold rounded-2xl border-2 transition-all",
                  isSelected("flashcard") ? "shadow-lg scale-[1.02]" : "hover:bg-accent"
                )}
                onClick={() => toggleMode("flashcard")}
              >
                <BookOpen className={cn("h-6 w-6", isSelected("flashcard") ? "fill-current" : "")} />
                Flash Card
              </Button>
            </div>

            <div className="space-y-4">
              <Label className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Difficulty</Label>
              <div className="flex justify-center gap-4">
                {["Easy", "Intermediate", "Hard"].map((level) => (
                  <Button
                    key={level}
                    variant={difficulty === level ? "default" : "outline"}
                    className={cn(
                      "px-6 h-14 rounded-xl text-sm font-bold border-2 transition-all",
                      difficulty === level ? "shadow-md" : "hover:border-primary/50"
                    )}
                    onClick={() => setDifficulty(level)}
                  >
                    {level}
                  </Button>
                ))}
              </div>
              <p className="text-[10px] text-muted-foreground/60 font-medium">Generation fixed to 10 questions</p>
            </div>

            <div className="flex justify-end pt-4">
              <Button 
                size="lg" 
                className="rounded-full w-16 h-16 shadow-xl hover:scale-110 transition-all p-0"
                asChild
              >
                <Link href={isSelected("quiz") ? "/quiz" : "/flashcard"}>
                  <ArrowRight className="h-8 w-8" />
                </Link>
              </Button>
            </div>
          </Card>
        </div>
      </main>
    </div>
  );
}
