"use client";

import { Store } from "lucide-react";
import ActionDialog from "@/components/dashboard/action-dialog";
import DataTable from "@/components/dashboard/data-table";
import { FilterBar, SearchFilter, SelectFilter } from "@/components/dashboard/list-filters";
import StatusBadge from "@/components/ui/status-badge";
import { useList } from "@/hooks/use-list";
import { api } from "@/lib/api-client";
import { formatDate } from "@/lib/format";
import PersonCell from "./person-cell";
import RejectDialog from "./reject-dialog";

const STATUSES = [
  ["pending", "Pending"],
  ["approved", "Approved"],
  ["rejected", "Rejected or suspended"],
];

// Includes people who signed up as sellers but have not sent an application yet.
export default function SellersTable() {
  const list = useList("/users?role=seller");

  async function setStatus(id, body) {
    const { message } = await api(`/seller-applications/sellers/${id}`, { method: "PATCH", body });
    await list.refresh();
    return message;
  }

  const columns = [
    { label: "Seller", render: (user) => <PersonCell user={user} /> },
    { label: "Business", render: ({ businessName }) => businessName || "Not added yet" },
    {
      label: "Joined",
      render: ({ createdAt }) => formatDate(createdAt),
      className: "whitespace-nowrap",
    },
    { label: "Status", render: ({ sellerStatus }) => <StatusBadge status={sellerStatus} /> },
    {
      label: "Actions",
      render: ({ _id, name, sellerStatus }) => (
        <div className="flex gap-2">
          {sellerStatus !== "approved" && (
            <ActionDialog
              label="Approve"
              title={`Approve ${name} as a seller?`}
              description="They can start listing items straight away."
              onConfirm={() => setStatus(_id, { status: "approved" })}
            />
          )}
          {sellerStatus !== "rejected" && (
            <RejectDialog
              label={sellerStatus === "approved" ? "Suspend" : "Reject"}
              title={
                sellerStatus === "approved" ? `Suspend ${name}?` : `Reject ${name} as a seller?`
              }
              description="They cannot sell, and their listings are hidden until you approve them again."
              onReject={(reason) => setStatus(_id, { status: "rejected", reason })}
            />
          )}
        </div>
      ),
    },
  ];

  return (
    <>
      <FilterBar>
        <SearchFilter list={list} placeholder="Name or email" />
        <SelectFilter list={list} name="sellerStatus" label="All sellers" options={STATUSES} />
      </FilterBar>
      <DataTable
        label="sellers"
        list={list}
        columns={columns}
        empty={{ icon: Store, title: "No sellers yet" }}
      />
    </>
  );
}
