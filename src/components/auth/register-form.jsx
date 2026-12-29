"use client";

import { Form, toast } from "@heroui/react";
import { ShoppingBag, Store } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import AvatarPicker from "@/components/forms/avatar-picker";
import PasswordInput from "@/components/forms/password-input";
import SubmitButton from "@/components/forms/submit-button";
import TextInput from "@/components/forms/text-input";
import { resetApiState } from "@/lib/api-client";
import { authClient } from "@/lib/auth-client";
import { uploadImage } from "@/lib/upload-image";
import { getNameError, getPasswordError } from "@/lib/validation";

const ACCOUNT_TYPES = [
  {
    value: "buyer",
    icon: ShoppingBag,
    title: "I want to Buy",
    text: "Start shopping right away",
  },
  {
    value: "seller",
    icon: Store,
    title: "I want to Sell",
    text: "Needs admin approval first",
  },
];

export default function RegisterForm({ initialType }) {
  const router = useRouter();
  const [accountType, setAccountType] = useState(initialType);
  const [photo, setPhoto] = useState(null);
  const [error, setError] = useState(null);
  const [isPending, setIsPending] = useState(false);

  // The account exists by now, so a failed photo must not look like a failed sign-up.
  async function savePhoto() {
    try {
      const { error: updateError } = await authClient.updateUser({
        image: await uploadImage(photo),
      });
      if (updateError) throw new Error(updateError.message);
    } catch {
      toast.warning("Your photo was not saved", {
        description: "You can add it later from your profile.",
      });
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const { name, email, password } = Object.fromEntries(new FormData(event.currentTarget));
    setError(null);
    setIsPending(true);

    const { error: signUpError } = await authClient.signUp.email({
      name: name.trim(),
      email: email.trim(),
      password,
      accountType,
    });
    if (signUpError) {
      setError(signUpError.message || "Could not create your account. Please try again.");
      setIsPending(false);
      return;
    }

    await resetApiState();
    if (photo) await savePhoto();
    toast.success("Welcome to Bechedaw.com!", {
      description:
        accountType === "seller"
          ? "Your seller account is waiting for admin approval."
          : "Your account is ready.",
    });
    router.push("/");
    router.refresh();
  }

  return (
    <Form onSubmit={handleSubmit} className="space-y-5">
      <fieldset>
        <legend className="mb-2 text-sm font-medium">What would you like to do?</legend>
        <div className="grid grid-cols-2 gap-3">
          {ACCOUNT_TYPES.map(({ value, icon: Icon, title, text }) => (
            <label
              key={value}
              className="cursor-pointer rounded-xl border border-border p-4 transition-colors focus-within:ring-2 focus-within:ring-accent/40 hover:border-accent has-checked:border-accent has-checked:bg-accent/5"
            >
              <input
                type="radio"
                name="accountType"
                value={value}
                checked={accountType === value}
                onChange={() => setAccountType(value)}
                className="sr-only"
              />
              <Icon className="size-5 text-accent" aria-hidden="true" />
              <span className="mt-2 block text-sm font-semibold">{title}</span>
              <span className="block text-xs text-muted">{text}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <AvatarPicker onSelect={setPhoto} />

      <TextInput
        name="name"
        label="Full name"
        placeholder="Your name"
        autoComplete="name"
        isRequired
        validate={getNameError}
      />
      <TextInput
        name="email"
        type="email"
        label="Email"
        placeholder="you@example.com"
        autoComplete="email"
        isRequired
      />
      <PasswordInput
        name="password"
        label="Password"
        autoComplete="new-password"
        description="At least 6 characters, with an uppercase and a lowercase letter."
        validate={getPasswordError}
      />

      {error && (
        <p role="alert" className="rounded-lg bg-danger/10 px-4 py-3 text-sm text-danger">
          {error}
        </p>
      )}
      <SubmitButton fullWidth isPending={isPending} pendingText="Creating account...">
        Create account
      </SubmitButton>
    </Form>
  );
}
