"use client";

import { Package, Star, Tag, Truck, Wallet } from "lucide-react";
import MonthlyChart from "@/components/charts/monthly-chart";
import RecentOrders from "@/components/orders/recent-orders";
import { formatPrice } from "@/lib/format";
import Overview from "./overview";
import Panel from "./panel";
import StatCard from "./stat-card";

const BASE = "/dashboard/seller";

export default function SellerOverview() {
  return (
    <Overview path="/analytics/seller">
      {({ listings, totalListings, totalOrders, revenue, pendingShipments, rating, trend, recentOrders }) => (
        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-4 xl:grid-cols-5">
            <StatCard icon={Wallet} label="Total revenue" value={formatPrice(revenue)} href={`${BASE}/payments`} />
            <StatCard icon={Package} label="Total orders" value={totalOrders} href={`${BASE}/sales`} />
            <StatCard icon={Truck} label="Waiting to be shipped" value={pendingShipments} href={`${BASE}/sales`} />
            <StatCard
              icon={Tag}
              label="Total listings"
              value={totalListings}
              hint={`${listings.approved ?? 0} active, ${listings.pending ?? 0} pending, ${listings.sold ?? 0} sold`}
              href={`${BASE}/listings`}
            />
            <StatCard
              icon={Star}
              label="Your rating"
              value={rating.count ? `${rating.average} / 5` : "No reviews"}
              hint={rating.count ? `From ${rating.count} ${rating.count === 1 ? "review" : "reviews"}` : undefined}
            />
          </div>
          <div className="grid gap-6 xl:grid-cols-2">
            <Panel title="Revenue per month">
              <MonthlyChart
                label="Revenue per month"
                data={trend}
                series={[{ key: "revenue", label: "Revenue" }]}
                formatValue={formatPrice}
              />
            </Panel>
            <Panel title="Orders per month">
              <MonthlyChart
                label="Orders per month"
                data={trend}
                series={[{ key: "orders", label: "Orders" }]}
              />
            </Panel>
          </div>
          <Panel title="Recent orders" href={`${BASE}/sales`}>
            <RecentOrders
              orders={recentOrders}
              getHref={({ _id }) => `${BASE}/sales/${_id}`}
              emptyText="Paid orders for your items will appear here."
            />
          </Panel>
        </div>
      )}
    </Overview>
  );
}
