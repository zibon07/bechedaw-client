import { Suspense } from "react";
import ListingFilters from "@/components/listings/listing-filters";
import { ListingGridSkeleton } from "@/components/listings/listing-grid";
import ListingResults from "@/components/listings/listing-results";
import SortSelect from "@/components/listings/sort-select";
import Container from "@/components/ui/container";
import { fetchPublic } from "@/lib/api-server";
import { readListingParams, toQueryString } from "@/lib/listing-query";

export const metadata = {
  title: "Browse listings",
  description: "Search pre-owned goods by category, price, condition and location.",
};

export default async function ListingsPage({ searchParams }) {
  const params = readListingParams(await searchParams);
  const categories = (await fetchPublic("/categories"))?.data ?? [];

  return (
    <Container className="py-6 sm:py-10">
      <div className="mb-5 sm:mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="break-words text-2xl font-bold sm:text-4xl">
            {params.search ? `Results for “${params.search}”` : "Browse listings"}
          </h1>
          <p className="mt-1 text-muted sm:mt-2">Pre-owned goods from verified sellers.</p>
        </div>
        <SortSelect params={params} className="hidden shrink-0 lg:flex" />
      </div>
      <div className="grid items-start gap-5 lg:gap-8 lg:grid-cols-[260px_1fr]">
        <ListingFilters params={params} categories={categories} />
        <section aria-label="Results">
          <Suspense
            key={toQueryString(params)}
            fallback={<ListingGridSkeleton count={12} className="" />}
          >
            <ListingResults params={params} />
          </Suspense>
        </section>
      </div>
    </Container>
  );
}
