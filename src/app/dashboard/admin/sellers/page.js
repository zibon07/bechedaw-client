import ApplicationsTable from "@/components/admin/applications-table";
import SellersTable from "@/components/admin/sellers-table";
import DashboardHeading from "@/components/dashboard/dashboard-heading";

export const metadata = { title: "Seller requests" };

export default function SellersPage() {
  return (
    <>
      <DashboardHeading
        title="Seller requests"
        description="Check who wants to sell before they can list items."
      />
      <ApplicationsTable />
      <h2 className="mb-5 mt-12 text-2xl font-bold">All sellers</h2>
      <SellersTable />
    </>
  );
}
