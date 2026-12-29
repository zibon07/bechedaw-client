"use client";

import { Button } from "@heroui/react";
import { MessageCircle, Send, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import ButtonLink from "@/components/ui/button-link";
import { api } from "@/lib/api-client";
import { authClient } from "@/lib/auth-client";
import AssistantMessages from "./assistant-messages";

const MAX_LENGTH = 500;
const HISTORY_LENGTH = 12;
const TIMEOUT_MS = 60000;
const SUGGESTIONS = [
  "Find a used iPhone under 30,000 BDT in Dhaka",
  "What furniture do you have?",
  "How do I become a seller?",
];

export default function AssistantWidget() {
  const pathname = usePathname();
  const { data: session } = authClient.useSession();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const [isPending, setIsPending] = useState(false);
  const [error, setError] = useState(null);
  const endRef = useRef(null);
  const inputRef = useRef(null);
  const openButtonRef = useRef(null);

  useEffect(() => {
    if (isOpen) endRef.current?.scrollIntoView({ block: "nearest" });
  }, [messages, isPending, error, isOpen]);

  useEffect(() => {
    if (isOpen) inputRef.current?.focus();
  }, [isOpen]);

  function close() {
    setIsOpen(false);
    openButtonRef.current?.focus();
  }

  async function ask(history) {
    setError(null);
    setIsPending(true);
    try {
      const { data } = await api("/assistant/chat", {
        method: "POST",
        timeout: TIMEOUT_MS,
        body: {
          messages: history
            .slice(-HISTORY_LENGTH)
            .map(({ role, content }) => ({ role, content: content.slice(0, 2000) })),
        },
      });
      setMessages([
        ...history,
        {
          id: crypto.randomUUID(),
          role: "assistant",
          content: data.reply,
          listings: data.listings,
        },
      ]);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setIsPending(false);
    }
  }

  function send(content) {
    const question = content.trim();
    if (!question || isPending) return;
    // A question that failed is replaced, so the roles keep alternating.
    const answered = messages.at(-1)?.role === "user" ? messages.slice(0, -1) : messages;
    const history = [...answered, { id: crypto.randomUUID(), role: "user", content: question }];
    setMessages(history);
    setText("");
    ask(history);
  }

  return (
    <div className="fixed bottom-[calc(1rem+var(--action-bar-space))] right-4 z-40 sm:bottom-[calc(1.5rem+var(--action-bar-space))] sm:right-6">
      {isOpen && (
        <section
          role="dialog"
          aria-label="Bechedaw Assistant"
          onKeyDown={(event) => event.key === "Escape" && close()}
          className="absolute bottom-0 right-0 flex h-[min(36rem,calc(100dvh-6rem-var(--action-bar-space)))] w-[min(24rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border border-border bg-background shadow-2xl"
        >
          <header className="flex items-center justify-between gap-3 bg-brand-dark px-4 py-3 text-white">
            <div>
              <h2 className="font-semibold">Bechedaw Assistant</h2>
              <p className="text-xs text-white/75">AI can make mistakes. Check the listing.</p>
            </div>
            <button
              type="button"
              aria-label="Close assistant"
              onClick={close}
              className="grid size-9 cursor-pointer place-items-center rounded-full hover:bg-white/10"
            >
              <X className="size-5" aria-hidden="true" />
            </button>
          </header>

          <div className="flex-1 overflow-y-auto p-4">
            {!session ? (
              <div className="flex h-full flex-col items-center justify-center gap-4 text-center">
                <p className="text-muted">Log in to ask about items, prices and selling.</p>
                <ButtonLink href={`/login?next=${encodeURIComponent(pathname)}`}>Log in</ButtonLink>
              </div>
            ) : (
              <>
                {!messages.length && (
                  <div>
                    <p className="font-medium">What are you looking for?</p>
                    <div className="mt-3 space-y-2">
                      {SUGGESTIONS.map((suggestion) => (
                        <button
                          key={suggestion}
                          type="button"
                          onClick={() => send(suggestion)}
                          className="block w-full cursor-pointer rounded-xl border border-border bg-surface px-4 py-2.5 text-left text-sm hover:border-accent"
                        >
                          {suggestion}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
                <AssistantMessages
                  messages={messages}
                  isPending={isPending}
                  onNavigate={() => setIsOpen(false)}
                />
                {error && (
                  <div role="alert" className="mt-4 rounded-xl bg-danger/10 p-3 text-sm">
                    <p className="text-danger">{error}</p>
                    <button
                      type="button"
                      onClick={() => ask(messages)}
                      className="mt-1 cursor-pointer font-medium underline"
                    >
                      Try again
                    </button>
                  </div>
                )}
                <div ref={endRef} />
              </>
            )}
          </div>

          {session && (
            <form
              onSubmit={(event) => {
                event.preventDefault();
                send(text);
              }}
              className="flex gap-2 border-t border-border bg-surface p-3"
            >
              <input
                ref={inputRef}
                value={text}
                onChange={(event) => setText(event.target.value)}
                maxLength={MAX_LENGTH}
                aria-label="Your question"
                placeholder="Ask about an item..."
                className="h-10 min-w-0 flex-1 rounded-full border border-border bg-background px-4 text-sm outline-none focus:border-accent focus:ring-2 focus:ring-accent/20"
              />
              <Button type="submit" isIconOnly isDisabled={isPending || !text.trim()} aria-label="Send">
                <Send className="size-4" aria-hidden="true" />
              </Button>
            </form>
          )}
        </section>
      )}
      <button
        ref={openButtonRef}
        type="button"
        onClick={() => setIsOpen(true)}
        className={`flex cursor-pointer items-center gap-2 rounded-full bg-brand-amber p-4 font-semibold text-brand-dark shadow-lg transition-transform hover:scale-105 motion-reduce:transition-none ${
          isOpen ? "invisible" : ""
        }`}
      >
        <MessageCircle className="size-5" aria-hidden="true" />
        <span className="max-sm:sr-only">Ask assistant</span>
      </button>
    </div>
  );
}
