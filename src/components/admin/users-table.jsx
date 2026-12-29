"use client";

import { Chip } from "@heroui/react";
import { Users } from "lucide-react";
import ActionDialog from "@/components/dashboard/action-dialog";
import DataTable from "@/components/dashboard/data-table";
import { FilterBar, SearchFilter, SelectFilter } from "@/components/dashboard/list-filters";
import StatusBadge from "@/components/ui/status-badge";
import { useList } from "@/hooks/use-list";
import { api } from "@/lib/api-client";
import { formatDate } from "@/lib/format";
import PersonCell from "./person-cell";

const ROLES = [
  ["user", "Buyers"],
  ["seller", "Sellers"],
  ["admin", "Admins"],
];
const ROLE_NAMES = { user: "Buyer", seller: "Seller", admin: "Admin" };

export default function UsersTable() {
  const list = useList("/users");

  async function send(path, body) {
    const { message } = await api(path, { method: "PATCH", body });
    await list.refresh();
    return message;
  }

  const columns = [
    { label: "User", render: (user) => <PersonCell user={user} /> },
    { label: "Role", render: ({ role }) => ROLE_NAMES[role] },
    {
      label: "Status",
      render: ({ isBanned, role, sellerStatus }) =>
        isBanned ? (
          <StatusBadge status="banned" />
        ) : role === "seller" && sellerStatus !== "approved" ? (
          <StatusBadge status={sellerStatus} />
        ) : (
          <Chip color="success" variant="soft" size="sm">
            Active
          </Chip>
        ),
    },
    {
      label: "Joined",
      render: ({ createdAt }) => formatDate(createdAt),
      className: "whitespace-nowrap",
    },
    {
      label: "Actions",
      render: ({ _id, name, role, isBanned }) =>
        role === "admin" ? (
          <span className="text-muted">None</span>
        ) : (
          <div className="flex flex-wrap gap-2 max-md:justify-end">
            {role === "user" && !isBanned && (
              <ActionDialog
                label="Make seller"
                title={`Make ${name} a seller?`}
                description="They can list items straight away, without an application."
                buttonProps={{ "aria-label": `Make ${name} a seller` }}
                onConfirm={() => send(`/users/${_id}/promote`)}
              />
            )}
            {isBanned ? (
              <ActionDialog
                label="Unban"
                title={`Unban ${name}?`}
                description="They can log in, buy and sell again."
                buttonProps={{ "aria-label": `Unban ${name}` }}
                onConfirm={() => send(`/users/${_id}/ban`, { isBanned: false })}
              />
            ) : (
              <ActionDialog
                label="Ban"
                title={`Ban ${name}?`}
                description="They lose access at once and their listings are hidden."
                status="danger"
                buttonProps={{ "aria-label": `Ban ${name}` }}
                onConfirm={() => send(`/users/${_id}/ban`, { isBanned: true })}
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
        <SelectFilter list={list} name="role" label="All roles" options={ROLES} />
      </FilterBar>
      <DataTable
        label="users"
        list={list}
        columns={columns}
        empty={{ icon: Users, title: "No users yet" }}
      />
    </>
  );
}
