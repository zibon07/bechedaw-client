"use client";

import { MessageCircle } from "lucide-react";
import { useState } from "react";
import ButtonLink from "@/components/ui/button-link";
import EmptyState from "@/components/ui/empty-state";
import ErrorState from "@/components/ui/error-state";
import { useApi } from "@/hooks/use-api";
import ChatThread from "./chat-thread";
import ConversationList from "./conversation-list";
import { getPollingOptions } from "./polling";

const REFRESH_MS = 15000;
const PAGE_SIZE = 20;
const MAX_CONVERSATIONS = 50;

// Phones show either the list or one chat; large screens show both.
export default function MessagesView({ basePath, activeId }) {
  const [limit, setLimit] = useState(PAGE_SIZE);
  const { data: conversations, meta, error, refresh } = useApi(
    `/conversations?limit=${limit}`,
    getPollingOptions(REFRESH_MS)
  );

  if (!activeId && error && !conversations) {
    return <ErrorState message={error.message} onRetry={refresh} />;
  }
  if (!activeId && conversations?.length === 0) {
    return (
      <EmptyState
        icon={MessageCircle}
        title="No messages yet"
        description="Open a listing and press Message seller to ask about an item."
        action={<ButtonLink href="/listings">Browse listings</ButtonLink>}
      />
    );
  }

  return (
    <div className="grid overflow-hidden rounded-2xl border border-border bg-surface lg:h-[calc(100dvh-13rem)] lg:min-h-96 lg:grid-cols-[20rem_1fr]">
      <div
        className={`min-w-0 overflow-y-auto lg:border-r lg:border-border ${
          activeId ? "max-lg:hidden" : ""
        }`}
      >
        <ConversationList
          conversations={conversations}
          basePath={basePath}
          activeId={activeId}
        />
        {meta?.total > limit && limit < MAX_CONVERSATIONS && (
          <button
            type="button"
            onClick={() => setLimit(MAX_CONVERSATIONS)}
            className="block w-full cursor-pointer p-4 text-sm font-medium text-accent underline"
          >
            Show more
          </button>
        )}
      </div>
      <div
        className={`min-h-0 min-w-0 ${
          activeId ? "max-lg:h-[calc(100dvh-8rem)]" : "max-lg:hidden"
        }`}
      >
        {activeId ? (
          <ChatThread
            key={activeId}
            conversationId={activeId}
            basePath={basePath}
            onChange={refresh}
          />
        ) : (
          <p className="grid h-full place-items-center p-6 text-muted">
            Choose a conversation to read it.
          </p>
        )}
      </div>
    </div>
  );
}
