import BuyerOverview from "@/components/dashboard/buyer-overview";
import DashboardHeading from "@/components/dashboard/dashboard-heading";
import { requireUser } from "@/lib/session";

export const metadata = { title: "Dashboard" };

export default async function BuyerDashboardPage() {
  const { name } = await requireUser();
  return (
    <>
      <DashboardHeading
        title={`Hello, ${name}`}
        description="Your orders, saved items and reviews in one place."
      />
      <BuyerOverview />
    </>
  );
}
