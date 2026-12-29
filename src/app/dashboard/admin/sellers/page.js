import ApplicationsTable from "@/components/admin/applications-table";
import SellersTable from "@/components/admin/sellers-table";
import DashboardHeading from "@/components/dashboard/dashboard-heading";

export const metadata = { title: "Sellers" };

export default function SellersPage() {
  return (
    <>
      <DashboardHeading
        title="Sellers"
        description="Decide who can sell, and suspend or ban sellers who break the rules."
      />
      <h2 className="mb-5 text-2xl font-bold">Seller requests</h2>
      <ApplicationsTable />
      <h2 className="mb-5 mt-12 text-2xl font-bold">All sellers</h2>
      <SellersTable />
    </>
  );
}
