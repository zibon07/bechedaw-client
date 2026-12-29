import { redirect } from "next/navigation";
import { getDashboardPath } from "@/lib/navigation";
import { requireUser } from "@/lib/session";

export default async function DashboardPage() {
  const user = await requireUser();
  redirect(getDashboardPath(user.role));
}
