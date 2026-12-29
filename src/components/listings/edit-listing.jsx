"use client";

import { Skeleton } from "@heroui/react";
import ButtonLink from "@/components/ui/button-link";
import EmptyState from "@/components/ui/empty-state";
import ErrorState from "@/components/ui/error-state";
import { useApi } from "@/hooks/use-api";
import ListingForm from "./listing-form";

export default function EditListing({ id, categories }) {
  // Not refreshed in the background, so the form never changes while typing.
  const { data: listing, error, refresh } = useApi(`/listings/mine/${id}`, {
    revalidateOnFocus: false,
    revalidateOnReconnect: false,
    revalidateIfStale: true,
  });

  if (error) return <ErrorState message={error.message} onRetry={refresh} />;
  if (!listing) return <Skeleton className="h-[40rem] max-w-3xl rounded-2xl" />;
  if (listing.status === "sold") {
    return (
      <EmptyState
        title="This item has been sold"
        description="Sold listings can no longer be edited."
        action={<ButtonLink href="/dashboard/seller/listings">Back to listings</ButtonLink>}
      />
    );
  }
  return <ListingForm key={listing.updatedAt} listing={listing} categories={categories} />;
}
