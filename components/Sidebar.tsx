"use client";

import { History, UserCircle, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const mockHistory = [
  { id: 1, title: "React Hooks Basics", date: "2 mins ago" },
  { id: 2, title: "Next.js 15 Features", date: "1 hour ago" },
  { id: 3, title: "Tailwind CSS Tips", date: "Yesterday" },
  { id: 4, title: "TypeScript Generics", date: "2 days ago" },
];

import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Menu } from "lucide-react";

export function Sidebar() {
  const pathname = usePathname();

  const SidebarContent = () => (
    <div className="flex h-full flex-col px-4 py-6">
      <div className="mb-8 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-bold text-xl tracking-tight">
          <div className="bg-primary p-1.5 rounded-lg">
              <div className="w-5 h-5 bg-primary-foreground rounded-sm" />
          </div>
          Quizzy AI
        </Link>
      </div>

      <Button className="mb-6 w-full justify-start gap-2 shadow-sm" variant="default" asChild>
        <Link href="/">
          <Plus className="h-4 w-4" />
          New Quiz
        </Link>
      </Button>

      <div className="flex flex-col gap-4 flex-1 min-h-0">
        <div className="flex items-center gap-2 px-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
          <History className="h-3 w-3" />
          History
        </div>
        
        <ScrollArea className="flex-1 -mr-4 pr-4">
          <div className="flex flex-col gap-1">
            {mockHistory.map((item) => (
              <Button
                key={item.id}
                variant="ghost"
                className="w-full justify-start h-auto py-3 px-3 text-sm font-normal items-start flex-col gap-1 hover:bg-accent"
              >
                <span className="truncate w-full font-medium">{item.title}</span>
                <span className="text-[10px] text-muted-foreground">{item.date}</span>
              </Button>
            ))}
          </div>
        </ScrollArea>
      </div>

      <div className="mt-auto pt-6 border-t">
        <Button variant="ghost" className="w-full justify-start gap-3 h-12 px-2 rounded-xl">
          <UserCircle className="h-6 w-6 text-muted-foreground" />
          <div className="flex flex-col items-start text-xs text-left">
            <span className="font-medium">Guest User</span>
            <span className="text-muted-foreground">Free Plan</span>
          </div>
        </Button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="fixed left-0 top-0 z-40 hidden h-screen w-64 border-r bg-card/50 backdrop-blur-xl transition-transform lg:block">
        <SidebarContent />
      </aside>

      {/* Mobile Trigger */}
      <div className="fixed top-4 left-4 z-50 lg:hidden">
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" size="icon" className="shadow-md rounded-xl bg-card border-2">
              <Menu className="h-6 w-6" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="p-0 w-72">
            <SidebarContent />
          </SheetContent>
        </Sheet>
      </div>
    </>
  );
}
