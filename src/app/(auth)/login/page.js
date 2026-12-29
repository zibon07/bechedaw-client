import Link from "next/link";
import { redirect } from "next/navigation";
import GoogleButton from "@/components/auth/google-button";
import LoginForm from "@/components/auth/login-form";
import { hasGoogle } from "@/lib/auth";
import { getSafeRedirect } from "@/lib/safe-redirect";
import { getSession } from "@/lib/session";

export const metadata = { title: "Log in" };

export default async function LoginPage({ searchParams }) {
  const { next, error } = await searchParams;
  const redirectTo = getSafeRedirect(next);
  if (await getSession()) redirect(redirectTo);

  return (
    <>
      <h1 className="text-3xl font-bold">Welcome back</h1>
      <p className="mb-8 mt-2 text-muted">
        New here?{" "}
        <Link href="/register" className="font-medium text-accent underline">
          Create an account
        </Link>
      </p>
      <LoginForm
        redirectTo={redirectTo}
        initialError={error ? "Google login did not work. Please try again." : null}
      />
      {hasGoogle && <GoogleButton redirectTo={redirectTo} />}
    </>
  );
}
