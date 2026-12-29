"use client";

import { Form, Skeleton, toast } from "@heroui/react";
import { useState } from "react";
import AvatarPicker from "@/components/forms/avatar-picker";
import FormError from "@/components/forms/form-error";
import SubmitButton from "@/components/forms/submit-button";
import TextAreaInput from "@/components/forms/text-area-input";
import TextInput from "@/components/forms/text-input";
import ErrorState from "@/components/ui/error-state";
import { useApi } from "@/hooks/use-api";
import { api } from "@/lib/api-client";
import { authClient } from "@/lib/auth-client";
import { uploadImage } from "@/lib/upload-image";
import { getNameError, getPhoneError } from "@/lib/validation";

function ProfileFields({ user, onSaved }) {
  const [photo, setPhoto] = useState(null);
  const [error, setError] = useState(null);
  const [isPending, setIsPending] = useState(false);
  const isSeller = user.role === "seller";

  async function handleSubmit(event) {
    event.preventDefault();
    const fields = Object.fromEntries(
      Object.entries(Object.fromEntries(new FormData(event.currentTarget)))
        .map(([name, value]) => [name, value.trim()])
        // Optional business details can stay empty until the seller adds them.
        .filter(([name, value]) => value || !name.startsWith("business"))
    );
    setError(null);
    setIsPending(true);
    try {
      if (photo) fields.profileImage = await uploadImage(photo);
      const { message } = await api("/users/me", { method: "PATCH", body: fields });
      setPhoto(null);
      await onSaved();
      toast.success(message);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setIsPending(false);
    }
  }

  return (
    <Form
      onSubmit={handleSubmit}
      className="max-w-2xl space-y-5 rounded-2xl border border-border bg-surface p-6 sm:p-8"
    >
      <AvatarPicker currentImage={user.profileImage} onSelect={setPhoto} />
      <div className="grid gap-5 sm:grid-cols-2">
        <TextInput
          name="name"
          label="Full name"
          defaultValue={user.name}
          autoComplete="name"
          isRequired
          validate={getNameError}
        />
        <TextInput label="Email" defaultValue={user.email} isDisabled />
        <TextInput
          name="phone"
          type="tel"
          label="Phone number"
          placeholder="+880 1XXX-XXXXXX"
          defaultValue={user.phone ?? ""}
          autoComplete="tel"
          validate={getPhoneError}
        />
        <TextInput
          name="address"
          label="Address"
          defaultValue={user.address ?? ""}
          autoComplete="street-address"
          maxLength={200}
        />
      </div>
      {isSeller && (
        <>
          <TextInput
            name="businessName"
            label="Business name"
            defaultValue={user.businessName ?? ""}
            minLength={2}
            maxLength={80}
            description="Shown to buyers instead of your own name."
          />
          <TextAreaInput
            name="businessDescription"
            label="Business description"
            defaultValue={user.businessDescription ?? ""}
            minLength={10}
            maxLength={1000}
          />
        </>
      )}
      <FormError>{error}</FormError>
      <SubmitButton isPending={isPending} pendingText="Saving...">
        Save changes
      </SubmitButton>
    </Form>
  );
}

export default function ProfileForm() {
  const { data: user, error, refresh } = useApi("/users/me", { revalidateOnFocus: false });
  const { refetch } = authClient.useSession();

  if (error) return <ErrorState message={error.message} onRetry={refresh} />;
  if (!user) return <Skeleton className="h-96 max-w-2xl rounded-2xl" />;
  return (
    <ProfileFields
      user={user}
      onSaved={() => Promise.all([refresh(), refetch()])}
    />
  );
}
