import DashboardHeading from "@/components/dashboard/dashboard-heading";
import PurchasesTable from "@/components/orders/purchases-table";

export const metadata = { title: "Purchases" };

export default function Page() {
  return (
    <>
      <DashboardHeading title="Purchases" description="Items you bought from other sellers." />
      <PurchasesTable basePath="/dashboard/seller/purchases" />
    </>
  );
}
