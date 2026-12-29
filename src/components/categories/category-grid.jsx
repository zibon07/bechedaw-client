import { Skeleton } from "@heroui/react";
import { ArrowUpRight, Shapes } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import EmptyState from "@/components/ui/empty-state";
import { fetchPublic } from "@/lib/api-server";

const GRID = "grid gap-5 sm:grid-cols-2 lg:grid-cols-3";

export default async function CategoryGrid({ limit }) {
  const result = await fetchPublic("/categories");

  if (!result?.data.length) {
    return (
      <EmptyState
        icon={Shapes}
        title={result ? "No categories yet" : "Categories could not be loaded"}
        description={result ? "Please check back soon." : "Please refresh the page in a moment."}
      />
    );
  }

  return (
    <ul className={GRID}>
      {result.data.slice(0, limit).map(({ _id, name, description, image, listingCount }) => (
        <li key={_id}>
          <Link
            href={`/listings?category=${_id}`}
            className="group relative flex aspect-[16/10] flex-col justify-end overflow-hidden rounded-2xl bg-brand-dark p-5 text-white"
          >
            <Image
              src={image}
              alt=""
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
              className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/50 to-transparent" />
            <ArrowUpRight
              className="absolute right-4 top-4 size-9 rounded-full bg-surface p-2 text-accent transition-colors group-hover:bg-brand-amber"
              aria-hidden="true"
            />
            <span className="relative font-display text-xl font-bold">{name}</span>
            <span className="relative mt-0.5 text-sm text-white/85">{description}</span>
            <span className="relative mt-2 text-sm font-semibold text-brand-amber">
              {listingCount} {listingCount === 1 ? "listing" : "listings"}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function CategoryGridSkeleton() {
  return (
    <div role="status" aria-label="Loading categories" className={GRID}>
      {Array.from({ length: 6 }, (_, index) => (
        <Skeleton key={index} className="aspect-[16/10] rounded-2xl" />
      ))}
    </div>
  );
}
