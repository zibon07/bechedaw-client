import DashboardHeading from "@/components/dashboard/dashboard-heading";
import WishlistPanel from "@/components/dashboard/wishlist-panel";

export const metadata = { title: "Wishlist" };

export default function WishlistPage() {
  return (
    <>
      <DashboardHeading title="Wishlist" description="Items you saved for later. We will tell you if one gets cheaper." />
      <WishlistPanel />
    </>
  );
}
