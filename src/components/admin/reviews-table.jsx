"use client";

import { Star } from "lucide-react";
import ActionDialog from "@/components/dashboard/action-dialog";
import DataTable from "@/components/dashboard/data-table";
import { FilterBar, SearchFilter, SelectFilter } from "@/components/dashboard/list-filters";
import StarRating from "@/components/ui/star-rating";
import { useList } from "@/hooks/use-list";
import { api } from "@/lib/api-client";
import { formatDate } from "@/lib/format";
import PersonCell from "./person-cell";

const RATINGS = [5, 4, 3, 2, 1].map((rating) => [
  String(rating),
  `${rating} ${rating === 1 ? "star" : "stars"}`,
]);

export default function ReviewsTable() {
  const list = useList("/reviews/admin");

  async function remove(id) {
    const { message } = await api(`/reviews/admin/${id}`, { method: "DELETE" });
    await list.refresh();
    return message;
  }

  const columns = [
    {
      label: "Reviewer",
      render: ({ reviewer, listing }) => (
        <PersonCell user={reviewer} detail={listing?.title ?? "Removed item"} />
      ),
    },
    {
      label: "Seller",
      render: ({ seller }) => seller?.businessName || seller?.name || "Removed account",
    },
    { label: "Rating", render: ({ rating }) => <StarRating rating={rating} /> },
    {
      label: "Review",
      render: ({ comment }) => <span className="break-words">{comment}</span>,
      className: "md:min-w-56",
    },
    {
      label: "Date",
      render: ({ createdAt }) => formatDate(createdAt),
      className: "whitespace-nowrap",
    },
    {
      label: "Actions",
      render: ({ _id }) => (
        <ActionDialog
          label="Remove"
          title="Remove this review?"
          description="It no longer counts towards the seller's rating. The buyer cannot post it again."
          status="danger"
          onConfirm={() => remove(_id)}
        />
      ),
    },
  ];

  return (
    <>
      <FilterBar>
        <SearchFilter list={list} placeholder="Comment, buyer or seller" />
        <SelectFilter list={list} name="rating" label="All ratings" options={RATINGS} />
      </FilterBar>
      <DataTable
        label="reviews"
        list={list}
        columns={columns}
        empty={{ icon: Star, title: "No reviews yet" }}
      />
    </>
  );
}
