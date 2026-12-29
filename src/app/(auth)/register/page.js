import Link from "next/link";
import { redirect } from "next/navigation";
import GoogleButton from "@/components/auth/google-button";
import RegisterForm from "@/components/auth/register-form";
import { hasGoogle } from "@/lib/auth";
import { getSession } from "@/lib/session";

export const metadata = { title: "Create an account" };

export default async function RegisterPage({ searchParams }) {
  const { type } = await searchParams;
  if (await getSession()) redirect("/");

  return (
    <>
      <h1 className="text-3xl font-bold">Create your account</h1>
      <p className="mb-8 mt-2 text-muted">
        Already have one?{" "}
        <Link href="/login" className="font-medium text-accent underline">
          Log in
        </Link>
      </p>
      <RegisterForm initialType={type === "seller" ? "seller" : "buyer"} />
      {hasGoogle && <GoogleButton />}
    </>
  );
}
