"use client";

import { useRouter } from "next/navigation";
import { getListingsHref } from "@/lib/listing-query";
import { SORT_LABELS } from "@/lib/listing-options";

export default function SortSelect({ params, className = "" }) {
  const router = useRouter();

  return (
    <label className={`flex items-center gap-2 text-sm ${className}`}>
      <span className="whitespace-nowrap text-muted max-lg:sr-only">Sort by</span>
      <select
        value={SORT_LABELS[params.sort] ? params.sort : "newest"}
        onChange={(event) =>
          router.push(
            getListingsHref({ ...params, sort: event.target.value, page: undefined }),
            { scroll: false }
          )
        }
        className="h-10 w-full rounded-lg border border-border bg-surface px-3 font-medium outline-none focus:border-accent focus:ring-2 focus:ring-accent/20"
      >
        {Object.entries(SORT_LABELS).map(([value, label]) => (
          <option key={value} value={value}>
            {label}
          </option>
        ))}
      </select>
    </label>
  );
}
