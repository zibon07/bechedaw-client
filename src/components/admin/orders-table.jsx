"use client";

import { ClipboardList } from "lucide-react";
import DataTable from "@/components/dashboard/data-table";
import { DateFilter, FilterBar, SearchFilter, SelectFilter } from "@/components/dashboard/list-filters";
import ItemCell from "@/components/orders/item-cell";
import StatusBadge from "@/components/ui/status-badge";
import { useList } from "@/hooks/use-list";
import { formatDate, formatPrice } from "@/lib/format";
import { getOrderNumber, ORDER_STATUS_OPTIONS } from "@/lib/order-options";
import AdminOrderActions from "./admin-order-actions";

const PAYMENT_STATUSES = [
  ["unpaid", "Unpaid"],
  ["paid", "Paid"],
  ["failed", "Failed"],
  ["refunded", "Refunded"],
];

export default function OrdersTable({
  path = "/orders/admin",
  showFilters = true,
  emptyTitle = "No orders yet",
}) {
  const list = useList(path);

  const columns = [
    {
      label: "Order",
      render: (order) => (
        <ItemCell
          title={order.listing.title}
          image={order.listing.image}
          href={`/dashboard/admin/orders/${order._id}`}
          detail={getOrderNumber(order._id)}
        />
      ),
    },
    { label: "Buyer", render: ({ buyer }) => buyer?.name ?? "Removed account" },
    {
      label: "Seller",
      render: ({ seller }) => seller?.businessName || seller?.name || "Removed account",
    },
    {
      label: "Date",
      render: ({ createdAt }) => formatDate(createdAt),
      className: "whitespace-nowrap",
    },
    { label: "Total", render: ({ amount }) => formatPrice(amount), className: "font-semibold" },
    {
      label: "Payment",
      render: ({ paymentStatus, refundRequest }) => (
        <>
          <StatusBadge status={paymentStatus} />
          {refundRequest?.status === "requested" && (
            <p className="mt-1 whitespace-nowrap text-xs font-medium text-danger">Refund requested</p>
          )}
        </>
      ),
    },
    { label: "Status", render: ({ status }) => <StatusBadge status={status} /> },
    {
      label: "Actions",
      render: (order) =>
        order.paymentStatus === "paid" ? (
          <AdminOrderActions order={order} onChange={list.refresh} />
        ) : (
          <span className="text-muted">None</span>
        ),
    },
  ];

  return (
    <>
      {showFilters && (
        <FilterBar>
          <SearchFilter list={list} placeholder="Order #, name or email" />
          <SelectFilter list={list} name="status" label="All statuses" options={ORDER_STATUS_OPTIONS} />
          <SelectFilter list={list} name="paymentStatus" label="All payments" options={PAYMENT_STATUSES} />
          <SelectFilter list={list} name="refund" label="Any refund state" options={[["requested", "Refund requested"]]} />
          <DateFilter list={list} />
        </FilterBar>
      )}
      <DataTable
        label="orders"
        list={list}
        columns={columns}
        empty={{ icon: ClipboardList, title: emptyTitle }}
      />
    </>
  );
}
