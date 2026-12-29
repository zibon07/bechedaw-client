"use client";

import { Skeleton } from "@heroui/react";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import ItemThumb from "@/components/orders/item-thumb";
import ErrorState from "@/components/ui/error-state";
import { useApi } from "@/hooks/use-api";
import { api } from "@/lib/api-client";
import { formatDateTime, formatPrice } from "@/lib/format";
import MessageForm from "./message-form";
import { getPollingOptions } from "./polling";

const REFRESH_MS = 4000;
const PAGE_SIZE = 50;
const MAX_MESSAGES = 500;

export default function ChatThread({ conversationId, basePath, onChange }) {
  const path = `/conversations/${conversationId}`;
  const [limit, setLimit] = useState(PAGE_SIZE);
  const { data: conversation, error, refresh } = useApi(path);
  // New messages are fetched every few seconds while this tab is visible.
  const {
    data: messages,
    meta,
    error: messagesError,
    refresh: refreshMessages,
  } = useApi(`${path}/messages?limit=${limit}`, getPollingOptions(REFRESH_MS));
  const scrollRef = useRef(null);
  const lastId = messages?.at(-1)?._id;
  const unread = meta?.unread ?? 0;

  useEffect(() => {
    const box = scrollRef.current;
    if (box) box.scrollTop = box.scrollHeight;
  }, [lastId]);

  useEffect(() => {
    if (!unread) return;
    // If this fails, the next refresh still reports unread messages.
    api(`${path}/read`, { method: "PATCH" }).then(onChange, () => {});
  }, [path, unread, lastId, onChange]);

  // A failed background refresh keeps the messages already on screen.
  if (error && !conversation) return <ErrorState message={error.message} onRetry={refresh} />;
  if (messagesError && !messages) {
    return <ErrorState message={messagesError.message} onRetry={refreshMessages} />;
  }

  const listing = conversation?.listing;
  return (
    <section aria-label="Conversation" className="flex h-full min-h-0 flex-col">
      <header className="flex items-center gap-3 border-b border-border p-3">
        <Link
          href={basePath}
          aria-label="Back to all messages"
          className="grid size-9 shrink-0 place-items-center rounded-full hover:bg-surface-secondary lg:hidden"
        >
          <ArrowLeft className="size-5" aria-hidden="true" />
        </Link>
        {conversation ? (
          <>
            <ItemThumb src={listing?.image} className="size-10" />
            <div className="min-w-0 text-sm">
              <h2 className="truncate font-semibold">{conversation.person.name}</h2>
              <p className="truncate text-muted">
                {listing?.isAvailable ? (
                  <Link href={`/listings/${listing._id}`} className="hover:underline">
                    {listing.title} · {formatPrice(listing.price)}
                  </Link>
                ) : (
                  `${listing?.title ?? "Removed listing"} · No longer for sale`
                )}
              </p>
            </div>
          </>
        ) : (
          <Skeleton className="h-10 w-48 rounded-lg" />
        )}
      </header>

      <div
        ref={scrollRef}
        role="log"
        aria-label="Messages"
        tabIndex={0}
        className="min-h-0 flex-1 space-y-3 overflow-y-auto p-4"
      >
        <p className="mx-auto max-w-sm text-center text-xs text-muted">
          For your safety, always pay through Bechedaw and never share card details here.
        </p>
        {meta?.total > limit && limit < MAX_MESSAGES && (
          <button
            type="button"
            onClick={() => setLimit(limit + PAGE_SIZE)}
            className="mx-auto block cursor-pointer text-sm font-medium text-accent underline"
          >
            Show earlier messages
          </button>
        )}
        {messages?.map(({ _id, text, createdAt, isMine }) => (
          <div key={_id} className={`flex flex-col ${isMine ? "items-end" : "items-start"}`}>
            <p
              className={`max-w-[85%] whitespace-pre-wrap break-words rounded-2xl px-4 py-2 text-sm ${
                isMine ? "bg-accent text-accent-foreground" : "bg-surface-secondary"
              }`}
            >
              <span className="sr-only">{isMine ? "You: " : "Them: "}</span>
              {text}
            </p>
            <time dateTime={createdAt} className="mt-1 px-1 text-xs text-muted">
              {formatDateTime(createdAt)}
            </time>
          </div>
        ))}
      </div>

      <MessageForm
        conversationId={conversationId}
        onSent={() => Promise.all([refreshMessages(), onChange()])}
      />
    </section>
  );
}
