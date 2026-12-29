import TransactionsTable from "@/components/admin/transactions-table";
import DashboardHeading from "@/components/dashboard/dashboard-heading";

export const metadata = { title: "Transactions" };

export default function Page() {
  return (
    <>
      <DashboardHeading title="Transactions" description="Card payments made through Stripe." />
      <TransactionsTable />
    </>
  );
}
