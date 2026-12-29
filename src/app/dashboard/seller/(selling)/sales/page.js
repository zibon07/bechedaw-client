import DashboardHeading from "@/components/dashboard/dashboard-heading";
import SalesTable from "@/components/orders/sales-table";

export const metadata = { title: "Sales" };

export default function Page() {
  return (
    <>
      <DashboardHeading title="Sales" description="Ship paid orders and keep buyers up to date." />
      <SalesTable />
    </>
  );
}
