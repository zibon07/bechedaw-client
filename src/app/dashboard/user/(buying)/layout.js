import DashboardShell from "@/components/dashboard/dashboard-shell";
import { requireRole } from "@/lib/session";

export default async function UserDashboardLayout({ children }) {
  const { name, email, image, role } = await requireRole("user");
  return <DashboardShell user={{ name, email, image, role }}>{children}</DashboardShell>;
}
