import DashboardHeading from "@/components/dashboard/dashboard-heading";
import ListingForm from "@/components/listings/listing-form";
import { fetchPublicOrThrow } from "@/lib/api-server";

export const metadata = { title: "New listing" };

export default async function CreateListingPage() {
  const { data: categories } = await fetchPublicOrThrow("/categories");
  return (
    <>
      <DashboardHeading title="New listing" description="Good photos and honest details sell faster." />
      <ListingForm categories={categories} />
    </>
  );
}
