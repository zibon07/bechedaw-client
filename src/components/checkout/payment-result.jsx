"use client";

import { Button, Spinner } from "@heroui/react";
import { BadgeCheck, CircleAlert, Clock, RotateCcw } from "lucide-react";
import useSWR, { useSWRConfig } from "swr";
import ReceiptButton from "@/components/orders/receipt-button";
import ButtonLink from "@/components/ui/button-link";
import { api } from "@/lib/api-client";
import { formatPrice } from "@/lib/format";

function Result({ icon: Icon, tone, title, children, actions }) {
  return (
    <div className="mx-auto flex max-w-lg flex-col items-center rounded-3xl border border-border bg-surface px-6 py-12 text-center sm:px-10">
      <span className={`grid size-16 place-items-center rounded-full text-white ${tone}`}>
        <Icon className="size-8" aria-hidden="true" />
      </span>
      <h1 className="mt-6 text-3xl font-bold">{title}</h1>
      <div className="mt-3 text-muted">{children}</div>
      <div className="mt-8 flex flex-wrap justify-center gap-3">{actions}</div>
    </div>
  );
}

// Asks our API to check the payment with Stripe. Opening or refreshing this page
// again is safe, because a payment is only recorded once.
export default function PaymentResult({ sessionId }) {
  const { mutate: refreshEverything } = useSWRConfig();
  const { data: order, error, isValidating, mutate } = useSWR(
    ["checkout-verify", sessionId],
    async () => {
      const { data } = await api("/payments/checkout-verify", {
        method: "POST",
        body: { sessionId },
      });
      return data;
    },
    {
      revalidateOnFocus: false,
      revalidateOnReconnect: false,
      shouldRetryOnError: false,
      // Order lists and the notification bell may still show the old state.
      onSuccess: () => refreshEverything((key) => typeof key === "string"),
    }
  );

  if (!order && !error) {
    return (
      <div role="status" className="flex flex-col items-center py-24 text-center">
        <Spinner size="lg" />
        <p className="mt-5 text-lg font-medium">Confirming your payment...</p>
        <p className="text-muted">Please keep this page open.</p>
      </div>
    );
  }

  const checkAgain = (
    <Button isPending={isValidating} onPress={() => mutate()}>
      Check again
    </Button>
  );
  const ordersLink = (
    <ButtonLink href="/dashboard" variant="outline">
      Go to dashboard
    </ButtonLink>
  );

  if (error) {
    return (
      <Result
        icon={CircleAlert}
        tone="bg-danger"
        title="We could not confirm your payment"
        actions={[<span key="again">{checkAgain}</span>, <span key="orders">{ordersLink}</span>]}
      >
        <p>{error.message}</p>
        <p className="mt-2">If your card was charged, checking again will not charge it twice.</p>
      </Result>
    );
  }

  const orderLink = (
    <ButtonLink href={`/dashboard/orders/${order.orderId}`}>View your order</ButtonLink>
  );
  if (order.paymentStatus === "paid") {
    return (
      <Result
        icon={BadgeCheck}
        tone="bg-success"
        title="Payment successful"
        actions={
          <>
            {orderLink}
            <ReceiptButton orderId={order.orderId} />
          </>
        }
      >
        <p>
          You paid <strong className="text-foreground">{formatPrice(order.amount)}</strong> for{" "}
          <strong className="text-foreground">{order.title}</strong>. The seller has been told to
          ship it.
        </p>
        <p className="mt-3 break-all font-mono text-xs">{order.transactionId}</p>
      </Result>
    );
  }
  if (order.paymentStatus === "refunded") {
    return (
      <Result icon={RotateCcw} tone="bg-accent" title="Your payment was refunded" actions={orderLink}>
        <p>
          {order.title} is no longer available, or its order was refunded. The money goes back to
          your card within a few days.
        </p>
      </Result>
    );
  }
  return (
    <Result
      icon={Clock}
      tone="bg-warning"
      title="Payment not completed"
      actions={
        <>
          <ButtonLink href={`/checkout/${order.listingId}`}>Try again</ButtonLink>
          {checkAgain}
        </>
      }
    >
      <p>Your order for {order.title} is saved, but it has not been paid yet.</p>
    </Result>
  );
}
