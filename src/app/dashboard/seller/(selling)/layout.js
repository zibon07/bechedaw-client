import DashboardHeading from "@/components/dashboard/dashboard-heading";
import SellerApplication from "@/components/seller/seller-application";
import { requireRole } from "@/lib/session";

// Selling pages open only after approval. Purchases and the profile stay available.
export default async function SellingLayout({ children }) {
  const { sellerStatus } = await requireRole("seller");
  if (sellerStatus === "approved") return children;

  return (
    <>
      <DashboardHeading
        title="Seller approval"
        description="An admin checks your business before you can list items. You can buy as usual in the meantime."
      />
      <SellerApplication sellerStatus={sellerStatus} />
    </>
  );
}
