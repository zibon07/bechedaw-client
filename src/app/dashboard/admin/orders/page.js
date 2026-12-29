import OrdersTable from "@/components/admin/orders-table";
import DashboardHeading from "@/components/dashboard/dashboard-heading";

export const metadata = { title: "Orders" };

export default function Page() {
  return (
    <>
      <DashboardHeading title="Orders" description="Every order, with refund requests." />
      <OrdersTable />
    </>
  );
}
