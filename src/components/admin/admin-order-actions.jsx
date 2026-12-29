"use client";

import ActionDialog from "@/components/dashboard/action-dialog";
import TextAreaInput from "@/components/forms/text-area-input";
import { api } from "@/lib/api-client";
import { formatPrice } from "@/lib/format";
import RejectDialog from "./reject-dialog";

export default function AdminOrderActions({ order, onChange }) {
  if (order.paymentStatus !== "paid") return null;

  async function decide(decision, note) {
    const { message } = await api(`/payments/admin/orders/${order._id}/refund`, {
      method: "PATCH",
      body: { decision, note: note?.trim() || undefined },
    });
    await onChange();
    return message;
  }

  return (
    <div className="flex flex-wrap gap-2 max-md:justify-end">
      <ActionDialog
        label="Refund"
        title={`Refund ${formatPrice(order.amount)}?`}
        description="The money goes back to the buyer's card through Stripe. This cannot be undone."
        status="danger"
        onConfirm={({ note }) => decide("approved", note)}
      >
        {order.refundRequest?.reason && (
          <p className="break-words rounded-lg bg-surface-secondary p-3 text-sm">
            <span className="font-medium">Buyer&apos;s reason: </span>
            {order.refundRequest.reason}
          </p>
        )}
        <TextAreaInput name="note" label="Note to the buyer (optional)" rows={3} maxLength={300} />
      </ActionDialog>
      {order.refundRequest?.status === "requested" && (
        <RejectDialog
          label="Decline refund"
          title="Decline this refund request?"
          description={`Buyer's reason: ${order.refundRequest.reason}`}
          onReject={(note) => decide("rejected", note)}
        />
      )}
    </div>
  );
}
