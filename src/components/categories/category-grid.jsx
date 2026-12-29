import { Skeleton } from "@heroui/react";
import { ArrowUpRight, Shapes } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import EmptyState from "@/components/ui/empty-state";
import { fetchPublic } from "@/lib/api-server";

const GRID = "grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3";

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
            className="group relative flex aspect-[4/3] flex-col justify-end overflow-hidden rounded-2xl bg-brand-dark p-3.5 sm:aspect-[16/10] sm:p-5 text-white"
          >
            <Image
              src={image}
              alt=""
              fill
              sizes="(max-width: 1024px) 50vw, 400px"
              className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/50 to-transparent" />
            <ArrowUpRight
              className="absolute right-3 top-3 size-8 sm:right-4 sm:top-4 sm:size-9 rounded-full bg-surface p-2 text-accent transition-colors group-hover:bg-brand-amber"
              aria-hidden="true"
            />
            <span className="relative font-display text-base sm:text-xl font-bold">{name}</span>
            <span className="relative mt-0.5 hidden text-sm text-white/85 sm:block">{description}</span>
            <span className="relative text-sm font-semibold text-brand-amber sm:mt-2">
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
        <Skeleton key={index} className="aspect-[4/3] rounded-2xl sm:aspect-[16/10]" />
      ))}
    </div>
  );
}
