import { redirect } from "next/navigation";
import { requireUser } from "@/lib/session";

const ORDER_PATHS = {
  user: "/dashboard/user/orders",
  seller: "/dashboard/seller/purchases",
  admin: "/dashboard/admin/orders",
};

// Notifications link here, because sellers also buy and use other pages than buyers.
export default async function OrderRedirectPage({ params }) {
  const [{ role }, { id }] = await Promise.all([requireUser(), params]);
  redirect(`${ORDER_PATHS[role] ?? ORDER_PATHS.user}/${encodeURIComponent(id)}`);
}
