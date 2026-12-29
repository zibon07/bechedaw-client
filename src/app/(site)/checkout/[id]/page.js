import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import CheckoutForm from "@/components/checkout/checkout-form";
import ItemThumb from "@/components/orders/item-thumb";
import Container from "@/components/ui/container";
import { fetchPublicOrThrow } from "@/lib/api-server";
import { formatPrice } from "@/lib/format";
import { CONDITION_LABELS } from "@/lib/listing-options";
import { requireUser } from "@/lib/session";

export const metadata = { title: "Checkout" };

export default async function CheckoutPage({ params }) {
  const [user, { id }] = await Promise.all([requireUser(), params]);
  if (user.role === "admin") redirect("/unauthorized");

  const listing = /^[0-9a-f]{24}$/i.test(id)
    ? (await fetchPublicOrThrow(`/listings/${id}`))?.data
    : null;
  if (!listing) notFound();
  // Sellers cannot buy their own item, so they go back to it.
  if (listing.sellerId === user.id) redirect(`/listings/${id}`);

  return (
    <Container className="py-10">
      <h1 className="mb-8 text-3xl font-bold">Checkout</h1>
      <div className="grid items-start gap-8 lg:grid-cols-[1.5fr_1fr]">
        <CheckoutForm listingId={listing._id} price={listing.price} />
        <section className="rounded-2xl border border-border bg-surface p-6 max-lg:order-first lg:sticky lg:top-24">
          <h2 className="text-xl font-semibold">Your item</h2>
          <div className="mt-5 flex gap-4">
            <ItemThumb src={listing.images[0]} className="size-20" />
            <div className="min-w-0">
              <Link href={`/listings/${id}`} className="break-words font-medium hover:underline">
                {listing.title}
              </Link>
              <p className="mt-1 text-sm text-muted">
                {CONDITION_LABELS[listing.condition]} · {listing.location}
              </p>
              <p className="text-sm text-muted">
                Sold by {listing.seller?.businessName || listing.seller?.name}
              </p>
            </div>
          </div>
          <dl className="mt-6 flex items-baseline justify-between border-t border-separator pt-5">
            <dt className="font-medium">Total</dt>
            <dd className="text-2xl font-bold text-accent">{formatPrice(listing.price)}</dd>
          </dl>
        </section>
      </div>
    </Container>
  );
}
