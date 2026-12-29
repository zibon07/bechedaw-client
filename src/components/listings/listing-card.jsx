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
      <Link href={href} tabIndex={-1} aria-hidden="true" className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={listing.images[0]}
          alt=""
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 300px"
          className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
        />
        <ConditionBadge condition={listing.condition} className="absolute left-3 top-3" />
      </Link>
      <div className="flex flex-1 flex-col p-4">
        <p className="text-sm text-muted">{listing.category?.name}</p>
        <h3 className="mt-0.5 line-clamp-1 font-semibold">
          <Link href={href} className="hover:text-accent hover:underline">
            {listing.title}
          </Link>
        </h3>
        <p className="mt-1 line-clamp-2 min-h-10 text-sm text-muted">{listing.description}</p>
        <p className="mt-3 text-xl font-bold text-accent">{formatPrice(listing.price)}</p>
        <p className="mb-4 mt-1 flex items-center gap-1.5 text-sm text-muted">
          <MapPin className="size-3.5 shrink-0" aria-hidden="true" />
          <span className="truncate">{listing.location}</span>
        </p>
        <ButtonLink
          href={href}
          variant="outline"
          fullWidth
          className="mt-auto"
          aria-label={`View details: ${listing.title}`}
        >
          View Details
        </ButtonLink>
      </div>
    </article>
  );
}
