import SellerOrderDetails from "@/components/orders/seller-order-details";

export const metadata = { title: "Sale details" };

export default async function SaleDetailsPage({ params }) {
  return <SellerOrderDetails id={(await params).id} />;
}
