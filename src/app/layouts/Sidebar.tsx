import React, { useState } from "react";
import { Plus, Menu, User, Settings } from "lucide-react";
import { Button } from "../components/ui/Button";
import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback } from "../components/ui/Avatar";
import { useMediaQuery } from "../hooks/use-media-query";
import { motion, AnimatePresence } from "motion/react";

interface SidebarProps {
  onNewChat: () => void;
  history: Array<{ id: string; title: string; date: string }>;
  currentChatId?: string;
  onSelectChat: (id: string) => void;
  onOpenSettings: () => void;
}

export const Sidebar = ({
  onNewChat,
  history,
  currentChatId,
  onSelectChat,
  onOpenSettings,
}: SidebarProps) => {
  const isDesktop = useMediaQuery("(min-width: 768px)");
  const [isOpen, setIsOpen] = useState(false);

  // Group history by date (simplified for now)
  // In a real app, we'd have "Today", "Yesterday", "Previous 7 Days", etc.
  
  const SidebarContent = () => (
    <div className="flex h-full flex-col bg-zinc-50 border-r border-zinc-200 dark:bg-zinc-900 dark:border-zinc-800">
      {/* Header */}
      <div className="flex items-center h-14 px-4 border-b border-zinc-200/50 dark:border-zinc-800/50">
        <div className="font-semibold text-zinc-900 dark:text-white">
          <span>Chat</span>
        </div>
      </div>

      {/* New Chat Button */}
      <div className="p-4">
        <Button
          variant="outline"
          className="w-full justify-start gap-2 shadow-sm bg-white dark:bg-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-700"
          onClick={() => {
            onNewChat();
            setIsOpen(false);
          }}
        >
          <Plus className="h-4 w-4" />
          New chat
        </Button>
      </div>

      {/* Chat History */}
      <div className="flex-1 overflow-y-auto px-2 py-2">
        <div className="space-y-1">
          <div className="px-2 text-xs font-medium text-zinc-500 mb-2">Recent</div>
          {history.map((chat) => (
            <button
              key={chat.id}
              onClick={() => {
                onSelectChat(chat.id);
                setIsOpen(false);
              }}
              className={cn(
                "group flex w-full flex-col gap-0.5 rounded-md px-2 py-2 text-left text-sm transition-colors hover:bg-zinc-200/50 dark:hover:bg-zinc-800",
                currentChatId === chat.id && "bg-zinc-200 dark:bg-zinc-800 font-medium"
              )}
            >
              <div className="truncate text-zinc-900 dark:text-zinc-100">{chat.title}</div>
              <div className="truncate text-xs text-zinc-500">{chat.date}</div>
            </button>
          ))}
        </div>
      </div>

      {/* User Profile */}
      <div className="border-t border-zinc-200 p-4 dark:border-zinc-800">
        <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Avatar className="h-8 w-8">
                <AvatarFallback>
                  <User className="h-4 w-4" />
                </AvatarFallback>
              </Avatar>
              <div className="flex flex-col">
                <span className="text-sm font-medium text-zinc-900 dark:text-zinc-100">You</span>
              </div>
            </div>
            <Button variant="ghost" size="icon" className="h-8 w-8" onClick={onOpenSettings}>
                <Settings className="h-4 w-4" />
            </Button>
        </div>
      </div>
    </div>
  );

  if (isDesktop) {
    return (
      <aside className="w-[280px] shrink-0 hidden md:block h-screen sticky top-0">
        <SidebarContent />
      </aside>
    );
  }

  return (
    <>
      <div className="fixed top-0 left-0 z-40 flex items-center p-4 md:hidden">
        <Button variant="ghost" size="icon" onClick={() => setIsOpen(true)}>
          <Menu className="h-5 w-5" />
        </Button>
      </div>
      
      <AnimatePresence>
        {isOpen && (
            <>
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={() => setIsOpen(false)}
                    className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm md:hidden"
                />
                <motion.div
                    initial={{ x: "-100%" }}
                    animate={{ x: 0 }}
                    exit={{ x: "-100%" }}
                    transition={{ type: "spring", bounce: 0, duration: 0.3 }}
                    className="fixed inset-y-0 left-0 z-50 w-[280px] bg-background shadow-xl md:hidden"
                >
                    <SidebarContent />
                </motion.div>
            </>
        )}
      </AnimatePresence>
    </>
  );
};
