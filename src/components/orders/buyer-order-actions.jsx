"use client";

import { Button, toast } from "@heroui/react";
import { useState } from "react";
import ActionDialog from "@/components/dashboard/action-dialog";
import TextAreaInput from "@/components/forms/text-area-input";
import RatingInput from "@/components/reviews/rating-input";
import ButtonLink from "@/components/ui/button-link";
import { api } from "@/lib/api-client";
import ReceiptButton from "./receipt-button";

export default function BuyerOrderActions({ order, onChange }) {
  const [isChecking, setIsChecking] = useState(false);
  const { _id, status, paymentStatus, refundRequest, review } = order;
  const isUnpaid = status === "pending" && paymentStatus !== "paid";

  async function send(path, options) {
    const { message } = await api(path, options);
    await onChange();
    return message;
  }

  // For a buyer who paid but closed the browser before coming back.
  async function checkPayment() {
    setIsChecking(true);
    try {
      const { data } = await api(`/payments/orders/${_id}/recheck`, { method: "POST" });
      await onChange();
      if (data.paymentStatus === "paid") toast.success("Your payment is confirmed");
      else toast.info("No completed payment was found for this order");
    } catch (error) {
      if (error.status === 404) toast.info("You have not started a payment for this order");
      else toast.danger(error.message);
    } finally {
      setIsChecking(false);
    }
  }

  return (
    <div className="flex flex-wrap gap-3">
      {isUnpaid && (
        <>
          <ButtonLink href={`/checkout/${order.listingId}`} size="sm">
            {paymentStatus === "failed" ? "Try payment again" : "Pay now"}
          </ButtonLink>
          <Button size="sm" variant="outline" isPending={isChecking} onPress={checkPayment}>
            {isChecking ? "Checking..." : "Check payment status"}
          </Button>
          <ActionDialog
            label="Cancel order"
            title="Cancel this order?"
            description="The item becomes available to other buyers again."
            status="danger"
            onConfirm={() => send(`/orders/${_id}/cancel`, { method: "PATCH" })}
          />
        </>
      )}
      {status === "shipped" && (
        <ActionDialog
          label="Mark as delivered"
          title="Did you receive this item?"
          description="Only confirm once the item is in your hands."
          buttonProps={{ variant: "primary" }}
          onConfirm={() => send(`/orders/${_id}/deliver`, { method: "PATCH" })}
        />
      )}
      {status === "delivered" && !review && (
        <ActionDialog
          label="Leave a review"
          title="How was your purchase?"
          confirmLabel="Post review"
          buttonProps={{ variant: "primary" }}
          onConfirm={({ rating, comment }) =>
            send("/reviews", {
              method: "POST",
              body: { orderId: _id, rating: Number(rating), comment: comment.trim() },
            })
          }
        >
          <RatingInput />
          <TextAreaInput
            name="comment"
            label="Your review"
            placeholder="Was the item as described? How was the seller?"
            isRequired
            minLength={10}
            maxLength={500}
          />
        </ActionDialog>
      )}
      {order.paidAt && (
        <ReceiptButton orderId={_id} size="sm" />
      )}
      {paymentStatus === "paid" && !refundRequest && (
        <ActionDialog
          label="Request a refund"
          title="Request a refund?"
          description="An admin will read your reason and decide."
          confirmLabel="Send request"
          status="danger"
          onConfirm={({ reason }) =>
            send(`/orders/${_id}/refund-request`, {
              method: "POST",
              body: { reason: reason.trim() },
            })
          }
        >
          <TextAreaInput
            name="reason"
            label="What went wrong?"
            isRequired
            minLength={10}
            maxLength={500}
          />
        </ActionDialog>
      )}
    </div>
  );
}
