import { CloudOff, SearchX } from "lucide-react";
import Link from "next/link";
import ButtonLink from "@/components/ui/button-link";
import EmptyState from "@/components/ui/empty-state";
import Pagination from "@/components/ui/pagination";
import { fetchPublic } from "@/lib/api-server";
import { getListingsHref, toQueryString } from "@/lib/listing-query";
import ListingGrid from "./listing-grid";

export default async function ListingResults({ params }) {
  const result = await fetchPublic(`/listings${toQueryString({ ...params, limit: 12 })}`);

  if (!result) {
    return (
      <EmptyState
        icon={CloudOff}
        title="Listings could not be loaded"
        description="Please check your filters or try again in a moment."
        action={<ButtonLink href="/listings">Reset and try again</ButtonLink>}
      />
    );
  }

  const { data: listings, meta } = result;
  if (!listings.length) {
    return (
      <EmptyState
        icon={SearchX}
        title="Nothing matches yet"
        description="Try fewer filters, a wider price range or a different word."
        action={<ButtonLink href="/listings">Show all listings</ButtonLink>}
      />
    );
  }

  const first = (meta.page - 1) * meta.limit + 1;
  return (
    <>
      <p className="mb-4 text-sm text-muted">
        Showing {first} to {first + listings.length - 1} of {meta.total}{" "}
        {meta.total === 1 ? "listing" : "listings"}
      </p>
      <ListingGrid listings={listings} className="" />
      <Pagination
        page={meta.page}
        totalPages={meta.totalPages}
        renderLink={(page, props) => (
          <Link href={getListingsHref({ ...params, page: String(page) })} {...props} />
        )}
      />
    </>
  );
}
