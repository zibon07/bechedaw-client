"use client";

import { Button, Spinner } from "@heroui/react";
import { SlidersHorizontal } from "lucide-react";
import { useRouter } from "next/navigation";
import { useOptimistic, useState, useTransition } from "react";
import { getListingsHref } from "@/lib/listing-query";
import { CONDITION_LABELS } from "@/lib/listing-options";
import SortSelect from "./sort-select";

const FIELD =
  "h-10 w-full rounded-lg border border-border bg-surface px-3 text-sm outline-none focus:border-accent focus:ring-2 focus:ring-accent/20";

export default function ListingFilters({ params, categories }) {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [isPending, startTransition] = useTransition();
  // Shows a choice at once, while the results for it are still loading.
  const [filters, setFilters] = useOptimistic(params);

  const conditions = filters.condition?.split(",") ?? [];
  const activeCount = ["category", "condition", "minPrice", "maxPrice", "location"].filter(
    (key) => filters[key]
  ).length;

  function update(changes) {
    const next = { ...filters, ...changes, page: undefined };
    startTransition(() => {
      setFilters(next);
      router.push(getListingsHref(next), { scroll: false });
    });
  }

  function toggleCondition(condition) {
    const next = conditions.includes(condition)
      ? conditions.filter((item) => item !== condition)
      : [...conditions, condition];
    update({ condition: next.join(",") });
  }

  function handleSubmit(event) {
    event.preventDefault();
    const { minPrice, maxPrice, location } = Object.fromEntries(
      new FormData(event.currentTarget)
    );
    // Swapped prices are put the right way round rather than finding nothing.
    const isSwapped = minPrice && maxPrice && Number(minPrice) > Number(maxPrice);
    update({
      minPrice: isSwapped ? maxPrice : minPrice,
      maxPrice: isSwapped ? minPrice : maxPrice,
      location: location.trim(),
    });
    setIsOpen(false);
  }

  return (
    <aside aria-label="Filters">
      <div className="grid grid-cols-2 gap-3 lg:hidden">
        <Button
          variant="outline"
          fullWidth
          aria-expanded={isOpen}
          aria-controls="listing-filters"
          onPress={() => setIsOpen(!isOpen)}
        >
          <SlidersHorizontal className="size-4" aria-hidden="true" />
          {isOpen ? "Hide filters" : "Filters"}
          {activeCount > 0 && ` (${activeCount})`}
        </Button>
        <SortSelect params={params} />
      </div>

      <form
        id="listing-filters"
        onSubmit={handleSubmit}
        className={`${
          isOpen ? "mt-4 block" : "hidden"
        } space-y-6 rounded-2xl border border-border bg-surface p-5 lg:mt-0 lg:block`}
      >
        <div className="flex min-h-6 items-center justify-between">
          <h2 className="flex items-center gap-2 text-lg font-semibold">
            Filters {isPending && <Spinner size="sm" />}
          </h2>
          {activeCount > 0 && (
            <button
              type="button"
              onClick={() =>
                update({
                  category: "",
                  condition: "",
                  minPrice: "",
                  maxPrice: "",
                  location: "",
                })
              }
              className="cursor-pointer text-sm font-medium text-accent underline"
            >
              Clear all
            </button>
          )}
        </div>

        <label className="block">
          <span className="mb-2 block text-sm font-medium">Category</span>
          <select
            value={filters.category ?? ""}
            onChange={(event) => update({ category: event.target.value })}
            className={FIELD}
          >
            <option value="">All categories</option>
            {categories.map(({ _id, name, listingCount }) => (
              <option key={_id} value={_id}>
                {name} ({listingCount})
              </option>
            ))}
          </select>
        </label>

        <fieldset>
          <legend className="mb-2 text-sm font-medium">Condition</legend>
          <div className="space-y-2.5">
            {Object.entries(CONDITION_LABELS).map(([value, label]) => (
              <label key={value} className="flex cursor-pointer items-center gap-3 text-sm">
                <input
                  type="checkbox"
                  checked={conditions.includes(value)}
                  onChange={() => toggleCondition(value)}
                  className="size-4 accent-accent"
                />
                {label}
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="mb-2 text-sm font-medium">Price (৳)</legend>
          <div className="grid grid-cols-2 gap-3">
            {[
              ["minPrice", "Min"],
              ["maxPrice", "Max"],
            ].map(([name, label]) => (
              <input
                key={`${name}-${params[name] ?? ""}`}
                type="number"
                name={name}
                min="0"
                inputMode="numeric"
                aria-label={`${label} price`}
                placeholder={label}
                defaultValue={params[name]}
                className={FIELD}
              />
            ))}
          </div>
        </fieldset>

        <label className="block">
          <span className="mb-2 block text-sm font-medium">Location</span>
          <input
            key={params.location ?? ""}
            name="location"
            maxLength={80}
            placeholder="Dhaka, Sylhet..."
            defaultValue={params.location}
            className={FIELD}
          />
        </label>

        <Button type="submit" fullWidth>
          Apply filters
        </Button>
      </form>
    </aside>
  );
}
