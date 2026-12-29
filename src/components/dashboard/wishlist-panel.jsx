"use client";

import { Button, toast } from "@heroui/react";
import { Heart, Trash2 } from "lucide-react";
import { useState } from "react";
import ListingCard from "@/components/listings/listing-card";
import { ListingGridSkeleton } from "@/components/listings/listing-grid";
import ButtonLink from "@/components/ui/button-link";
import EmptyState from "@/components/ui/empty-state";
import ErrorState from "@/components/ui/error-state";
import PageButtons from "@/components/ui/page-buttons";
import { useApi } from "@/hooks/use-api";
import { api } from "@/lib/api-client";

export default function WishlistPanel() {
  const [page, setPage] = useState(1);
  const [removingId, setRemovingId] = useState(null);
  const { data: listings, meta, error, refresh } = useApi(`/wishlist?limit=12&page=${page}`);

  async function remove(id) {
    setRemovingId(id);
    try {
      const { message } = await api(`/wishlist/${id}`, { method: "DELETE" });
      // Removing the last card on a page goes back to the one before it.
      if (listings.length === 1 && page > 1) setPage(page - 1);
      else await refresh();
      toast.success(message);
    } catch (requestError) {
      toast.danger(requestError.message);
    } finally {
      setRemovingId(null);
    }
  }

  if (error) return <ErrorState message={error.message} onRetry={refresh} />;
  if (!listings) return <ListingGridSkeleton count={3} />;
  if (!listings.length) {
    return (
      <EmptyState
        icon={Heart}
        title="Your wishlist is empty"
        description="Save items you like and they will be waiting here until someone buys them."
        action={<ButtonLink href="/listings">Browse listings</ButtonLink>}
      />
    );
  }

  return (
    <>
      <ul className="grid grid-cols-2 gap-3 sm:gap-5 xl:grid-cols-3">
        {listings.map((listing) => (
          <li key={listing._id} className="relative min-w-0">
            <ListingCard listing={listing} />
            <Button
              isIconOnly
              size="sm"
              variant="secondary"
              aria-label={`Remove ${listing.title} from wishlist`}
              isPending={removingId === listing._id}
              onPress={() => remove(listing._id)}
              className="absolute right-2 top-2 sm:right-3 sm:top-3 bg-surface shadow"
            >
              <Trash2 className="size-4 text-danger" aria-hidden="true" />
            </Button>
          </li>
        ))}
      </ul>
      <PageButtons meta={meta} onChange={setPage} />
    </>
  );
}
