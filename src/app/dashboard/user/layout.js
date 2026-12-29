import { requireRole } from "@/lib/session";

export default async function UserDashboardLayout({ children }) {
  await requireRole("user");
  return children;
}
