import BuyerOrderDetails from "@/components/orders/buyer-order-details";

export const metadata = { title: "Order details" };

export default async function OrderDetailsPage({ params }) {
  const { id } = await params;
  return (
    <BuyerOrderDetails id={id} backHref="/dashboard/seller/purchases" backLabel="All purchases" />
  );
}
