"use client";

import OrderDetails from "@/components/orders/order-details";
import AdminOrderActions from "./admin-order-actions";

export default function AdminOrderDetails({ id }) {
  return (
    <OrderDetails
      id={id}
      backHref="/dashboard/admin/orders"
      backLabel="All orders"
      Actions={AdminOrderActions}
    />
  );
}
