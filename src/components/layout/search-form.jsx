"use client";

import { Search } from "lucide-react";
import { useRouter } from "next/navigation";

export default function SearchForm({ className = "", onSearch }) {
  const router = useRouter();

  function handleSubmit(event) {
    event.preventDefault();
    const search = new FormData(event.currentTarget).get("search").trim();
    router.push(search ? `/listings?search=${encodeURIComponent(search)}` : "/listings");
    onSearch?.();
  }

  return (
    <form role="search" onSubmit={handleSubmit} className={`relative ${className}`}>
      <Search
        className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted"
        aria-hidden="true"
      />
      <input
        type="search"
        name="search"
        maxLength={100}
        aria-label="Search listings"
        placeholder="Search phones, sofas, books..."
        className="h-10 w-full rounded-full border border-border bg-surface pl-10 pr-4 text-sm outline-none transition-colors placeholder:text-muted focus:border-accent focus:ring-2 focus:ring-accent/20"
      />
    </form>
  );
}
