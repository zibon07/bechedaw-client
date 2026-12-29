"use client";

import { Skeleton } from "@heroui/react";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import Panel from "@/components/dashboard/panel";
import ErrorState from "@/components/ui/error-state";
import StatusBadge from "@/components/ui/status-badge";
import UserAvatar from "@/components/ui/user-avatar";
import { useApi } from "@/hooks/use-api";
import { formatDate } from "@/lib/format";
import BanButton from "./ban-button";
import ListingsTable from "./listings-table";
import OrdersTable from "./orders-table";

const ROLE_NAMES = { user: "Buyer", seller: "Seller", admin: "Admin" };

function Section({ title, children }) {
  return (
    <section className="mt-10">
      <h2 className="mb-5 text-2xl font-bold">{title}</h2>
      {children}
    </section>
  );
}

// One account with its purchases and, for sellers, its listings and sales.
export default function UserDetails({ id }) {
  const { data: user, error, refresh } = useApi(`/users/${id}`);

  if (error) return <ErrorState message={error.message} onRetry={refresh} />;
  if (!user) {
    return (
      <div role="status" aria-label="Loading user">
        <Skeleton className="h-72 rounded-2xl" />
      </div>
    );
  }

  const isSeller = user.role === "seller";
  const facts = [
    ["Role", ROLE_NAMES[user.role]],
    ["Seller status", isSeller && <StatusBadge status={user.sellerStatus} />],
    ["Joined", formatDate(user.createdAt)],
    ["Phone", user.phone],
    ["Address", user.address],
    ["Business", isSeller && user.businessName],
    ["About the business", isSeller && user.businessDescription],
  ].filter(([, value]) => value);

  return (
    <>
      <Link
        href="/dashboard/admin/users"
        className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-accent"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        All users
      </Link>
      <div className="mb-8 flex flex-wrap items-center justify-between gap-5">
        <div className="flex min-w-0 items-center gap-4">
          <UserAvatar user={{ name: user.name, image: user.profileImage }} size="lg" />
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="break-words text-3xl font-bold">{user.name}</h1>
              {user.isBanned && <StatusBadge status="banned" />}
            </div>
            <p className="break-all text-muted">{user.email}</p>
          </div>
        </div>
        {user.role !== "admin" && <BanButton user={user} onChange={refresh} />}
      </div>

      <Panel title="Details">
        <dl className="grid gap-5 text-sm sm:grid-cols-2 lg:grid-cols-3">
          {facts.map(([label, value]) => (
            <div key={label}>
              <dt className="text-muted">{label}</dt>
              <dd className="mt-1 break-words font-medium">{value}</dd>
            </div>
          ))}
        </dl>
      </Panel>

      {isSeller && (
        <>
          <Section title="Listings">
            <ListingsTable path={`/listings/admin?sellerId=${id}`} showFilters={false} />
          </Section>
          <Section title="Sales">
            <OrdersTable
              path={`/orders/admin?sellerId=${id}`}
              showFilters={false}
              emptyTitle="No sales yet"
            />
          </Section>
        </>
      )}
      {user.role !== "admin" && (
        <Section title="Purchases">
          <OrdersTable
            path={`/orders/admin?buyerId=${id}`}
            showFilters={false}
            emptyTitle="No purchases yet"
          />
        </Section>
      )}
    </>
  );
}
