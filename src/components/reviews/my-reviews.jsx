"use client";

import { Star } from "lucide-react";
import DataTable from "@/components/dashboard/data-table";
import ItemCell from "@/components/orders/item-cell";
import StarRating from "@/components/ui/star-rating";
import { useList } from "@/hooks/use-list";
import { formatDate } from "@/lib/format";

const COLUMNS = [
  {
    label: "Item",
    render: ({ listing, seller }) => (
      <ItemCell
        title={listing?.title ?? "Removed item"}
        image={listing?.images?.[0]}
        detail={seller?.businessName || seller?.name}
      />
    ),
  },
  { label: "Rating", render: ({ rating }) => <StarRating rating={rating} /> },
  {
    label: "Review",
    render: ({ comment }) => <span className="break-words">{comment}</span>,
    className: "md:min-w-64",
  },
  {
    label: "Date",
    render: ({ createdAt }) => formatDate(createdAt),
    className: "whitespace-nowrap",
  },
];

export default function MyReviews() {
  return (
    <DataTable
      label="reviews"
      list={useList("/reviews/mine")}
      columns={COLUMNS}
      empty={{
        icon: Star,
        title: "No reviews yet",
        description: "After an order is delivered, you can review it from its order page.",
      }}
    />
  );
}
