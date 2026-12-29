import { BadgeCheck } from "lucide-react";
import StarRating from "@/components/ui/star-rating";
import UserAvatar from "@/components/ui/user-avatar";
import { formatDate } from "@/lib/format";

export default function SellerCard({ seller, rating }) {
  const name = seller.businessName || seller.name;

  return (
    <section
      aria-label="Seller"
      className="flex items-center gap-4 rounded-2xl border border-border bg-surface p-5"
    >
      <UserAvatar user={{ name, image: seller.profileImage }} size="lg" />
      <div className="min-w-0">
        <p className="flex items-center gap-1.5 font-semibold">
          <span className="truncate">{name}</span>
          <BadgeCheck className="size-4 shrink-0 text-success" aria-label="Verified seller" />
        </p>
        {rating?.count > 0 && (
          <a
            href="#reviews"
            className="flex items-center gap-1.5 text-sm hover:text-accent hover:underline"
          >
            <StarRating rating={rating.average} className="size-3.5" />
            {rating.average} ({rating.count})
          </a>
        )}
        <p className="text-sm text-muted">Member since {formatDate(seller.createdAt)}</p>
      </div>
    </section>
  );
}
