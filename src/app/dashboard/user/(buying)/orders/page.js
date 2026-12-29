import DashboardHeading from "@/components/dashboard/dashboard-heading";
import PurchasesTable from "@/components/orders/purchases-table";

export const metadata = { title: "My Orders" };

export default function Page() {
  return (
    <>
      <DashboardHeading title="My Orders" description="Follow your purchases from payment to delivery." />
      <PurchasesTable basePath="/dashboard/user/orders" />
    </>
  );
}
