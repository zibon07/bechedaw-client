"use client";

import ActionDialog from "@/components/dashboard/action-dialog";
import { api } from "@/lib/api-client";

export default function BanButton({ user, onChange }) {
  const { _id, name, isBanned } = user;

  async function setBan() {
    const { message } = await api(`/users/${_id}/ban`, {
      method: "PATCH",
      body: { isBanned: !isBanned },
    });
    await onChange();
    return message;
  }

  return isBanned ? (
    <ActionDialog
      key="unban"
      label="Unban"
      title={`Unban ${name}?`}
      description="They can log in, buy and sell again."
      buttonProps={{ "aria-label": `Unban ${name}` }}
      onConfirm={setBan}
    />
  ) : (
    <ActionDialog
      key="ban"
      label="Ban"
      title={`Ban ${name}?`}
      description="They lose access at once and their listings are hidden."
      status="danger"
      buttonProps={{ "aria-label": `Ban ${name}` }}
      onConfirm={setBan}
    />
  );
}
