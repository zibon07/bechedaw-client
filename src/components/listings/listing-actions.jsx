"use client";

import { Button, Skeleton } from "@heroui/react";
import { Heart } from "lucide-react";
import ButtonLink from "@/components/ui/button-link";
import { useWishlist } from "@/hooks/use-wishlist";
import { authClient } from "@/lib/auth-client";
import { formatPrice } from "@/lib/format";

// Below lg this is a bar fixed to the bottom of the screen; globals.css makes room for it.
function ActionBar({ price, children }) {
  return (
    <div
      data-action-bar
      className="flex items-center gap-3 max-lg:fixed max-lg:inset-x-0 max-lg:bottom-0 max-lg:z-30 max-lg:m-0 max-lg:h-(--action-bar-height) max-lg:border-t max-lg:border-border max-lg:bg-surface max-lg:px-4 max-lg:shadow-[0_-4px_16px_rgb(0_0_0/0.08)] sm:max-lg:px-6"
    >
      <p className="shrink-0 text-lg font-bold text-accent lg:hidden">{formatPrice(price)}</p>
      {children}
    </div>
  );
}

export default function ListingActions({ listingId, sellerId, price }) {
  const { data: session, isPending: isLoading } = authClient.useSession();
  const { isSaved, isPending, toggle } = useWishlist(listingId);
  const user = session?.user;

  if (isLoading) {
    return (
      <ActionBar price={price}>
        <Skeleton className="h-11 flex-1 rounded-full" />
      </ActionBar>
    );
  }
  if (user?.id === sellerId) {
    return (
      <ActionBar price={price}>
        <ButtonLink
          href={`/dashboard/seller/listings/${listingId}/edit`}
          size="lg"
          className="flex-1"
        >
          Edit your listing
        </ButtonLink>
      </ActionBar>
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
    <ActionBar price={price}>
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
          className="max-lg:px-4"
          onPress={toggle}
        >
          <Heart
            className={`size-4 ${isSaved ? "fill-danger text-danger" : ""}`}
            aria-hidden="true"
          />
          <span className="max-lg:sr-only">{isSaved ? "Saved" : "Save"}</span>
        </Button>
      ) : (
        <ButtonLink
          href={loginHref(`/listings/${listingId}`)}
          size="lg"
          variant="outline"
          className="max-lg:px-4"
        >
          <Heart className="size-4" aria-hidden="true" />
          <span className="max-lg:sr-only">Save</span>
        </ButtonLink>
      )}
    </ActionBar>
  );
}
