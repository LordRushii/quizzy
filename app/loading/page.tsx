import { Skeleton } from "@/components/ui/skeleton";

export default function LoadingPage() {
  return (
    <div className="min-h-screen bg-[#FDFCF8] dark:bg-background flex items-center justify-center p-8">
      <div className="w-full max-w-2xl space-y-8 flex flex-col items-center">
        <div className="space-y-4 w-full flex flex-col items-center">
          <Skeleton className="h-12 w-64 rounded-xl" />
          <Skeleton className="h-6 w-48 rounded-lg" />
        </div>
        
        <Skeleton className="h-[500px] w-full rounded-3xl" />
        
        <div className="flex gap-4">
          <Skeleton className="h-14 w-32 rounded-xl" />
          <Skeleton className="h-14 w-32 rounded-xl" />
        </div>

        <div className="absolute inset-0 flex items-center justify-center bg-background/20 backdrop-blur-[2px]">
            <div className="flex flex-col items-center gap-4">
                <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
                <p className="text-lg font-bold animate-pulse text-primary tracking-widest uppercase">Generating content...</p>
            </div>
        </div>
      </div>
    </div>
  );
}
