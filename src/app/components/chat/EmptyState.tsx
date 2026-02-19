import React from "react";
import { MessageSquare, FileText, BarChart2, Shield } from "lucide-react";
import { Button } from "../ui/Button";

interface EmptyStateProps {
  onSelectPrompt: (prompt: string) => void;
}

export const EmptyState = ({ onSelectPrompt }: EmptyStateProps) => {
  const suggestions = [
    {
      icon: <FileText className="h-5 w-5 text-blue-500" />,
      title: "Summarize a document",
      prompt: "Summarize this invoice policy and suggest next steps.",
    },
    {
      icon: <BarChart2 className="h-5 w-5 text-purple-500" />,
      title: "Analyze data",
      prompt: "Analyze the Q3 sales data and identify key trends.",
    },
    {
      icon: <Shield className="h-5 w-5 text-green-500" />,
      title: "Security audit",
      prompt: "Review this configuration file for security vulnerabilities.",
    },
    {
      icon: <MessageSquare className="h-5 w-5 text-orange-500" />,
      title: "Draft an email",
      prompt: "Draft a follow-up email to the client regarding the project delay.",
    },
  ];

  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-8 px-4 text-center">
      <div className="flex flex-col items-center gap-4">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-zinc-900 shadow-lg dark:bg-white">
          <MessageSquare className="h-8 w-8 text-white dark:text-zinc-900" />
        </div>
        <h1 className="text-2xl font-semibold text-zinc-900 dark:text-white sm:text-3xl">
          How can I help you today?
        </h1>
      </div>

      <div className="grid w-full max-w-2xl grid-cols-1 gap-4 sm:grid-cols-2">
        {suggestions.map((suggestion, i) => (
          <button
            key={i}
            onClick={() => onSelectPrompt(suggestion.prompt)}
            className="flex flex-col gap-2 rounded-xl border border-zinc-200 bg-white p-4 text-left transition-all hover:bg-zinc-50 hover:shadow-sm dark:border-zinc-800 dark:bg-zinc-900 dark:hover:bg-zinc-800"
          >
            <div className="flex items-center gap-3">
                <div className="rounded-lg bg-zinc-50 p-2 dark:bg-zinc-800">
                    {suggestion.icon}
                </div>
                <span className="font-medium text-zinc-900 dark:text-zinc-100">
                    {suggestion.title}
                </span>
            </div>
            <p className="text-sm text-zinc-500 line-clamp-2">
                "{suggestion.prompt}"
            </p>
          </button>
        ))}
      </div>
    </div>
  );
};
