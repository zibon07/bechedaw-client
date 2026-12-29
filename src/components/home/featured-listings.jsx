import { CloudOff, PackageOpen } from "lucide-react";
import ListingGrid from "@/components/listings/listing-grid";
import ButtonLink from "@/components/ui/button-link";
import EmptyState from "@/components/ui/empty-state";
import { fetchPublic } from "@/lib/api-server";

export default async function FeaturedListings() {
  const result = await fetchPublic("/listings?featured=true&limit=8");

  if (!result) {
    return (
      <EmptyState
        icon={CloudOff}
        title="Listings could not be loaded"
        description="Please refresh the page in a moment."
      />
    );
  }
  if (!result.data.length) {
    return (
      <EmptyState
        icon={PackageOpen}
        title="No featured listings right now"
        description="Browse everything our sellers have to offer instead."
        action={<ButtonLink href="/listings">Browse all listings</ButtonLink>}
      />
    );
  }
  return <ListingGrid listings={result.data} />;
}
