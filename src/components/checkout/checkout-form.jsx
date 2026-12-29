"use client";

import { Form, Skeleton } from "@heroui/react";
import { Lock } from "lucide-react";
import { useState } from "react";
import FormError from "@/components/forms/form-error";
import SubmitButton from "@/components/forms/submit-button";
import TextAreaInput from "@/components/forms/text-area-input";
import TextInput from "@/components/forms/text-input";
import { useApi } from "@/hooks/use-api";
import { api } from "@/lib/api-client";
import { formatPrice } from "@/lib/format";
import { getPhoneError } from "@/lib/validation";

export default function CheckoutForm({ listingId, price }) {
  // The saved profile only pre-fills the form, so checkout works without it.
  const { data: user, isLoading } = useApi("/users/me", { revalidateOnFocus: false });
  const [error, setError] = useState(null);
  const [isPending, setIsPending] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    const shippingAddress = Object.fromEntries(
      Object.entries(Object.fromEntries(new FormData(event.currentTarget)))
        .map(([name, value]) => [name, value.trim()])
        .filter(([, value]) => value)
    );
    setError(null);
    setIsPending(true);
    try {
      const { data: order } = await api("/orders", {
        method: "POST",
        body: { listingId, shippingAddress },
      });
      const { data } = await api("/payments/checkout", {
        method: "POST",
        body: { orderId: order._id },
      });
      window.location.assign(data.url);
    } catch (requestError) {
      setError(requestError.message);
      setIsPending(false);
    }
  }

  if (isLoading) return <Skeleton className="h-[32rem] rounded-2xl" />;

  return (
    <Form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-2xl border border-border bg-surface p-6 sm:p-8"
    >
      <h2 className="text-xl font-semibold">Delivery address</h2>
      <div className="grid gap-5 sm:grid-cols-2">
        <TextInput
          name="fullName"
          label="Full name"
          autoComplete="name"
          defaultValue={user?.name ?? ""}
          isRequired
          minLength={2}
          maxLength={60}
        />
        <TextInput
          name="phone"
          type="tel"
          label="Phone number"
          autoComplete="tel"
          placeholder="+880 1XXX-XXXXXX"
          defaultValue={user?.phone ?? ""}
          isRequired
          validate={getPhoneError}
        />
      </div>
      <TextInput
        name="address"
        label="Address"
        placeholder="House, road and area"
        autoComplete="street-address"
        defaultValue={user?.address ?? ""}
        isRequired
        minLength={5}
        maxLength={200}
      />
      <TextInput
        name="city"
        label="City"
        placeholder="Dhaka"
        autoComplete="address-level2"
        isRequired
        minLength={2}
        maxLength={60}
      />
      <TextAreaInput name="note" label="Delivery note (optional)" rows={2} maxLength={300} />
      <FormError>{error}</FormError>
      <SubmitButton size="lg" fullWidth isPending={isPending} pendingText="Opening secure payment...">
        <Lock className="size-4" aria-hidden="true" />
        Pay {formatPrice(price)}
      </SubmitButton>
      <p className="text-center text-sm text-muted">
        You will enter your card details on Stripe&apos;s secure page.
      </p>
    </Form>
  );
}
