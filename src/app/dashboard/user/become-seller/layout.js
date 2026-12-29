import { redirect } from "next/navigation";
import { getDashboardPath } from "@/lib/navigation";
import { requireUser } from "@/lib/session";
import BuyingLayout from "../(buying)/layout";

// Someone who already became a seller has nothing to apply for.
export default async function BecomeSellerLayout({ children }) {
  const { role } = await requireUser();
  if (role === "seller") redirect(getDashboardPath(role));
  return <BuyingLayout>{children}</BuyingLayout>;
}
