import { CalendarDays, ChevronRight, Eye, MapPin } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cache, Suspense } from "react";
import ConditionBadge from "@/components/listings/condition-badge";
import ListingActions from "@/components/listings/listing-actions";
import ListingGallery from "@/components/listings/listing-gallery";
import ListingGrid, { ListingGridSkeleton } from "@/components/listings/listing-grid";
import SellerCard from "@/components/listings/seller-card";
import MessageSeller from "@/components/messages/message-seller";
import SellerReviews from "@/components/reviews/seller-reviews";
import ViewCounter from "@/components/listings/view-counter";
import Container from "@/components/ui/container";
import SectionHeading from "@/components/ui/section-heading";
import { fetchPublic, fetchPublicOrThrow } from "@/lib/api-server";
import { formatDate, formatPrice } from "@/lib/format";

// Shared by the metadata and the page, so the listing is loaded once.
const getListing = cache(async (id) => {
  if (!/^[0-9a-f]{24}$/i.test(id)) return null;
  return (await fetchPublicOrThrow(`/listings/${id}`))?.data ?? null;
});

export async function generateMetadata({ params }) {
  const listing = await getListing((await params).id);
  if (!listing) return { title: "Listing not found" };
  return {
    title: listing.title,
    description: listing.description.slice(0, 155),
    openGraph: { images: [listing.images[0]] },
  };
}

async function SimilarListings({ listing }) {
  const result = await fetchPublic(`/listings?category=${listing.categoryId}&limit=5`);
  const similar = (result?.data ?? [])
    .filter(({ _id }) => _id !== listing._id)
    .slice(0, 4);
  if (!similar.length) return null;

  return (
    <section className="mt-16">
      <SectionHeading title={`More in ${listing.category.name}`} />
      <ListingGrid listings={similar} />
    </section>
  );
}

export default async function ListingPage({ params }) {
  const listing = await getListing((await params).id);
  if (!listing) notFound();
  const reviews = await fetchPublic(`/reviews/seller/${listing.sellerId}?limit=5`);

  return (
    <Container className="py-8">
      <ViewCounter listingId={listing._id} />
      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted">
        <ol className="flex flex-wrap items-center gap-1.5">
          <li>
            <Link href="/listings" className="hover:text-accent hover:underline">
              Listings
            </Link>
          </li>
          {listing.category && (
            <li className="flex items-center gap-1.5">
              <ChevronRight className="size-3.5" aria-hidden="true" />
              <Link
                href={`/listings?category=${listing.categoryId}`}
                className="hover:text-accent hover:underline"
              >
                {listing.category.name}
              </Link>
            </li>
          )}
          <li className="flex min-w-0 items-center gap-1.5">
            <ChevronRight className="size-3.5 shrink-0" aria-hidden="true" />
            <span aria-current="page" className="truncate text-foreground">
              {listing.title}
            </span>
          </li>
        </ol>
      </nav>

      <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:gap-12">
        <ListingGallery images={listing.images} title={listing.title} />

        <div className="space-y-6">
          <div>
            <ConditionBadge condition={listing.condition} />
            <h1 className="mt-4 break-words text-3xl font-bold">{listing.title}</h1>
            <p className="mt-3 text-4xl font-bold text-accent">
              {formatPrice(listing.price)}
            </p>
          </div>
          <ul className="space-y-2.5 text-muted">
            <li className="flex items-center gap-2.5">
              <MapPin className="size-4 shrink-0" aria-hidden="true" />
              {listing.location}
            </li>
            <li className="flex items-center gap-2.5">
              <CalendarDays className="size-4 shrink-0" aria-hidden="true" />
              Posted {formatDate(listing.createdAt)}
            </li>
            <li className="flex items-center gap-2.5">
              <Eye className="size-4 shrink-0" aria-hidden="true" />
              {listing.views} {listing.views === 1 ? "view" : "views"}
            </li>
          </ul>
          <ListingActions
            listingId={listing._id}
            sellerId={listing.sellerId}
            price={listing.price}
          />
          {listing.seller && (
            <SellerCard seller={listing.seller} rating={reviews?.meta.rating} />
          )}
          <MessageSeller listingId={listing._id} sellerId={listing.sellerId} />
        </div>
      </div>

      <section className="mt-12 max-w-3xl">
        <h2 className="text-2xl font-bold">Description</h2>
        <p className="mt-4 whitespace-pre-line break-words leading-relaxed">
          {listing.description}
        </p>
      </section>

      <SellerReviews result={reviews} />

      {listing.category && (
        <Suspense fallback={<div className="mt-16"><ListingGridSkeleton count={4} /></div>}>
          <SimilarListings listing={listing} />
        </Suspense>
      )}
    </Container>
  );
}
