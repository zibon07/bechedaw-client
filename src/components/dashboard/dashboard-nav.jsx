"use client";

import {
  ClipboardList,
  CreditCard,
  Heart,
  LayoutDashboard,
  MessageCircle,
  Package,
  Receipt,
  Shapes,
  ShoppingBag,
  Star,
  Store,
  Tag,
  Truck,
  UserRound,
  Users,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { getDashboardLinks, getDashboardPath } from "@/lib/navigation";

const ICONS = {
  Overview: LayoutDashboard,
  "My Orders": Package,
  Payments: CreditCard,
  Messages: MessageCircle,
  Wishlist: Heart,
  "My Reviews": Star,
  "Become a Seller": Store,
  Profile: UserRound,
  "My Listings": Tag,
  Sales: Truck,
  Purchases: ShoppingBag,
  Users,
  Sellers: Store,
  Listings: Tag,
  Categories: Shapes,
  Orders: ClipboardList,
  Transactions: Receipt,
  Reviews: Star,
};

export default function DashboardNav({ role, onNavigate }) {
  const pathname = usePathname();
  const overviewPath = getDashboardPath(role);

  return (
    <nav aria-label="Dashboard" className="flex flex-col gap-1">
      {getDashboardLinks(role).map(({ href, label }) => {
        const Icon = ICONS[label];
        const active =
          href === overviewPath ? pathname === href : pathname.startsWith(href);
        return (
          <Link
            key={href}
            href={href}
            onClick={onNavigate}
            aria-current={active ? "page" : undefined}
            className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
              active
                ? "bg-brand-amber text-brand-dark"
                : "text-white/80 hover:bg-white/10 hover:text-white"
            }`}
          >
            <Icon className="size-4.5 shrink-0" aria-hidden="true" />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
