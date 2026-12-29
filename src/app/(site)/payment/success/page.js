import { redirect } from "next/navigation";
import PaymentResult from "@/components/checkout/payment-result";
import Container from "@/components/ui/container";
import { requireUser } from "@/lib/session";

export const metadata = { title: "Payment" };

export default async function PaymentSuccessPage({ searchParams }) {
  const [{ session_id: sessionId }] = await Promise.all([searchParams, requireUser()]);
  if (typeof sessionId !== "string") redirect("/dashboard");

  return (
    <Container className="py-16">
      <PaymentResult sessionId={sessionId} />
    </Container>
  );
}
