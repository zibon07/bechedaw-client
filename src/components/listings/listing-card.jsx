import { MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import ButtonLink from "@/components/ui/button-link";
import { formatPrice } from "@/lib/format";
import ConditionBadge from "./condition-badge";

export default function ListingCard({ listing }) {
  const href = `/listings/${listing._id}`;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-shadow hover:shadow-lg">
      <Link href={href} tabIndex={-1} aria-hidden="true" className="relative aspect-square overflow-hidden sm:aspect-[4/3]">
        <Image
          src={listing.images[0]}
          alt=""
          fill
          sizes="(max-width: 1024px) 50vw, 300px"
          className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
        />
        <ConditionBadge condition={listing.condition} className="absolute left-2 top-2 sm:left-3 sm:top-3" />
      </Link>
      <div className="flex flex-1 flex-col p-3 sm:p-4">
        <p className="truncate text-xs text-muted sm:text-sm">{listing.category?.name}</p>
        <h3 className="mt-0.5 line-clamp-2 min-h-10 text-sm font-semibold sm:line-clamp-1 sm:min-h-0 sm:text-base">
          <Link href={href} className="hover:text-accent hover:underline">
            {listing.title}
          </Link>
        </h3>
        <p className="mt-1 line-clamp-1 text-xs text-muted sm:line-clamp-2 sm:min-h-10 sm:text-sm">{listing.description}</p>
        <p className="mt-2 text-lg font-bold text-accent sm:mt-3 sm:text-xl">{formatPrice(listing.price)}</p>
        <p className="mb-3 mt-1 flex items-center gap-1 text-xs text-muted sm:mb-4 sm:gap-1.5 sm:text-sm">
          <MapPin className="size-3.5 shrink-0" aria-hidden="true" />
          <span className="truncate">{listing.location}</span>
        </p>
        <ButtonLink
          href={href}
          variant="outline"
          fullWidth
          className="mt-auto max-sm:px-2 max-sm:text-sm"
          aria-label={`View details: ${listing.title}`}
        >
          View Details
        </ButtonLink>
      </div>
    </article>
  );
}
