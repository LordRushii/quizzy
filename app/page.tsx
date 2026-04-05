"use client";

import { useState, useRef, useTransition } from "react";
import { Sidebar } from "@/components/Sidebar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import {
  Upload,
  ArrowRight,
  Zap,
  BookOpen,
  Loader2,
  FileText,
  X,
  AlertCircle,
  FileType,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { generateContent } from "@/app/actions";

export default function HomePage() {
  const [mode, setMode] = useState<"quiz" | "flashcard">("quiz");
  const [notes, setNotes] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
        setServerError(null);
        setFile(selectedFile);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile) {
        setServerError(null);
        setFile(droppedFile);
    }
  };

  const clearAll = () => {
    setFile(null);
    setNotes("");
    setServerError(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const hasContent = notes.trim().length >= 10 || !!file;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!hasContent || isPending) return;
    setServerError(null);
    
    const fd = new FormData();
    fd.append("notes", notes);
    fd.append("mode", mode);
    if (file) fd.append("file", file);

    startTransition(async () => {
      const result = await generateContent(fd);
      if (result && !result.success) {
        setServerError(result.error);
      }
    });
  };

  return (
    <div className="min-h-screen bg-[#FDFCF8] dark:bg-background">
      <Sidebar />

      <main className="lg:pl-64 flex flex-col items-center justify-center min-h-screen p-4 md:p-8">
        <div className="w-full max-w-2xl space-y-8 md:space-y-12 text-center py-12 md:py-0">
          <div className="space-y-4">
            <h1 className="text-4xl md:text-6xl font-black tracking-tight text-foreground/90">
              Quizzy <span className="text-primary italic">AI</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground font-medium px-4">
              Learn any topic with fun
            </p>
          </div>

          <form onSubmit={handleSubmit}>
            <Card className="p-4 md:p-8 border-2 shadow-[0_8px_30px_rgb(0,0,0,0.04)] bg-card/60 backdrop-blur-md rounded-[2rem] space-y-6 md:space-y-8">

              {/* Drop Zone */}
              <div
                className="group relative border-2 border-dashed border-muted-foreground/20 rounded-2xl transition-all hover:border-primary/50 hover:bg-primary/5 p-6 md:p-10 cursor-pointer"
                onDrop={handleDrop}
                onDragOver={(e) => e.preventDefault()}
                onClick={() => fileInputRef.current?.click()}
              >
                {file ? (
                  <div className="flex flex-col items-center gap-3">
                    <div className="bg-primary/10 p-4 rounded-full">
                       <FileType className="h-8 w-8 text-primary" />
                    </div>
                    <div className="text-center">
                        <p className="font-bold text-sm truncate max-w-xs">{file.name}</p>
                        <p className="text-xs text-muted-foreground mt-1">
                            File uploaded successfully!
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={(e) => { e.stopPropagation(); clearAll(); }}
                        className="flex items-center gap-1 text-xs text-muted-foreground hover:text-destructive transition-colors"
                      >
                        <X className="h-3 w-3" /> Remove File
                    </button>
                  </div>
                ) : (
                  <div className="flex flex-col items-center gap-4">
                    <div className="bg-primary/10 p-3 md:p-4 rounded-full group-hover:scale-110 transition-transform">
                      <Upload className="h-6 w-6 md:h-8 md:w-8 text-primary" />
                    </div>
                    <div className="text-center">
                      <p className="text-base md:text-lg font-semibold">Drop your notes here</p>
                      <p className="text-xs md:text-sm text-muted-foreground">
                        PDF, DOCX, or .txt — parsed instantly by AI
                      </p>
                    </div>
                    <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        className="rounded-xl border-2 font-semibold"
                      >
                        Browse file
                    </Button>
                  </div>
                )}
                <input
                  ref={fileInputRef}
                  type="file"
                  className="hidden"
                  accept=".txt,.pdf,.docx"
                  onChange={handleFileChange}
                />
              </div>

              {/* Text Notes Area */}
              <div className="space-y-4">
                <div className="relative">
                    <div className="absolute inset-x-0 top-0 border-t border-dashed border-muted-foreground/20" />
                    <p className="text-center text-[10px] text-muted-foreground/50 uppercase tracking-widest pt-3 pb-2">
                      or paste text directly below
                    </p>
                </div>
                <textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    rows={4}
                    className="w-full resize-none bg-card/40 border-2 rounded-2xl p-4 text-sm text-foreground focus:outline-none focus:border-primary/40 transition-all placeholder:text-muted-foreground/60 shadow-sm"
                    placeholder="Paste your notes here..."
                    disabled={isPending}
                />
              </div>

              {/* Errors */}
              {serverError && (
                <div className="flex items-start gap-2 text-sm text-destructive bg-destructive/10 rounded-xl px-4 py-3 text-left">
                  <AlertCircle className="h-4 w-4 mt-0.5 shrink-0" />
                  <span>{serverError}</span>
                </div>
              )}

              {/* Mode Selection */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Button
                  type="button"
                  variant={mode === "quiz" ? "default" : "outline"}
                  className={cn(
                    "h-16 md:h-20 gap-3 text-base md:text-lg font-bold rounded-2xl border-2 transition-all",
                    mode === "quiz" ? "shadow-lg scale-[1.02]" : "hover:bg-accent"
                  )}
                  onClick={() => setMode("quiz")}
                  disabled={isPending}
                >
                  <Zap className={cn("h-5 w-5 md:h-6 md:w-6", mode === "quiz" ? "fill-current" : "")} />
                  Quiz
                </Button>
                <Button
                  type="button"
                  variant={mode === "flashcard" ? "default" : "outline"}
                  className={cn(
                    "h-16 md:h-20 gap-3 text-base md:text-lg font-bold rounded-2xl border-2 transition-all",
                    mode === "flashcard" ? "shadow-lg scale-[1.02]" : "hover:bg-accent"
                  )}
                  onClick={() => setMode("flashcard")}
                  disabled={isPending}
                >
                  <BookOpen className={cn("h-5 w-5 md:h-6 md:w-6", mode === "flashcard" ? "fill-current" : "")} />
                  Flash Card
                </Button>
              </div>

              {/* Question Count Label */}
              <div className="space-y-4">
                <Label className="text-xs md:text-sm font-bold uppercase tracking-widest text-muted-foreground">
                  Questions
                </Label>
                <div className="flex justify-center">
                  <div className="px-6 h-12 md:h-14 rounded-xl text-xs md:text-sm font-bold border-2 border-primary/30 bg-primary/5 flex items-center text-primary">
                    10 Questions
                  </div>
                </div>
                <p className="text-[10px] text-muted-foreground/60 font-medium">
                  Focused 10 questions for better learning
                </p>
              </div>

              {/* Submit Button */}
              <div className="flex justify-end pt-4">
                <Button
                  type="submit"
                  size="lg"
                  disabled={!hasContent || isPending}
                  className="rounded-full w-16 h-16 shadow-xl hover:scale-110 transition-all p-0 disabled:opacity-50 disabled:scale-100"
                >
                  {isPending ? (
                    <Loader2 className="h-8 w-8 animate-spin" />
                  ) : (
                    <ArrowRight className="h-8 w-8" />
                  )}
                </Button>
              </div>
            </Card>
          </form>
        </div>
      </main>
    </div>
  );
}
