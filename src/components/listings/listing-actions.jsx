"use client";

import { Button, Skeleton } from "@heroui/react";
import { Heart } from "lucide-react";
import ButtonLink from "@/components/ui/button-link";
import { useWishlist } from "@/hooks/use-wishlist";
import { authClient } from "@/lib/auth-client";

export default function ListingActions({ listingId, sellerId }) {
  const { data: session, isPending: isLoading } = authClient.useSession();
  const { isSaved, isPending, toggle } = useWishlist(listingId);
  const user = session?.user;

  if (isLoading) return <Skeleton className="h-11 w-full rounded-full" />;
  if (user?.id === sellerId) {
    return (
      <ButtonLink href={`/dashboard/seller/listings/${listingId}/edit`} size="lg" fullWidth>
        Edit your listing
      </ButtonLink>
    );
  }
  if (user?.role === "admin") {
    return (
      <p className="rounded-xl bg-surface-secondary px-4 py-3 text-sm text-muted">
        Admin accounts cannot buy items.
      </p>
    );
  }

  const checkoutHref = `/checkout/${listingId}`;
  const loginHref = (next) => `/login?next=${encodeURIComponent(next)}`;
  return (
    <div className="flex gap-3">
      <ButtonLink
        href={user ? checkoutHref : loginHref(checkoutHref)}
        size="lg"
        className="flex-1"
      >
        Buy Now
      </ButtonLink>
      {user ? (
        <Button
          size="lg"
          variant="outline"
          isPending={isPending}
          aria-pressed={isSaved}
          onPress={toggle}
        >
          <Heart
            className={`size-4 ${isSaved ? "fill-danger text-danger" : ""}`}
            aria-hidden="true"
          />
          {isSaved ? "Saved" : "Save"}
        </Button>
      ) : (
        <ButtonLink href={loginHref(`/listings/${listingId}`)} size="lg" variant="outline">
          <Heart className="size-4" aria-hidden="true" />
          Save
        </ButtonLink>
      )}
    </div>
  );
}
