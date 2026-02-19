import React from "react";
import { FileText, X, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion } from "motion/react";

interface FileAttachmentProps {
  name: string;
  size: string;
  progress?: number;
  onRemove?: () => void;
  status?: "uploading" | "complete" | "error";
}

export const FileAttachment = ({
  name,
  size,
  progress = 100,
  onRemove,
  status = "complete",
}: FileAttachmentProps) => {
  return (
    <div className="relative flex items-center gap-3 rounded-lg border border-zinc-200 bg-white p-3 pr-8 shadow-sm transition-all hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:bg-zinc-800/50">
      <div className="flex h-10 w-10 items-center justify-center rounded-md bg-zinc-100 dark:bg-zinc-800">
        <FileText className="h-5 w-5 text-zinc-500" />
      </div>
      <div className="flex flex-col gap-0.5">
        <span className="text-sm font-medium text-zinc-900 dark:text-zinc-100 max-w-[160px] truncate">
          {name}
        </span>
        <div className="flex items-center gap-2">
            <span className="text-xs text-zinc-500">{size}</span>
            {status === "uploading" && (
                <div className="h-1 w-16 overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800">
                    <motion.div
                        className="h-full bg-blue-600"
                        initial={{ width: 0 }}
                        animate={{ width: `${progress}%` }}
                    />
                </div>
            )}
            {status === "complete" && (
                <Check className="h-3 w-3 text-green-500" />
            )}
        </div>
      </div>
      {onRemove && (
        <button
          onClick={onRemove}
          className="absolute right-2 top-2 rounded-full p-1 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-600 dark:hover:bg-zinc-800"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  );
};

interface SourceChipProps {
  title: string;
  sourceType?: "pdf" | "web" | "confluence";
  onClick?: () => void;
}

export const SourceChip = ({ title, sourceType = "pdf", onClick }: SourceChipProps) => {
  return (
    <button
      onClick={onClick}
      className="inline-flex items-center gap-1.5 rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700 transition-colors border border-zinc-200 dark:border-zinc-700"
    >
      <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
      <span className="max-w-[120px] truncate">{title}</span>
    </button>
  );
};
