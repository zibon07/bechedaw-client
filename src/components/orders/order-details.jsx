"use client";

import { Skeleton } from "@heroui/react";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import Panel from "@/components/dashboard/panel";
import ErrorState from "@/components/ui/error-state";
import StarRating from "@/components/ui/star-rating";
import StatusBadge from "@/components/ui/status-badge";
import { useApi } from "@/hooks/use-api";
import { formatDateTime, formatPrice } from "@/lib/format";
import { CONDITION_LABELS } from "@/lib/listing-options";
import { getOrderNumber } from "@/lib/order-options";
import ItemThumb from "./item-thumb";
import OrderTimeline from "./order-timeline";

function Details({ rows }) {
  return (
    <dl className="space-y-3 text-sm">
      {rows
        .filter(([, value]) => value)
        .map(([label, value]) => (
          <div key={label} className="flex justify-between gap-6">
            <dt className="shrink-0 text-muted">{label}</dt>
            <dd className="min-w-0 break-words text-right font-medium">{value}</dd>
          </div>
        ))}
    </dl>
  );
}

function RefundRequest({ request }) {
  return (
    <Panel title="Refund request">
      <StatusBadge status={request.status} />
      {request.reason && <p className="mt-3 break-words">{request.reason}</p>}
      {request.note && (
        <p className="mt-3 break-words rounded-lg bg-surface-secondary p-3 text-sm">
          <span className="font-medium">Note from the admin: </span>
          {request.note}
        </p>
      )}
    </Panel>
  );
}

// One page for the buyer, the seller and the admin; each passes its own actions.
export default function OrderDetails({ id, backHref, backLabel, showSeller = true, Actions }) {
  const { data: order, error, refresh } = useApi(`/orders/${id}`);

  const back = (
    <Link
      href={backHref}
      className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-accent"
    >
      <ArrowLeft className="size-4" aria-hidden="true" />
      {backLabel}
    </Link>
  );

  if (error || !order) {
    return (
      <>
        {back}
        {error ? (
          <ErrorState message={error.message} onRetry={refresh} />
        ) : (
          <div className="space-y-6" role="status" aria-label="Loading order">
            <Skeleton className="h-16 rounded-2xl" />
            <Skeleton className="h-80 rounded-2xl" />
          </div>
        )}
      </>
    );
  }

  const { listing, buyer, seller, shippingAddress, refundRequest, review } = order;
  return (
    <>
      {back}
      <div className="mb-8 flex flex-wrap items-start justify-between gap-5">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-3xl font-bold">Order {getOrderNumber(order._id)}</h1>
            <StatusBadge status={order.status} />
          </div>
          <p className="mt-1.5 text-muted">Placed on {formatDateTime(order.createdAt)}</p>
        </div>
        {Actions && <Actions order={order} onChange={refresh} />}
      </div>

      <div className="grid items-start gap-6 lg:grid-cols-[1.4fr_1fr]">
        <div className="space-y-6">
          <Panel title="Item">
            <div className="flex items-center gap-4">
              <ItemThumb src={listing.image} className="size-20" />
              <div className="min-w-0 flex-1">
                <p className="break-words font-semibold">{listing.title}</p>
                <p className="text-sm text-muted">{CONDITION_LABELS[listing.condition]}</p>
              </div>
              <p className="text-xl font-bold text-accent">{formatPrice(order.amount)}</p>
            </div>
          </Panel>
          <Panel title="Progress">
            <OrderTimeline history={order.history} status={order.status} />
          </Panel>
          {review && !review.isDeleted && (
            <Panel title="Review">
              <StarRating rating={review.rating} />
              <p className="mt-2 break-words">{review.comment}</p>
            </Panel>
          )}
        </div>

        <div className="space-y-6">
          <Panel title="Payment">
            <Details
              rows={[
                ["Total", formatPrice(order.amount)],
                ["Status", <StatusBadge key="status" status={order.paymentStatus} />],
                ["Paid on", order.paidAt && formatDateTime(order.paidAt)],
                ["Transaction", order.payment?.transactionId],
              ]}
            />
          </Panel>
          {refundRequest && <RefundRequest request={refundRequest} />}
          <Panel title="Delivery address">
            <Details
              rows={[
                ["Name", shippingAddress.fullName],
                ["Phone", shippingAddress.phone],
                ["Address", shippingAddress.address],
                ["City", shippingAddress.city],
                ["Note", shippingAddress.note],
                ["Email", buyer?.email],
              ]}
            />
          </Panel>
          {showSeller && seller && (
            <Panel title="Seller">
              <Details
                rows={[
                  ["Name", seller.businessName || seller.name],
                  ["Email", seller.email],
                ]}
              />
            </Panel>
          )}
        </div>
      </div>
    </>
  );
}
