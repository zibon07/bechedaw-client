"use client";

import { Button, toast } from "@heroui/react";
import { Star, Tag } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import ActionDialog from "@/components/dashboard/action-dialog";
import DataTable from "@/components/dashboard/data-table";
import { FilterBar, SearchFilter, SelectFilter } from "@/components/dashboard/list-filters";
import ItemCell from "@/components/orders/item-cell";
import StatusBadge from "@/components/ui/status-badge";
import { useApi } from "@/hooks/use-api";
import { useList } from "@/hooks/use-list";
import { api } from "@/lib/api-client";
import { formatDate, formatPrice } from "@/lib/format";
import { CONDITION_LABELS, LISTING_STATUS_OPTIONS, SORT_LABELS } from "@/lib/listing-options";
import RejectDialog from "./reject-dialog";

const { newest: NEWEST_LABEL, ...OTHER_SORTS } = SORT_LABELS;

function FeatureButton({ listing, onChange }) {
  const [isPending, setIsPending] = useState(false);
  const { _id, title, isFeatured } = listing;

  async function toggle() {
    setIsPending(true);
    try {
      toast.success(await onChange(_id, "featured", { isFeatured: !isFeatured }));
    } catch (error) {
      toast.danger(error.message);
    } finally {
      setIsPending(false);
    }
  }

  return (
    <Button
      size="sm"
      variant="outline"
      isPending={isPending}
      aria-pressed={Boolean(isFeatured)}
      aria-label={`Feature ${title} on the homepage`}
      onPress={toggle}
    >
      <Star
        className={`size-4 ${isFeatured ? "fill-brand-amber text-brand-amber" : ""}`}
        aria-hidden="true"
      />
      {isFeatured ? "Featured" : "Feature"}
    </Button>
  );
}

// What an admin needs to read before deciding.
function ListingFacts({ listing }) {
  return (
    <div className="space-y-3 text-sm">
      <p className="text-muted">
        {formatPrice(listing.price)}, {CONDITION_LABELS[listing.condition].toLowerCase()},{" "}
        {listing.location}
      </p>
      <p className="max-h-48 overflow-y-auto whitespace-pre-line break-words">
        {listing.description}
      </p>
      <ul className="flex flex-wrap gap-3">
        {listing.images.map((src, index) => (
          <li key={src}>
            <Link href={src} target="_blank" className="font-medium text-accent underline">
              Photo {index + 1}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function ListingsTable({ path = "/listings/admin", showFilters = true }) {
  const list = useList(path);
  const { data: categories = [] } = useApi("/categories/all");

  async function update(id, action, body) {
    const { message } = await api(`/listings/admin/${id}/${action}`, { method: "PATCH", body });
    await list.refresh();
    return message;
  }

  async function remove(id) {
    const { message } = await api(`/listings/admin/${id}`, { method: "DELETE" });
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
          href={
            listing.status === "approved" && !listing.isHidden
              ? `/listings/${listing._id}`
              : undefined
          }
          detail={listing.category?.name}
        />
      ),
    },
    {
      label: "Seller",
      render: ({ seller }) => seller?.businessName || seller?.name || "Removed account",
    },
    { label: "Price", render: ({ price }) => formatPrice(price), className: "font-semibold" },
    {
      label: "Added",
      render: ({ createdAt }) => formatDate(createdAt),
      className: "whitespace-nowrap",
    },
    {
      label: "Status",
      render: ({ status, isHidden }) => (
        <>
          <StatusBadge status={status} />
          {isHidden && <p className="mt-1 text-xs text-muted">Hidden, seller inactive</p>}
        </>
      ),
    },
    {
      label: "Actions",
      render: (listing) => (
        <div className="flex flex-wrap gap-2 max-md:justify-end">
          {["pending", "rejected"].includes(listing.status) && (
            <ActionDialog
              label="Approve"
              title={`Approve "${listing.title}"?`}
              buttonProps={{ variant: "primary" }}
              onConfirm={() => update(listing._id, "status", { status: "approved" })}
            >
              <ListingFacts listing={listing} />
            </ActionDialog>
          )}
          {listing.status === "approved" && <FeatureButton listing={listing} onChange={update} />}
          {["pending", "approved"].includes(listing.status) && (
            <RejectDialog
              label="Reject"
              title={`Reject "${listing.title}"?`}
              description="Buyers will no longer see it. The seller can edit it and send it again."
              onReject={(reason) => update(listing._id, "status", { status: "rejected", reason })}
            />
          )}
          <ActionDialog
            label="Remove"
            title={`Remove "${listing.title}"?`}
            description="It disappears for the seller and for buyers. Past orders keep their details."
            status="danger"
            onConfirm={() => remove(listing._id)}
          />
        </div>
      ),
    },
  ];

  return (
    <>
      {showFilters && (
        <FilterBar>
          <SearchFilter list={list} placeholder="Title or description" />
          <SelectFilter list={list} name="status" label="All statuses" options={LISTING_STATUS_OPTIONS} />
          <SelectFilter
            list={list}
            name="category"
            label="All categories"
            options={categories.map(({ _id, name }) => [_id, name])}
          />
          <SelectFilter
            list={list}
            name="sort"
            label={NEWEST_LABEL}
            options={Object.entries(OTHER_SORTS)}
          />
        </FilterBar>
      )}
      <DataTable
        label="listings"
        list={list}
        columns={columns}
        empty={{ icon: Tag, title: "No listings yet" }}
      />
    </>
  );
}
