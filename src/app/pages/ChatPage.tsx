import React, { useState, useEffect, useRef } from "react";
import { Sidebar } from "../layouts/Sidebar";
import { ChatMessage } from "../components/chat/ChatMessage";
import { ChatComposer } from "../components/chat/ChatComposer";
import { EmptyState } from "../components/chat/EmptyState";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "../components/ui/dialog";
import { Button } from "../components/ui/Button";
import { Switch } from "../components/ui/switch";
import { Label } from "../components/ui/label";
import { useTheme } from "next-themes";
import { toast } from "sonner";

// Mock Data
const MOCK_HISTORY = [
  { id: "1", title: "Q3 Financial Analysis", date: "Today" },
  { id: "2", title: "React Component Library", date: "Yesterday" },
  { id: "3", title: "Invoice Processing SOP", date: "Previous 7 Days" },
  { id: "4", title: "Customer Feedback Summary", date: "Previous 7 Days" },
  { id: "5", title: "Python Script Debugging", date: "Previous 30 Days" },
  { id: "6", title: "Marketing Campaign Ideas", date: "Previous 30 Days" },
];

export default function ChatPage() {
  const [messages, setMessages] = useState<any[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const { setTheme, resolvedTheme } = useTheme();

  const scrollToBottom = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: "smooth" });
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isGenerating]);

  const handleSend = (text: string, files: any[]) => {
    const newMessages = [
      ...messages,
      {
        role: "user",
        content: text,
        attachments: files.map(f => ({ name: f.name, size: (f.size / 1024).toFixed(1) + " KB" })),
      },
    ];
    setMessages(newMessages);
    setIsGenerating(true);

    // Simulate response
    setTimeout(() => {
      const response = {
        role: "assistant",
        content: `Here is a summary of the invoice policy based on the provided documents:

### Invoice Policy Summary

*   **Submission Deadline:** All invoices must be submitted by the 25th of each month.
*   **Approval Workflow:**
    1.  Manager approval for < $1,000.
    2.  Director approval for $1,000 - $10,000.
    3.  VP approval for > $10,000.
*   **Required Documentation:** Valid PO number and itemized receipt.

### Next Steps

Based on the **Invoice SOP**, here is a Python script to automate the validation of these fields:

\`\`\`python
def validate_invoice(invoice):
    if not invoice.get('po_number'):
        return False, "Missing PO Number"
    if invoice.get('amount') > 1000 and not invoice.get('manager_approval'):
        return False, "Missing Manager Approval"
    return True, "Valid"
\`\`\`

Please review the attached **Knowledge Base** article for more details on the exception process.`,
        citations: [
          { title: "Policy.pdf", type: "pdf" },
          { title: "Invoice SOP", type: "confluence" },
          { title: "AP Guidelines", type: "web" },
        ],
      };
      setMessages((prev) => [...prev, response]);
      setIsGenerating(false);
    }, 2000);
  };

  const handleNewChat = () => {
    setMessages([]);
    setIsGenerating(false);
  };

  return (
    <div className="flex h-screen w-full overflow-hidden bg-background text-foreground">
      <Sidebar
        onNewChat={handleNewChat}
        history={MOCK_HISTORY}
        onSelectChat={(id) => {
            const chat = MOCK_HISTORY.find(c => c.id === id);
            toast.info(`Loaded chat: ${chat?.title}`);
        }}
        onOpenSettings={() => setShowSettings(true)}
      />

      <main className="flex flex-1 flex-col overflow-hidden relative">
        <div className="flex-1 overflow-y-auto">
          {messages.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center">
                <EmptyState onSelectPrompt={(prompt) => handleSend(prompt, [])} />
            </div>
          ) : (
            <div className="mx-auto flex w-full max-w-4xl flex-col pb-32">
              {messages.map((msg, i) => (
                <ChatMessage key={i} {...msg} />
              ))}
              {isGenerating && (
                 <ChatMessage 
                    role="assistant" 
                    content="Generating response..." 
                    status="generating"
                 />
              )}
              <div ref={scrollRef} />
            </div>
          )}
        </div>

        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-background via-background to-transparent pt-10">
          <ChatComposer
            onSend={handleSend}
            isGenerating={isGenerating}
            onStop={() => setIsGenerating(false)}
          />
        </div>
      </main>

      {/* Settings Modal */}
      <Dialog open={showSettings} onOpenChange={setShowSettings}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Settings</DialogTitle>
            <DialogDescription>
              Manage your preferences and account settings.
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-6 py-4">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Dark Mode</Label>
                <div className="text-sm text-muted-foreground">
                  Switch between light and dark themes.
                </div>
              </div>
              <Switch
                checked={resolvedTheme === "dark"}
                onCheckedChange={(checked) => setTheme(checked ? "dark" : "light")}
              />
            </div>

            <div className="flex justify-end">
                <Button onClick={() => setShowSettings(false)}>Done</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
