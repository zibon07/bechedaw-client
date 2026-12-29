import ButtonLink from "@/components/ui/button-link";
import StatusPage from "@/components/ui/status-page";
import { requireUser } from "@/lib/session";

export const metadata = { title: "Payment cancelled" };

export default async function PaymentCancelPage({ searchParams }) {
  const [{ order_id: orderId }] = await Promise.all([searchParams, requireUser()]);
  const isOrderId = /^[0-9a-f]{24}$/i.test(orderId ?? "");

  return (
    <StatusPage
      code="Not paid"
      title="You left before paying"
      description="Your card was not charged. The order is saved, so you can pay for it later or cancel it."
    >
      <ButtonLink href={isOrderId ? `/dashboard/orders/${orderId}` : "/dashboard"}>
        Open your order
      </ButtonLink>
      <ButtonLink href="/listings" variant="outline">
        Browse listings
      </ButtonLink>
    </StatusPage>
  );
}
