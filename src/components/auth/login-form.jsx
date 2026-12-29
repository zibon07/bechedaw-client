"use client";

import { Form, toast } from "@heroui/react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import PasswordInput from "@/components/forms/password-input";
import SubmitButton from "@/components/forms/submit-button";
import TextInput from "@/components/forms/text-input";
import { resetApiState } from "@/lib/api-client";
import { authClient } from "@/lib/auth-client";

export default function LoginForm({ redirectTo, initialError }) {
  const router = useRouter();
  const [error, setError] = useState(initialError);
  const [isPending, setIsPending] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    const { email, password } = Object.fromEntries(new FormData(event.currentTarget));
    setError(null);
    setIsPending(true);

    const { error: signInError } = await authClient.signIn.email({
      email: email.trim(),
      password,
    });
    if (signInError) {
      setError(
        signInError.status === 401
          ? "The email or password is incorrect."
          : signInError.message || "Could not log you in. Please try again."
      );
      setIsPending(false);
      return;
    }

    await resetApiState();
    toast.success("Welcome back!");
    router.push(redirectTo);
    router.refresh();
  }

  return (
    <Form onSubmit={handleSubmit} className="space-y-5">
      <TextInput
        name="email"
        type="email"
        label="Email"
        placeholder="you@example.com"
        autoComplete="email"
        isRequired
      />
      <PasswordInput name="password" label="Password" autoComplete="current-password" />

      {error && (
        <p role="alert" className="rounded-lg bg-danger/10 px-4 py-3 text-sm text-danger">
          {error}
        </p>
      )}
      <SubmitButton fullWidth isPending={isPending} pendingText="Logging in...">
        Log in
      </SubmitButton>
    </Form>
  );
}
