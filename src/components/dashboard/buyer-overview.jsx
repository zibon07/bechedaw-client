"use client";

import { Heart, Package, Star, Wallet } from "lucide-react";
import RecentOrders from "@/components/orders/recent-orders";
import StarRating from "@/components/ui/star-rating";
import { formatDate, formatPrice } from "@/lib/format";
import Overview from "./overview";
import Panel from "./panel";
import StatCard from "./stat-card";

const BASE = "/dashboard/user";

export default function BuyerOverview() {
  return (
    <Overview path="/analytics/user">
      {({ totalOrders, totalSpent, wishlistCount, reviewCount, recentOrders, recentReviews }) => (
        <div className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard icon={Package} label="Total orders" value={totalOrders} href={`${BASE}/orders`} />
            <StatCard icon={Wallet} label="Total spent" value={formatPrice(totalSpent)} href={`${BASE}/payments`} />
            <StatCard icon={Heart} label="Wishlist" value={wishlistCount} href={`${BASE}/wishlist`} />
            <StatCard icon={Star} label="Reviews written" value={reviewCount} href={`${BASE}/reviews`} />
          </div>
          <div className="grid items-start gap-6 xl:grid-cols-[1.6fr_1fr]">
            <Panel title="Recent orders" href={`${BASE}/orders`}>
              <RecentOrders
                orders={recentOrders}
                getHref={({ _id }) => `${BASE}/orders/${_id}`}
                emptyText="Items you buy will appear here."
              />
            </Panel>
            <Panel title="Recent reviews" href={`${BASE}/reviews`}>
              {recentReviews.length ? (
                <ul className="divide-y divide-separator">
                  {recentReviews.map(({ _id, rating, comment, createdAt, listing }) => (
                    <li key={_id} className="py-3 first:pt-0 last:pb-0">
                      <p className="truncate font-medium">{listing?.title}</p>
                      <div className="mt-1 flex items-center gap-2 text-sm text-muted">
                        <StarRating rating={rating} />
                        {formatDate(createdAt)}
                      </div>
                      <p className="mt-1.5 line-clamp-2 break-words text-sm text-muted">{comment}</p>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="py-8 text-center text-muted">
                  You can review an item after it is delivered.
                </p>
              )}
            </Panel>
          </div>
        </div>
      )}
    </Overview>
  );
}
