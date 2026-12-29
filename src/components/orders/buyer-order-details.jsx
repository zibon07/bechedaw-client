"use client";

import BuyerOrderActions from "./buyer-order-actions";
import OrderDetails from "./order-details";

export default function BuyerOrderDetails(props) {
  return <OrderDetails {...props} Actions={BuyerOrderActions} />;
}
