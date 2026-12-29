import "server-only";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";
import { auth } from "./auth";

// Cached per request, so a layout and its page share one lookup.
export const getSession = cache(async () =>
  auth.api.getSession({ headers: await headers() })
);

export async function requireUser() {
  const session = await getSession();
  if (!session) redirect("/login");
  return session.user;
}

// The role is read from the database on every request, so changes apply at once.
export async function requireRole(role) {
  const user = await requireUser();
  if (user.role !== role) redirect("/unauthorized");
  return user;
}
