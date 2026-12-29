import { requireRole } from "@/lib/session";

export default async function AdminDashboardLayout({ children }) {
  await requireRole("admin");
  return children;
}
