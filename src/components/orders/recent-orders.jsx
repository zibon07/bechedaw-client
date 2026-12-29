import Link from "next/link";
import StatusBadge from "@/components/ui/status-badge";
import { formatDate, formatPrice } from "@/lib/format";
import ItemThumb from "./item-thumb";

export default function RecentOrders({ orders, getHref, emptyText }) {
  if (!orders.length) {
    return <p className="py-8 text-center text-muted">{emptyText}</p>;
  }

  return (
    <ul className="divide-y divide-separator">
      {orders.map((order) => (
        <li key={order._id} className="flex items-center gap-4 py-3 first:pt-0 last:pb-0">
          <ItemThumb src={order.listing.image} />
          <div className="min-w-0 flex-1">
            <Link
              href={getHref(order)}
              className="block truncate font-medium hover:text-accent hover:underline"
            >
              {order.listing.title}
            </Link>
            <p className="text-sm text-muted">{formatDate(order.createdAt)}</p>
          </div>
          <div className="flex shrink-0 flex-col items-end gap-1">
            <p className="font-semibold">{formatPrice(order.amount)}</p>
            <StatusBadge status={order.status} />
          </div>
        </li>
      ))}
    </ul>
  );
}
