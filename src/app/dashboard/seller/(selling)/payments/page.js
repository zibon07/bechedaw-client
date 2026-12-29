import DashboardHeading from "@/components/dashboard/dashboard-heading";
import PaymentsTable from "@/components/payments/payments-table";

export const metadata = { title: "Payments" };

export default function Page() {
  return (
    <>
      <DashboardHeading title="Payments" description="Money received for your items." />
      <PaymentsTable path="/payments/sales" showBuyer emptyText="Payments for your items will be listed here." />
    </>
  );
}
