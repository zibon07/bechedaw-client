import { requireRole } from "@/lib/session";

export default async function SellerDashboardLayout({ children }) {
  await requireRole("seller");
  return children;
}
