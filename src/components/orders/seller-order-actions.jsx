"use client";

import ActionDialog from "@/components/dashboard/action-dialog";
import { api } from "@/lib/api-client";

export default function SellerOrderActions({ order, onChange }) {
  async function send(action) {
    const { message } = await api(`/orders/${order._id}/${action}`, { method: "PATCH" });
    await onChange();
    return message;
  }

  if (order.status === "confirmed" && order.refundRequest?.status === "requested") {
    return <span className="text-sm text-muted">Refund under review</span>;
  }
  if (order.status === "confirmed") {
    return (
      <ActionDialog
        label="Mark as shipped"
        title="Has this item been sent?"
        description={`The buyer will be told that "${order.listing.title}" is on its way.`}
        buttonProps={{ variant: "primary" }}
        onConfirm={() => send("ship")}
      />
    );
  }
  if (order.status === "shipped") {
    return (
      <ActionDialog
        label="Mark as delivered"
        title="Has this item arrived?"
        description="Only confirm once the buyer has received the item."
        onConfirm={() => send("deliver")}
      />
    );
  }
  return null;
}
