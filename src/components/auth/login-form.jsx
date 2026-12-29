"use client";

import { Form, toast } from "@heroui/react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import PasswordInput from "@/components/forms/password-input";
import SubmitButton from "@/components/forms/submit-button";
import TextInput from "@/components/forms/text-input";
import { resetApiState } from "@/lib/api-client";
import { authClient } from "@/lib/auth-client";
import { DEMO_PASSWORD } from "@/lib/demo-accounts";
import DemoLogins from "./demo-logins";

// A demo visitor returns to the public page they came from, or starts at the
// dashboard. Dashboard links are skipped, as they may belong to another role.
function getDemoDestination(label, redirectTo) {
  const isPublicPage = redirectTo !== "/" && !redirectTo.startsWith("/dashboard");
  return isPublicPage && label !== "Admin" ? redirectTo : "/dashboard";
}

export default function LoginForm({ redirectTo, initialError }) {
  const router = useRouter();
  const [error, setError] = useState(initialError);
  // The email being logged in, so only the button that was pressed shows progress.
  const [pendingEmail, setPendingEmail] = useState(null);
  const [isDemo, setIsDemo] = useState(false);
  const isPending = pendingEmail !== null;

  async function logIn({ email, password, destination }) {
    setError(null);
    setPendingEmail(email);

    const { error: signInError } = await authClient.signIn.email({ email, password });
    if (signInError) {
      setError(
        signInError.status === 401
          ? "The email or password is incorrect."
          : signInError.message || "Could not log you in. Please try again."
      );
      setPendingEmail(null);
      return;
    }

    await resetApiState();
    toast.success("Welcome back!");
    router.push(destination);
    router.refresh();
  }

  function handleSubmit(event) {
    event.preventDefault();
    const { email, password } = Object.fromEntries(new FormData(event.currentTarget));
    setIsDemo(false);
    logIn({ email: email.trim(), password, destination: redirectTo });
  }

  function handleDemo({ label, email }) {
    setIsDemo(true);
    logIn({
      email,
      password: DEMO_PASSWORD,
      destination: getDemoDestination(label, redirectTo),
    });
  }

  return (
    <>
      <DemoLogins
        pendingEmail={isDemo ? pendingEmail : null}
        isDisabled={isPending}
        onSelect={handleDemo}
      />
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
        <SubmitButton
          fullWidth
          isDisabled={isPending}
          isPending={isPending && !isDemo}
          pendingText="Logging in..."
        >
          Log in
        </SubmitButton>
      </Form>
    </>
  );
}
