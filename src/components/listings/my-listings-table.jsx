"use client";

import { Tag } from "lucide-react";
import ActionDialog from "@/components/dashboard/action-dialog";
import DataTable from "@/components/dashboard/data-table";
import { FilterBar, SelectFilter } from "@/components/dashboard/list-filters";
import ItemCell from "@/components/orders/item-cell";
import ButtonLink from "@/components/ui/button-link";
import StatusBadge from "@/components/ui/status-badge";
import { useList } from "@/hooks/use-list";
import { api } from "@/lib/api-client";
import { formatDate, formatPrice } from "@/lib/format";
import { LISTING_STATUS_OPTIONS } from "@/lib/listing-options";

const BASE = "/dashboard/seller/listings";

export default function MyListingsTable() {
  const list = useList("/listings/mine");

  async function remove(id) {
    const { message } = await api(`/listings/mine/${id}`, { method: "DELETE" });
    await list.refresh();
    return message;
  }

  const columns = [
    {
      label: "Item",
      render: (listing) => (
        <ItemCell
          title={listing.title}
          image={listing.images?.[0]}
          href={listing.status === "approved" ? `/listings/${listing._id}` : undefined}
          detail={listing.category?.name}
        />
      ),
    },
    { label: "Price", render: ({ price }) => formatPrice(price), className: "font-semibold" },
    { label: "Views", render: ({ views }) => views ?? 0 },
    {
      label: "Added",
      render: ({ createdAt }) => formatDate(createdAt),
      className: "whitespace-nowrap",
    },
    {
      label: "Status",
      render: ({ status, rejectionReason }) => (
        <div>
          <StatusBadge status={status} />
          {status === "rejected" && rejectionReason && (
            <p className="mt-1 max-w-52 break-words text-xs text-muted">{rejectionReason}</p>
          )}
        </div>
      ),
    },
    {
      label: "Actions",
      render: ({ _id, title, status }) => (
        <div className="flex gap-2">
          {status !== "sold" && (
            <ButtonLink
              href={`${BASE}/${_id}/edit`}
              size="sm"
              variant="outline"
              aria-label={`Edit ${title}`}
            >
              Edit
            </ButtonLink>
          )}
          <ActionDialog
            label="Delete"
            title="Delete this listing?"
            description={`"${title}" is removed from your listings and from the marketplace.`}
            status="danger"
            buttonProps={{ "aria-label": `Delete ${title}` }}
            onConfirm={() => remove(_id)}
          />
        </div>
      ),
    },
  ];

  return (
    <>
      <FilterBar>
        <SelectFilter list={list} name="status" label="All statuses" options={LISTING_STATUS_OPTIONS} />
      </FilterBar>
      <DataTable
        label="listings"
        list={list}
        columns={columns}
        empty={{
          icon: Tag,
          title: "No listings yet",
          description: "Add photos, a price and an honest description to get started.",
          action: <ButtonLink href={`${BASE}/create`}>Create a listing</ButtonLink>,
        }}
      />
    </>
  );
}
