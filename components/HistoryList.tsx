"use client";

import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { History, BookOpen, Zap } from "lucide-react";
import Link from "next/link";

export function HistoryList() {
  const history = useQuery(api.history.getHistory);

  if (history === undefined) {
    return <div className="text-sm text-muted-foreground p-4">Loading history...</div>;
  }

  return (
    <div className="flex flex-col gap-4 flex-1 min-h-0">
      <div className="flex items-center gap-2 px-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
        <History className="h-3 w-3" />
        History
      </div>
      
      {history.length === 0 ? (
        <div className="text-xs text-muted-foreground px-2">No past generations.</div>
      ) : (
        <ScrollArea className="flex-1 -mr-4 pr-4">
          <div className="flex flex-col gap-1">
            {history.map((item) => {
              // Creating a relative time string
              const date = new Date(item._creationTime);
              const isToday = new Date().toDateString() === date.toDateString();
              const dateStr = isToday ? date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : date.toLocaleDateString();
              
              // We encode the data to pass it directly to the existing quiz/flashcard implementation
              // Alternatively, the detail page could use useQuery(api.history.getSingleSet) using the item._id
              const encoded = encodeURIComponent(JSON.stringify(item.data));
              
              return (
                <Button
                  key={item._id}
                  variant="ghost"
                  className="w-full justify-start h-auto py-3 px-3 text-sm font-normal items-start flex-col gap-1 hover:bg-accent"
                  asChild
                >
                  <Link href={`/${item.mode}?data=${encoded}`}>
                    <div className="flex items-center gap-2 w-full">
                      {item.mode === "quiz" ? (
                        <Zap className="h-3 w-3 text-yellow-500 fill-yellow-500/20" />
                      ) : (
                        <BookOpen className="h-3 w-3 text-blue-500 fill-blue-500/20" />
                      )}
                      <span className="truncate flex-1 text-left font-medium">{item.topic}</span>
                    </div>
                    <span className="text-[10px] text-muted-foreground pl-5">{dateStr}</span>
                  </Link>
                </Button>
              );
            })}
          </div>
        </ScrollArea>
      )}
    </div>
  );
}
