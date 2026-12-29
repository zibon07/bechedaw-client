"use client";

import { Package } from "lucide-react";
import DataTable from "@/components/dashboard/data-table";
import { FilterBar, SelectFilter } from "@/components/dashboard/list-filters";
import ButtonLink from "@/components/ui/button-link";
import StatusBadge from "@/components/ui/status-badge";
import { useList } from "@/hooks/use-list";
import { formatDate, formatPrice } from "@/lib/format";
import { getOrderNumber, ORDER_STATUS_OPTIONS } from "@/lib/order-options";
import ItemCell from "./item-cell";

// Orders the signed-in user placed. Used by buyers and by sellers who buy.
export default function PurchasesTable({ basePath }) {
  const list = useList("/orders/mine");
  const getHref = ({ _id }) => `${basePath}/${_id}`;

  const columns = [
    {
      label: "Item",
      render: (order) => (
        <ItemCell
          title={order.listing.title}
          image={order.listing.image}
          href={getHref(order)}
          detail={getOrderNumber(order._id)}
        />
      ),
    },
    {
      label: "Seller",
      render: ({ seller }) => seller?.businessName || seller?.name || "Unknown",
    },
    { label: "Date", render: ({ createdAt }) => formatDate(createdAt), className: "whitespace-nowrap" },
    { label: "Total", render: ({ amount }) => formatPrice(amount), className: "font-semibold" },
    { label: "Payment", render: ({ paymentStatus }) => <StatusBadge status={paymentStatus} /> },
    { label: "Status", render: ({ status }) => <StatusBadge status={status} /> },
    {
      label: "Details",
      render: (order) => (
        <ButtonLink
          href={getHref(order)}
          size="sm"
          variant="outline"
          aria-label={`View order for ${order.listing.title}`}
        >
          View
        </ButtonLink>
      ),
    },
  ];

  return (
    <>
      <FilterBar>
        <SelectFilter list={list} name="status" label="All statuses" options={ORDER_STATUS_OPTIONS} />
      </FilterBar>
      <DataTable
        label="orders"
        list={list}
        columns={columns}
        empty={{
          icon: Package,
          title: "No orders yet",
          description: "When you buy something, you can follow it here.",
          action: <ButtonLink href="/listings">Browse listings</ButtonLink>,
        }}
      />
    </>
  );
}
