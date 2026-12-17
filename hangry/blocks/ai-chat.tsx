"use client";
import * as motion from "motion/react-client";
import { useReducedMotion } from "motion/react";
import { memo, useState, useRef } from "react";
import { AIPromptInput, type Prompt } from "./ai-prompt-input";
import { Copy, Sparkles } from "lucide-react";
import { Button } from "@/hangry/components/button";
import { Card } from "@/hangry/components/card";

type Message = { id: number; role: "user" | "assistant"; text: string };
async function* demo(prompt: Prompt) {
  const answer = prompt.file
    ? "This preview does not read files. Connect a response handler to process attachments."
    : "This is a sample reply. Connect a response handler to answer questions with your own model.";
  for (const word of answer.split(" ")) {
    await new Promise((resolve) => setTimeout(resolve, 45));
    yield word + " ";
  }
}
export const AIChat = memo(function AIChat({
  respond = demo,
  models,
}: {
  respond?: (prompt: Prompt, history: readonly Message[]) => AsyncIterable<string>;
  models?: string[];
}) {
  const [messages, setMessages] = useState<Message[]>([]);
  const reduced = useReducedMotion();
  const [copied, setCopied] = useState<number>();
  const log = useRef<HTMLDivElement>(null);
  function copyLabel(id: number) {
    if (copied === id) return "Copied";
    return copied === -id ? "Copy failed" : "Copy";
  }
  async function send(prompt: Prompt) {
    const id = messages.length + 1;
    const next: Message[] = [
      ...messages,
      { id, role: "user", text: prompt.text + (prompt.file ? " · " + prompt.file.name : "") },
    ];
    let reply = "";
    try {
      setMessages(next);
      for await (const chunk of respond(prompt, messages)) {
        reply += chunk;
        setMessages([...next, { id: id + 1, role: "assistant", text: reply }]);
        requestAnimationFrame(() => {
          const el = log.current;
          if (el && el.scrollHeight - el.scrollTop - el.clientHeight < 110)
            el.scrollTop = el.scrollHeight;
        });
      }
      if (!reply) throw new Error("No reply");
    } catch (error) {
      setMessages((current) => current.filter((m) => m.id < id));
      throw error;
    }
  }
  return (
    <Card className="mx-auto max-w-2xl">
      <header className="flex items-center gap-3">
        <Sparkles size={20} />
        <h2 className="typography-section-title">Assistant</h2>
      </header>
      <div
        role="log"
        aria-label="Conversation"
        ref={log}
        className="flex h-60 flex-col gap-3 overflow-y-auto"
      >
        {!messages.length && (
          <p className="typography-body my-auto text-center">
            {respond === demo
              ? "Try a message to preview a simulated response."
              : "What can I help with?"}
          </p>
        )}
        {messages.map((m) => (
          <motion.div
            key={m.id}
            initial={reduced ? false : { opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.18 }}
            className={
              m.role === "user"
                ? "ml-auto max-w-[90%] rounded-2xl bg-muted px-4 py-2"
                : "mr-auto max-w-full"
            }
          >
            <p className="text-sm/6 whitespace-pre-wrap wrap-anywhere">
              <span className="sr-only">{m.role} </span>
              {m.text}
            </p>
            {m.role === "assistant" && (
              <Button
                variant="ghost"
                size="compact"
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(m.text);
                    setCopied(m.id);
                  } catch {
                    setCopied(-m.id);
                  }
                }}
              >
                <Copy size={14} />
                {copyLabel(m.id)}
              </Button>
            )}
          </motion.div>
        ))}
      </div>
      <AIPromptInput models={models} onSend={send} />
    </Card>
  );
});
