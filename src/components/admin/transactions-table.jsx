"use client";

import { Receipt } from "lucide-react";
import Link from "next/link";
import DataTable from "@/components/dashboard/data-table";
import { FilterBar, SearchFilter, SelectFilter } from "@/components/dashboard/list-filters";
import StatusBadge from "@/components/ui/status-badge";
import { useList } from "@/hooks/use-list";
import { formatDateTime, formatPrice } from "@/lib/format";
import { getOrderNumber } from "@/lib/order-options";
import PersonCell from "./person-cell";

const STATUSES = [
  ["pending", "Pending"],
  ["paid", "Paid"],
  ["failed", "Failed"],
  ["refunded", "Refunded"],
];

const COLUMNS = [
  {
    label: "Transaction",
    render: ({ title, transactionId, orderId }) => (
      <>
        <Link
          href={`/dashboard/admin/orders/${orderId}`}
          className="font-medium hover:text-accent hover:underline"
        >
          {title}
        </Link>
        <p className="break-all font-mono text-xs text-muted">{transactionId}</p>
      </>
    ),
  },
  {
    label: "Order",
    render: ({ orderId }) => getOrderNumber(orderId),
    className: "font-mono",
  },
  { label: "Buyer", render: ({ buyer }) => <PersonCell user={buyer} /> },
  {
    label: "Seller",
    render: ({ seller }) => seller?.businessName || seller?.name || "Removed account",
  },
  { label: "Date", render: ({ paidAt, createdAt }) => formatDateTime(paidAt ?? createdAt) },
  { label: "Method", render: ({ method }) => method, className: "capitalize" },
  { label: "Amount", render: ({ amount }) => formatPrice(amount), className: "font-semibold" },
  { label: "Status", render: ({ status }) => <StatusBadge status={status} /> },
];

export default function TransactionsTable() {
  const list = useList("/payments/admin");
  return (
    <>
      <FilterBar>
        <SearchFilter list={list} placeholder="Transaction, order ID or buyer" />
        <SelectFilter list={list} name="status" label="All statuses" options={STATUSES} />
      </FilterBar>
      <DataTable
        label="transactions"
        list={list}
        columns={COLUMNS}
        empty={{ icon: Receipt, title: "No transactions yet" }}
      />
    </>
  );
}
