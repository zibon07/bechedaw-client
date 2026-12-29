"use client";

import { Skeleton } from "@heroui/react";
import Link from "next/link";
import ItemThumb from "@/components/orders/item-thumb";
import { formatTimeAgo } from "@/lib/format";

export default function ConversationList({ conversations, basePath, activeId }) {
  if (!conversations) {
    return (
      <div className="space-y-3 p-4">
        {[1, 2, 3].map((key) => (
          <Skeleton key={key} className="h-16 rounded-xl" />
        ))}
      </div>
    );
  }

  return (
    <ul className="divide-y divide-separator">
      {conversations.map(({ _id, listing, person, lastMessage, lastMessageAt, unread }) => {
        const isUnread = unread > 0 && _id !== activeId;
        return (
          <li key={_id}>
            <Link
              href={`${basePath}/${_id}`}
              aria-current={_id === activeId ? "page" : undefined}
              className={`flex gap-3 px-4 py-3.5 hover:bg-surface-secondary ${
                _id === activeId ? "bg-surface-secondary" : ""
              }`}
            >
              <ItemThumb src={listing?.image} />
              <span className="min-w-0 flex-1 text-sm">
                <span className="flex items-baseline justify-between gap-2">
                  <span className="truncate font-semibold">{person.name}</span>
                  <span className="shrink-0 text-xs text-muted">
                    {formatTimeAgo(lastMessageAt)}
                  </span>
                </span>
                <span className="block truncate text-muted">
                  {listing?.title ?? "Removed listing"}
                </span>
                <span className="flex items-center gap-2">
                  <span className={`flex-1 truncate ${isUnread ? "font-semibold" : "text-muted"}`}>
                    {lastMessage?.isMine && "You: "}
                    {lastMessage?.text}
                  </span>
                  {isUnread && (
                    <span className="grid min-w-5 shrink-0 place-items-center rounded-full bg-danger px-1.5 text-xs font-bold leading-5 text-white">
                      {unread}
                      <span className="sr-only"> unread</span>
                    </span>
                  )}
                </span>
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
