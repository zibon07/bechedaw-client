"use client";

import { CreditCard } from "lucide-react";
import DataTable from "@/components/dashboard/data-table";
import StatusBadge from "@/components/ui/status-badge";
import { useList } from "@/hooks/use-list";
import { formatDateTime, formatPrice } from "@/lib/format";

export default function PaymentsTable({ path, showBuyer = false, emptyText }) {
  const columns = [
    {
      label: "Transaction",
      render: ({ title, transactionId }) => (
        <>
          <p className="font-medium">{title}</p>
          <p className="break-all font-mono text-xs text-muted">{transactionId}</p>
        </>
      ),
    },
    ...(showBuyer ? [{ label: "Buyer", render: ({ buyer }) => buyer?.name ?? "Unknown" }] : []),
    {
      label: "Date",
      render: ({ paidAt, createdAt }) => formatDateTime(paidAt ?? createdAt),
      className: "md:whitespace-nowrap",
    },
    { label: "Method", render: ({ method }) => method, className: "capitalize" },
    { label: "Amount", render: ({ amount }) => formatPrice(amount), className: "font-semibold" },
    { label: "Status", render: ({ status }) => <StatusBadge status={status} /> },
  ];

  return (
    <DataTable
      label="payments"
      list={useList(path)}
      columns={columns}
      empty={{ icon: CreditCard, title: "No payments yet", description: emptyText }}
    />
  );
}
