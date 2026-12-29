"use client";

import OrderDetails from "./order-details";
import SellerOrderActions from "./seller-order-actions";

export default function SellerOrderDetails({ id }) {
  return (
    <OrderDetails
      id={id}
      backHref="/dashboard/seller/sales"
      backLabel="All sales"
      showSeller={false}
      Actions={SellerOrderActions}
    />
  );
}
