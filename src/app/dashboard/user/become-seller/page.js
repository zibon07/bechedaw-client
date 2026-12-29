import DashboardHeading from "@/components/dashboard/dashboard-heading";
import SellerApplication from "@/components/seller/seller-application";

export const metadata = { title: "Become a seller" };

export default function BecomeSellerFormPage() {
  return (
    <>
      <DashboardHeading
        title="Become a seller"
        description="Tell us about your business. An admin reviews every request."
      />
      <SellerApplication />
    </>
  );
}
