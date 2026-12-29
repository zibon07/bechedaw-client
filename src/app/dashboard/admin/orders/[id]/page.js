import AdminOrderDetails from "@/components/admin/admin-order-details";

export const metadata = { title: "Order details" };

export default async function AdminOrderPage({ params }) {
  return <AdminOrderDetails id={(await params).id} />;
}
