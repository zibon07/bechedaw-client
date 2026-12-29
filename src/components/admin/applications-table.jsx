"use client";

import { ExternalLink, Store } from "lucide-react";
import ActionDialog from "@/components/dashboard/action-dialog";
import DataTable from "@/components/dashboard/data-table";
import { FilterBar, SelectFilter } from "@/components/dashboard/list-filters";
import StatusBadge from "@/components/ui/status-badge";
import { useList } from "@/hooks/use-list";
import { api } from "@/lib/api-client";
import { formatDate } from "@/lib/format";
import PersonCell from "./person-cell";
import RejectDialog from "./reject-dialog";

const STATUSES = [
  ["pending", "Pending"],
  ["approved", "Approved"],
  ["rejected", "Rejected"],
];

export default function ApplicationsTable() {
  const list = useList("/seller-applications");

  async function decide(id, body) {
    const { message } = await api(`/seller-applications/${id}`, { method: "PATCH", body });
    await list.refresh();
    return message;
  }

  const columns = [
    { label: "Applicant", render: ({ user }) => <PersonCell user={user} /> },
    {
      label: "Business",
      render: ({ businessName, businessDescription, nidOrDocument }) => (
        <div className="min-w-0 md:max-w-sm">
          <p className="font-medium">{businessName}</p>
          <p className="line-clamp-3 break-words text-muted">{businessDescription}</p>
          <a
            href={nidOrDocument}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-1 inline-flex items-center gap-1 font-medium text-accent hover:underline"
          >
            View document
            <ExternalLink className="size-3.5" aria-hidden="true" />
          </a>
        </div>
      ),
    },
    {
      label: "Sent",
      render: ({ createdAt }) => formatDate(createdAt),
      className: "whitespace-nowrap",
    },
    { label: "Status", render: ({ status }) => <StatusBadge status={status} /> },
    {
      label: "Actions",
      render: ({ _id, businessName, status }) =>
        status === "pending" ? (
          <div className="flex gap-2">
            <ActionDialog
              label="Approve"
              title={`Approve ${businessName}?`}
              description="They can start listing items straight away."
              buttonProps={{ variant: "primary" }}
              onConfirm={() => decide(_id, { status: "approved" })}
            />
            <RejectDialog
              label="Reject"
              title={`Reject ${businessName}?`}
              onReject={(reason) => decide(_id, { status: "rejected", reason })}
            />
          </div>
        ) : (
          <span className="text-muted">Reviewed</span>
        ),
    },
  ];

  return (
    <>
      <FilterBar>
        <SelectFilter list={list} name="status" label="All requests" options={STATUSES} />
      </FilterBar>
      <DataTable
        label="seller requests"
        list={list}
        columns={columns}
        empty={{
          icon: Store,
          title: "No seller requests",
          description: "New applications will appear here.",
        }}
      />
    </>
  );
}
