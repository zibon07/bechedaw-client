import ListingsTable from "@/components/admin/listings-table";
import DashboardHeading from "@/components/dashboard/dashboard-heading";

export const metadata = { title: "Listings" };

export default function Page() {
  return (
    <>
      <DashboardHeading title="Listings" description="Approve new items and choose what the homepage features." />
      <ListingsTable />
    </>
  );
}
