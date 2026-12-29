"use client";

import { Button } from "@heroui/react";
import { Send } from "lucide-react";
import { useState } from "react";
import FormError from "@/components/forms/form-error";
import { api } from "@/lib/api-client";

export const MAX_MESSAGE_LENGTH = 1000;

export default function MessageForm({ conversationId, onSent }) {
  const [text, setText] = useState("");
  const [error, setError] = useState(null);
  const [isPending, setIsPending] = useState(false);

  async function send() {
    if (!text.trim() || isPending) return;
    setError(null);
    setIsPending(true);
    try {
      await api(`/conversations/${conversationId}/messages`, {
        method: "POST",
        body: { text },
      });
      setText("");
      await onSent();
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setIsPending(false);
    }
  }

  function handleKeyDown(event) {
    // isComposing: Enter confirms a word in Bangla and other keyboard tools.
    if (event.key !== "Enter" || event.shiftKey || event.nativeEvent.isComposing) return;
    event.preventDefault();
    send();
  }

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        send();
      }}
      className="space-y-2 border-t border-border p-3"
    >
      <FormError>{error}</FormError>
      <div className="flex items-end gap-2">
        <textarea
          value={text}
          onChange={(event) => setText(event.target.value)}
          onKeyDown={handleKeyDown}
          rows={1}
          maxLength={MAX_MESSAGE_LENGTH}
          aria-label="Your message"
          placeholder="Write a message..."
          className="field-sizing-content max-h-32 min-h-10 min-w-0 flex-1 resize-none rounded-2xl border border-border bg-background px-4 py-2 text-sm outline-none focus:border-accent focus:ring-2 focus:ring-accent/20"
        />
        <Button type="submit" isIconOnly isDisabled={isPending || !text.trim()} aria-label="Send">
          <Send className="size-4" aria-hidden="true" />
        </Button>
      </div>
    </form>
  );
}
