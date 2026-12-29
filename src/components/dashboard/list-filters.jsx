"use client";

import { Search } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const FIELD =
  "h-10 rounded-lg border border-border bg-surface px-3 text-sm outline-none focus:border-accent focus:ring-2 focus:ring-accent/20";
const TYPING_DELAY_MS = 400;

export function FilterBar({ children }) {
  return <div className="mb-5 flex flex-wrap items-end gap-3">{children}</div>;
}

// Waits until the user stops typing before it searches.
export function SearchFilter({ list, placeholder }) {
  const [value, setValue] = useState("");
  const timer = useRef(null);
  useEffect(() => () => clearTimeout(timer.current), []);

  function handleChange(event) {
    const text = event.target.value;
    setValue(text);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => list.setFilter("search", text.trim()), TYPING_DELAY_MS);
  }

  return (
    <label className="relative w-full sm:w-72">
      <span className="sr-only">Search</span>
      <Search
        className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted"
        aria-hidden="true"
      />
      <input
        type="search"
        value={value}
        onChange={handleChange}
        maxLength={100}
        placeholder={placeholder}
        className={`${FIELD} w-full pl-9`}
      />
    </label>
  );
}

export function SelectFilter({ list, name, label, options }) {
  return (
    <label className="max-sm:flex-1">
      <span className="sr-only">{label}</span>
      <select
        value={list.filters[name] ?? ""}
        onChange={(event) => list.setFilter(name, event.target.value)}
        className={`${FIELD} w-full font-medium`}
      >
        <option value="">{label}</option>
        {options.map(([value, text]) => (
          <option key={value} value={value}>
            {text}
          </option>
        ))}
      </select>
    </label>
  );
}

// Days are counted in Bangladesh time, and the last day is included.
function getDayStart(day, offset = 0) {
  if (!day) return "";
  const date = new Date(`${day}T00:00:00+06:00`);
  date.setUTCDate(date.getUTCDate() + offset);
  return date.toISOString();
}

export function DateFilter({ list }) {
  return [
    ["from", "From", 0],
    ["to", "To", 1],
  ].map(([name, label, offset]) => (
    <label key={name} className="flex items-center gap-2 text-sm text-muted max-sm:flex-1">
      {label}
      <input
        type="date"
        onChange={(event) => list.setFilter(name, getDayStart(event.target.value, offset))}
        className={`${FIELD} w-full text-foreground`}
      />
    </label>
  ));
}
