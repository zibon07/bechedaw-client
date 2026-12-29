"use client";

import { Spinner } from "@heroui/react";
import Link from "next/link";
import ItemThumb from "@/components/orders/item-thumb";
import { formatPrice } from "@/lib/format";
import { CONDITION_LABELS } from "@/lib/listing-options";

function ListingLink({ listing, onNavigate }) {
  return (
    <Link
      href={`/listings/${listing._id}`}
      onClick={onNavigate}
      className="flex items-center gap-3 rounded-xl border border-border bg-surface p-2 hover:border-accent"
    >
      <ItemThumb src={listing.image} />
      <span className="min-w-0 text-sm">
        <span className="block truncate font-medium">{listing.title}</span>
        <span className="block font-semibold text-accent">{formatPrice(listing.price)}</span>
        <span className="block truncate text-xs text-muted">
          {CONDITION_LABELS[listing.condition]} · {listing.location}
        </span>
      </span>
    </Link>
  );
}

// Answers are shown as plain text, never as HTML.
export default function AssistantMessages({ messages, isPending, onNavigate }) {
  return (
    <ul className="space-y-4" aria-live="polite">
      {messages.map(({ id, role, content, listings }) => (
        <li key={id} className={role === "user" ? "flex justify-end" : ""}>
          <p
            className={`w-fit max-w-[85%] whitespace-pre-wrap break-words rounded-2xl px-4 py-2.5 text-sm ${
              role === "user"
                ? "rounded-br-sm bg-accent text-white"
                : "rounded-bl-sm bg-surface-secondary"
            }`}
          >
            {content}
          </p>
          {listings?.length > 0 && (
            <div className="mt-2 space-y-2">
              {listings.map((listing) => (
                <ListingLink key={listing._id} listing={listing} onNavigate={onNavigate} />
              ))}
            </div>
          )}
        </li>
      ))}
      {isPending && (
        <li className="flex w-fit items-center gap-2 rounded-2xl rounded-bl-sm bg-surface-secondary px-4 py-2.5 text-sm text-muted">
          <Spinner size="sm" color="current" />
          Looking for you...
        </li>
      )}
    </ul>
  );
}
