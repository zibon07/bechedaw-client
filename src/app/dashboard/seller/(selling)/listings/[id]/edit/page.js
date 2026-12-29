import DashboardHeading from "@/components/dashboard/dashboard-heading";
import EditListing from "@/components/listings/edit-listing";
import { fetchPublicOrThrow } from "@/lib/api-server";

export const metadata = { title: "Edit listing" };

export default async function EditListingPage({ params }) {
  const [{ id }, { data: categories }] = await Promise.all([
    params,
    fetchPublicOrThrow("/categories"),
  ]);
  return (
    <>
      <DashboardHeading title="Edit listing" />
      <EditListing id={id} categories={categories} />
    </>
  );
}
