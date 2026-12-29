"use client";

import { Button, Form } from "@heroui/react";
import { MessageCircle } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import FormError from "@/components/forms/form-error";
import SubmitButton from "@/components/forms/submit-button";
import TextAreaInput from "@/components/forms/text-area-input";
import ButtonLink from "@/components/ui/button-link";
import { api } from "@/lib/api-client";
import { authClient } from "@/lib/auth-client";
import { MAX_MESSAGE_LENGTH } from "./message-form";

export default function MessageSeller({ listingId, sellerId }) {
  const router = useRouter();
  const { data: session, isPending: isLoading } = authClient.useSession();
  const [isOpen, setIsOpen] = useState(false);
  const [error, setError] = useState(null);
  const [isPending, setIsPending] = useState(false);
  const user = session?.user;

  if (isLoading || user?.id === sellerId || user?.role === "admin") return null;

  const label = (
    <>
      <MessageCircle className="size-4" aria-hidden="true" />
      Message seller
    </>
  );
  if (!user) {
    return (
      <ButtonLink
        href={`/login?next=${encodeURIComponent(`/listings/${listingId}`)}`}
        variant="outline"
        fullWidth
      >
        {label}
      </ButtonLink>
    );
  }
  if (!isOpen) {
    return (
      <Button variant="outline" fullWidth onPress={() => setIsOpen(true)}>
        {label}
      </Button>
    );
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const text = new FormData(event.currentTarget).get("text");
    setError(null);
    setIsPending(true);
    try {
      const { data } = await api("/conversations", {
        method: "POST",
        body: { listingId, text },
      });
      router.push(`/dashboard/messages/${data._id}`);
    } catch (requestError) {
      setError(requestError.message);
      setIsPending(false);
    }
  }

  return (
    <Form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-2xl border border-border bg-surface p-5"
    >
      <TextAreaInput
        name="text"
        label="Message to the seller"
        placeholder="Is this still available?"
        rows={3}
        maxLength={MAX_MESSAGE_LENGTH}
        autoFocus
        isRequired
      />
      <FormError>{error}</FormError>
      <div className="flex gap-3">
        <SubmitButton isPending={isPending} pendingText="Sending...">
          Send message
        </SubmitButton>
        <Button variant="ghost" isDisabled={isPending} onPress={() => setIsOpen(false)}>
          Cancel
        </Button>
      </div>
    </Form>
  );
}
