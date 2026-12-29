import DashboardHeading from "@/components/dashboard/dashboard-heading";
import PaymentsTable from "@/components/payments/payments-table";

export const metadata = { title: "Payments" };

export default function Page() {
  return (
    <>
      <DashboardHeading title="Payments" description="Every payment you made on Bechedaw.com." />
      <PaymentsTable path="/payments/mine" emptyText="Your card payments will be listed here." />
    </>
  );
}
