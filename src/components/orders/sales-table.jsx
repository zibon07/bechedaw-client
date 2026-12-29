"use client";

import { Truck } from "lucide-react";
import DataTable from "@/components/dashboard/data-table";
import { FilterBar, SelectFilter } from "@/components/dashboard/list-filters";
import StatusBadge from "@/components/ui/status-badge";
import { useList } from "@/hooks/use-list";
import { formatDate, formatPrice } from "@/lib/format";
import { getOrderNumber, ORDER_STATUS_OPTIONS } from "@/lib/order-options";
import ItemCell from "./item-cell";
import SellerOrderActions from "./seller-order-actions";

// An unpaid or cancelled order never reaches the seller.
const SALE_STATUSES = ORDER_STATUS_OPTIONS.filter(
  ([status]) => !["pending", "cancelled"].includes(status)
);

export default function SalesTable() {
  const list = useList("/orders/sales");

  const columns = [
    {
      label: "Item",
      render: (order) => (
        <ItemCell
          title={order.listing.title}
          image={order.listing.image}
          href={`/dashboard/seller/sales/${order._id}`}
          detail={getOrderNumber(order._id)}
        />
      ),
    },
    {
      label: "Buyer",
      render: ({ shippingAddress }) => (
        <div>
          <p>{shippingAddress.fullName}</p>
          <p className="text-muted">{shippingAddress.phone}</p>
          <p className="text-muted">{shippingAddress.city}</p>
        </div>
      ),
    },
    { label: "Date", render: ({ createdAt }) => formatDate(createdAt), className: "whitespace-nowrap" },
    { label: "Total", render: ({ amount }) => formatPrice(amount), className: "font-semibold" },
    { label: "Payment", render: ({ paymentStatus }) => <StatusBadge status={paymentStatus} /> },
    { label: "Status", render: ({ status }) => <StatusBadge status={status} /> },
    {
      label: "Action",
      render: (order) => <SellerOrderActions order={order} onChange={list.refresh} />,
    },
  ];

  return (
    <>
      <FilterBar>
        <SelectFilter list={list} name="status" label="All statuses" options={SALE_STATUSES} />
      </FilterBar>
      <DataTable
        label="sales"
        list={list}
        columns={columns}
        empty={{
          icon: Truck,
          title: "No sales yet",
          description: "Orders appear here as soon as a buyer has paid.",
        }}
      />
    </>
  );
}
