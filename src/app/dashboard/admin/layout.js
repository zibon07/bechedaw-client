import DashboardShell from "@/components/dashboard/dashboard-shell";
import { requireRole } from "@/lib/session";

export default async function AdminDashboardLayout({ children }) {
  const { name, email, image, role } = await requireRole("admin");
  return <DashboardShell user={{ name, email, image, role }}>{children}</DashboardShell>;
}
