import { Skeleton } from "@heroui/react";
import ListingCard from "./listing-card";

// Two columns on phones, where most visitors browse.
const GRID = "grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3";

export default function ListingGrid({ listings, className = "xl:grid-cols-4" }) {
  return (
    <ul className={`${GRID} ${className}`}>
      {listings.map((listing) => (
        <li key={listing._id} className="min-w-0">
          <ListingCard listing={listing} />
        </li>
      ))}
    </ul>
  );
}

export function ListingGridSkeleton({ count = 8, className = "xl:grid-cols-4" }) {
  return (
    <div role="status" aria-label="Loading listings" className={`${GRID} ${className}`}>
      {Array.from({ length: count }, (_, index) => (
        <div key={index} className="overflow-hidden rounded-2xl border border-border bg-surface">
          <Skeleton className="aspect-square rounded-none sm:aspect-[4/3]" />
          <div className="space-y-3 p-3 sm:p-4">
            <Skeleton className="h-4 w-1/3 rounded" />
            <Skeleton className="h-5 w-4/5 rounded" />
            <Skeleton className="h-10 w-full rounded" />
            <Skeleton className="h-6 w-2/5 rounded" />
            <Skeleton className="h-10 w-full rounded-full" />
          </div>
        </div>
      ))}
    </div>
  );
}
