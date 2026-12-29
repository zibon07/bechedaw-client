"use client";

import { ClipboardList, FileText, Store, Tag, Users, Wallet } from "lucide-react";
import BarList from "@/components/charts/bar-list";
import MonthlyChart from "@/components/charts/monthly-chart";
import Overview from "@/components/dashboard/overview";
import Panel from "@/components/dashboard/panel";
import StatCard from "@/components/dashboard/stat-card";
import { formatPrice } from "@/lib/format";
import { LISTING_STATUS_OPTIONS } from "@/lib/listing-options";
import { ORDER_STATUS_OPTIONS } from "@/lib/order-options";

const BASE = "/dashboard/admin";

export default function AdminOverview() {
  return (
    <Overview path="/analytics/admin">
      {(data) => (
        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-4 xl:grid-cols-3">
            <StatCard icon={Wallet} label="Total revenue" value={formatPrice(data.revenue)} hint={`Paid orders: ${data.paidOrders}`} href={`${BASE}/transactions`} />
            <StatCard icon={ClipboardList} label="Total orders" value={data.totalOrders} href={`${BASE}/orders`} />
            <StatCard
              icon={Users}
              label="Total users"
              value={data.totalUsers}
              hint={`${data.users.user ?? 0} buyers`}
              href={`${BASE}/users`}
            />
            <StatCard
              icon={Store}
              label="Total sellers"
              value={data.users.seller ?? 0}
              hint={`${data.sellers.approved ?? 0} approved, ${data.sellers.pending ?? 0} pending`}
              href={`${BASE}/sellers`}
            />
            <StatCard
              icon={Tag}
              label="Total listings"
              value={data.totalListings}
              hint={`${data.listings.approved ?? 0} active, ${data.listings.pending ?? 0} pending, ${data.listings.sold ?? 0} sold`}
              href={`${BASE}/listings`}
            />
            <StatCard
              icon={FileText}
              label="Seller requests"
              value={data.applications.pending ?? 0}
              hint="Waiting for review"
              href={`${BASE}/sellers`}
            />
          </div>

          <div className="grid gap-6 xl:grid-cols-2">
            <Panel title="Sales per month">
              <MonthlyChart
                label="Sales per month"
                data={data.trend}
                series={[{ key: "revenue", label: "Sales" }]}
                formatValue={formatPrice}
              />
            </Panel>
            <Panel title="Orders and new listings per month">
              <MonthlyChart
                label="Orders and new listings per month"
                data={data.trend}
                series={[
                  { key: "orders", label: "Paid orders" },
                  { key: "listings", label: "New listings" },
                ]}
              />
            </Panel>
            <Panel title="Orders by status">
              <BarList
                items={ORDER_STATUS_OPTIONS.map(([status, label]) => ({
                  label,
                  value: data.orders[status] ?? 0,
                }))}
                emptyText="No orders yet."
              />
            </Panel>
            <Panel title="Listings by status">
              <BarList
                items={LISTING_STATUS_OPTIONS.map(([status, label]) => ({
                  label,
                  value: data.listings[status] ?? 0,
                }))}
                emptyText="No listings yet."
              />
            </Panel>
            <Panel title="Popular categories">
              <BarList
                items={data.popularCategories.map(({ name, listings, sold }) => ({
                  label: name,
                  value: listings,
                  hint: `${sold} sold`,
                }))}
                emptyText="No listings yet."
              />
            </Panel>
            <Panel title="Seller requests decided per month">
              <MonthlyChart
                label="Seller requests decided per month"
                data={data.applicationTrend}
                series={[
                  { key: "approved", label: "Approved" },
                  { key: "rejected", label: "Rejected" },
                ]}
              />
            </Panel>
            <Panel title="Top sellers">
              {data.topSellers.length ? (
                <ul className="divide-y divide-separator">
                  {data.topSellers.map(({ _id, seller, listings, orders, revenue }) => (
                    <li key={_id} className="flex items-center justify-between gap-4 py-3 first:pt-0">
                      <div className="min-w-0">
                        <p className="truncate font-medium">
                          {seller?.businessName || seller?.name || "Removed seller"}
                        </p>
                        <p className="text-sm text-muted">
                          {orders} {orders === 1 ? "order" : "orders"}, {listings}{" "}
                          {listings === 1 ? "listing" : "listings"}
                        </p>
                      </div>
                      <p className="shrink-0 font-semibold">{formatPrice(revenue)}</p>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="py-10 text-center text-muted">No sales yet.</p>
              )}
            </Panel>
          </div>
        </div>
      )}
    </Overview>
  );
}
