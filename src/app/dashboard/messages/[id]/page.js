import { redirect } from "next/navigation";
import { requireUser } from "@/lib/session";

// Notifications link here, because buyers and sellers use different dashboards.
export default async function MessageRedirectPage({ params }) {
  const [{ role }, { id }] = await Promise.all([requireUser(), params]);
  if (role === "admin") redirect("/unauthorized");
  const dashboard = role === "seller" ? "seller" : "user";
  redirect(`/dashboard/${dashboard}/messages/${encodeURIComponent(id)}`);
}
