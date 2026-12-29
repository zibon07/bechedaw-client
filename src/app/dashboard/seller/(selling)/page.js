import DashboardHeading from "@/components/dashboard/dashboard-heading";
import SellerOverview from "@/components/dashboard/seller-overview";

export const metadata = { title: "Seller overview" };

export default function Page() {
  return (
    <>
      <DashboardHeading title="Seller overview" description="How your shop is doing." />
      <SellerOverview />
    </>
  );
}
