import React, { useRef, useState, useEffect } from "react";
import { Paperclip, ArrowUp, Square } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "../ui/Button";
import { Textarea } from "../ui/textarea";
import { motion, AnimatePresence } from "motion/react";
import { FileAttachment } from "./Attachments";

interface ChatComposerProps {
  onSend: (message: string, files: File[]) => void;
  onStop?: () => void;
  isGenerating?: boolean;
  disabled?: boolean;
}

export const ChatComposer = ({
  onSend,
  onStop,
  isGenerating,
  disabled,
}: ChatComposerProps) => {
  const [input, setInput] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const handleSubmit = () => {
    if ((!input.trim() && files.length === 0) || disabled || isGenerating) return;
    onSend(input, files);
    setInput("");
    setFiles([]);
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files);
      setFiles((prev) => [...prev, ...newFiles]);
      // Simulate upload
      newFiles.forEach((file) => {
        // Here we would track progress for each file
      });
    }
  };

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    <div className="w-full max-w-4xl mx-auto px-4 pb-4">
      <div className="relative flex flex-col gap-2 rounded-xl border border-zinc-200 bg-white p-2 shadow-sm focus-within:ring-2 focus-within:ring-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:focus-within:ring-zinc-800">
        
        {/* File Attachments Preview */}
        <AnimatePresence>
          {files.length > 0 && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="flex flex-wrap gap-2 px-2 pt-2"
            >
              {files.map((file, i) => (
                <FileAttachment
                  key={i}
                  name={file.name}
                  size={(file.size / 1024).toFixed(1) + " KB"}
                  onRemove={() => removeFile(i)}
                  status="uploading"
                  progress={100} // Mock progress
                />
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        <Textarea
          ref={textareaRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Send a message..."
          className="min-h-[50px] w-full resize-none border-0 bg-transparent px-3 py-3 text-sm focus-visible:ring-0 shadow-none"
          maxRows={8}
          disabled={disabled}
        />

        <div className="flex items-center justify-between px-2 pb-1">
          <div className="flex items-center gap-2">
            <input
              type="file"
              multiple
              className="hidden"
              ref={fileInputRef}
              onChange={handleFileSelect}
            />
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800"
              onClick={() => fileInputRef.current?.click()}
              disabled={disabled || isGenerating}
            >
              <Paperclip className="h-4 w-4" />
            </Button>
          </div>
            
          {isGenerating ? (
            <Button
              onClick={onStop}
              size="icon"
              className="h-8 w-8 rounded-full bg-zinc-900 text-white hover:bg-zinc-700 dark:bg-white dark:text-zinc-900"
            >
              <Square className="h-3 w-3 fill-current" />
            </Button>
          ) : (
            <Button
              onClick={handleSubmit}
              disabled={!input.trim() && files.length === 0}
              size="icon"
              className={cn(
                "h-8 w-8 rounded-full transition-all",
                (!input.trim() && files.length === 0)
                  ? "bg-zinc-200 text-zinc-400 dark:bg-zinc-800 dark:text-zinc-600"
                  : "bg-blue-600 text-white hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600"
              )}
            >
              <ArrowUp className="h-4 w-4" />
            </Button>
          )}
        </div>
      </div>
      <div className="mt-2 text-center text-xs text-zinc-400 dark:text-zinc-600">
        AI can make mistakes. Verify important information.
      </div>
    </div>
  );
};
