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
import BanButton from "./ban-button";
import PersonCell from "./person-cell";

const ROLES = [
  ["user", "Buyers"],
  ["seller", "Sellers"],
  ["admin", "Admins"],
];
const ROLE_NAMES = { user: "Buyer", seller: "Seller", admin: "Admin" };

export default function UsersTable() {
  const list = useList("/users");

  async function promote(id) {
    const { message } = await api(`/users/${id}/promote`, { method: "PATCH" });
    await list.refresh();
    return message;
  }

  const columns = [
    { label: "User", render: (user) => <PersonCell user={user} href={`/dashboard/admin/users/${user._id}`} /> },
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
      render: (user) =>
        user.role === "admin" ? (
          <span className="text-muted">None</span>
        ) : (
          <div className="flex flex-wrap gap-2 max-md:justify-end">
            {user.role === "user" && !user.isBanned && (
              <ActionDialog
                label="Make seller"
                title={`Make ${user.name} a seller?`}
                description="They can list items straight away, without an application."
                buttonProps={{ "aria-label": `Make ${user.name} a seller` }}
                onConfirm={() => promote(user._id)}
              />
            )}
            <BanButton user={user} onChange={list.refresh} />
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
