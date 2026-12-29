"use client";

import { Popover, toast } from "@heroui/react";
import { Bell } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useApi } from "@/hooks/use-api";
import { api } from "@/lib/api-client";
import { formatTimeAgo } from "@/lib/format";

const REFRESH_MS = 60000;

export default function NotificationBell() {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const { data: notifications, meta, error, refresh } = useApi("/notifications?limit=8", {
    refreshInterval: REFRESH_MS,
  });
  const unread = meta?.unread ?? 0;

  async function markAsRead(path) {
    try {
      await api(`/notifications/${path}`, { method: "PATCH" });
      await refresh();
    } catch (requestError) {
      toast.danger(requestError.message);
    }
  }

  function openNotification({ _id, isRead, link }) {
    setIsOpen(false);
    if (!isRead) markAsRead(`${_id}/read`);
    if (link) router.push(link);
  }

  return (
    <Popover isOpen={isOpen} onOpenChange={setIsOpen}>
      <Popover.Trigger
        aria-label={unread ? `Notifications, ${unread} unread` : "Notifications"}
        className="relative grid size-10 cursor-pointer place-items-center rounded-full hover:bg-surface-secondary"
      >
        <Bell className="size-5" aria-hidden="true" />
        {unread > 0 && (
          <span className="absolute right-0.5 top-0.5 grid min-w-4.5 place-items-center rounded-full bg-danger px-1 text-[11px] font-bold leading-4.5 text-white">
            {unread > 9 ? "9+" : unread}
          </span>
        )}
      </Popover.Trigger>
      <Popover.Content placement="bottom end" className="w-[min(22rem,calc(100vw-2rem))]">
        <Popover.Dialog className="p-0">
          <div className="flex items-center justify-between gap-3 border-b border-separator px-4 py-3">
            <Popover.Heading className="font-semibold">Notifications</Popover.Heading>
            {unread > 0 && (
              <button
                type="button"
                onClick={() => markAsRead("read-all")}
                className="cursor-pointer text-sm font-medium text-accent hover:underline"
              >
                Mark all as read
              </button>
            )}
          </div>
          {notifications?.length ? (
            <ul className="max-h-96 divide-y divide-separator overflow-y-auto">
              {notifications.map((notification) => (
                <li key={notification._id}>
                  <button
                    type="button"
                    onClick={() => openNotification(notification)}
                    className="flex w-full cursor-pointer gap-3 px-4 py-3 text-left hover:bg-surface-secondary"
                  >
                    <span
                      className={`mt-1.5 size-2 shrink-0 rounded-full ${
                        notification.isRead ? "bg-transparent" : "bg-brand-amber"
                      }`}
                    />
                    <span className="min-w-0 text-sm">
                      <span className="block font-medium">
                        {notification.title}
                        {!notification.isRead && <span className="sr-only"> (unread)</span>}
                      </span>
                      <span className="block break-words text-muted">
                        {notification.message}
                      </span>
                      <span className="mt-1 block text-xs text-muted">
                        {formatTimeAgo(notification.createdAt)}
                      </span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <p className="px-4 py-10 text-center text-sm text-muted">
              {error ? error.message : notifications ? "You are all caught up." : "Loading..."}
            </p>
          )}
        </Popover.Dialog>
      </Popover.Content>
    </Popover>
  );
}
