import React, { useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { User, Bot, AlertCircle, RefreshCw, Copy, Check, ThumbsUp, ThumbsDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback } from "../ui/Avatar";
import { Button } from "../ui/Button";
import { CodeBlock } from "./CodeBlock";
import { SourceChip } from "./Attachments";

interface ChatMessageProps {
  role: "user" | "assistant" | "system";
  content: string;
  citations?: Array<{ title: string; type: "pdf" | "web" | "confluence" }>;
  attachments?: Array<{ name: string; size: string }>;
  status?: "generating" | "complete" | "error";
  onRetry?: () => void;
}

export const ChatMessage = ({
  role,
  content,
  citations,
  attachments,
  status,
  onRetry,
}: ChatMessageProps) => {
  const isUser = role === "user";
  const isSystem = role === "system";
  const [copied, setCopied] = useState(false);

  const onCopy = () => {
    if (!content) return;
    navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (isSystem) {
    return (
      <div className="flex w-full items-center justify-center py-4">
        <div className="flex items-center gap-2 rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400">
          <AlertCircle className="h-3 w-3" />
          {content}
        </div>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "group flex w-full gap-4 px-4 py-8 md:px-8",
        isUser ? "bg-white dark:bg-zinc-950" : "bg-zinc-50/50 dark:bg-zinc-900/50"
      )}
    >
      <div className="flex shrink-0 flex-col items-center gap-2">
        <Avatar className={cn("h-8 w-8", isUser ? "border border-zinc-200" : "bg-zinc-900 text-white dark:bg-white dark:text-zinc-900")}>
          {isUser ? (
            <AvatarFallback>
              <User className="h-4 w-4" />
            </AvatarFallback>
          ) : (
            <AvatarFallback className="bg-zinc-900 text-white dark:bg-white dark:text-zinc-900">
                <Bot className="h-5 w-5" />
            </AvatarFallback>
          )}
        </Avatar>
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
            {isUser ? "You" : "Assistant"}
          </span>
          <span className="text-xs text-zinc-400">
            {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </span>
        </div>

        <div className="prose prose-zinc prose-sm dark:prose-invert max-w-none break-words">
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            components={{
              code({ node, className, children, ...props }) {
                const match = /language-(\w+)/.exec(className || "");
                const isInline = !match && !String(children).includes("\n");
                
                if (isInline) {
                    return (
                        <code className="rounded bg-zinc-100 px-1 py-0.5 font-mono text-sm text-zinc-800 dark:bg-zinc-800 dark:text-zinc-200" {...props}>
                            {children}
                        </code>
                    );
                }

                return (
                  <CodeBlock
                    language={match ? match[1] : "text"}
                    value={String(children).replace(/\n$/, "")}
                  />
                );
              },
              p: ({ children }) => <p className="mb-4 last:mb-0 leading-7">{children}</p>,
              ul: ({ children }) => <ul className="mb-4 list-disc pl-4 space-y-1">{children}</ul>,
              ol: ({ children }) => <ol className="mb-4 list-decimal pl-4 space-y-1">{children}</ol>,
              li: ({ children }) => <li className="mb-1">{children}</li>,
              h1: ({ children }) => <h1 className="mb-4 text-2xl font-bold">{children}</h1>,
              h2: ({ children }) => <h2 className="mb-3 text-xl font-bold">{children}</h2>,
              h3: ({ children }) => <h3 className="mb-2 text-lg font-bold">{children}</h3>,
              blockquote: ({ children }) => (
                <blockquote className="border-l-4 border-zinc-200 pl-4 italic text-zinc-500 dark:border-zinc-700">
                  {children}
                </blockquote>
              ),
              a: ({ children, href }) => (
                <a href={href} className="font-medium text-blue-600 underline underline-offset-4 hover:text-blue-500 dark:text-blue-400">
                  {children}
                </a>
              ),
            }}
          >
            {content}
          </ReactMarkdown>
        </div>

        {/* Citations */}
        {citations && citations.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {citations.map((citation, i) => (
              <SourceChip key={i} title={citation.title} sourceType={citation.type} />
            ))}
          </div>
        )}

        {/* Attachments (for user messages usually, but maybe assistant returns files) */}
        {attachments && attachments.length > 0 && (
            <div className="mt-2 flex flex-wrap gap-2">
                {attachments.map((file, i) => (
                    <div key={i} className="flex items-center gap-2 rounded-md border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
                        <span className="font-medium">{file.name}</span>
                        <span className="text-zinc-400">({file.size})</span>
                    </div>
                ))}
            </div>
        )}

        {/* Actions (Copy, Regenerate, Feedback) */}
        {!isUser && status !== "generating" && (
            <div className="mt-2 flex items-center gap-2 opacity-0 transition-opacity group-hover:opacity-100">
                <Button variant="ghost" size="icon" className="h-8 w-8 text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100" onClick={onCopy}>
                    {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                </Button>
                <Button variant="ghost" size="icon" className="h-8 w-8 text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100" onClick={onRetry}>
                    <RefreshCw className="h-4 w-4" />
                </Button>
                <div className="mx-1 h-4 w-px bg-zinc-200 dark:bg-zinc-800" />
                 <Button variant="ghost" size="icon" className="h-8 w-8 text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100">
                    <ThumbsUp className="h-4 w-4" />
                </Button>
                 <Button variant="ghost" size="icon" className="h-8 w-8 text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100">
                    <ThumbsDown className="h-4 w-4" />
                </Button>
            </div>
        )}

        {status === "error" && (
            <div className="mt-2 text-sm text-red-500 flex items-center gap-2">
                <AlertCircle className="h-4 w-4" />
                Failed to generate response.
                <button onClick={onRetry} className="underline hover:no-underline">Retry</button>
            </div>
        )}
      </div>
    </div>
  );
};
