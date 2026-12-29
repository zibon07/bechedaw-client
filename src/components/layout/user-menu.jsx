"use client";

import { Dropdown, Label } from "@heroui/react";
import { LayoutDashboard, LogOut, Package, Settings, Tag } from "lucide-react";
import { useRouter } from "next/navigation";
import UserAvatar from "@/components/ui/user-avatar";
import { getAccountLinks } from "@/lib/navigation";

const ICONS = {
  Dashboard: LayoutDashboard,
  "My Listings": Tag,
  "My Orders": Package,
  "Profile Settings": Settings,
};

export default function UserMenu({ user, onLogout }) {
  const router = useRouter();

  return (
    <Dropdown>
      <Dropdown.Trigger aria-label="Open account menu" className="rounded-full">
        <UserAvatar user={user} />
      </Dropdown.Trigger>
      <Dropdown.Popover placement="bottom end" className="min-w-56">
        <div className="border-b border-separator px-4 py-3">
          <p className="truncate font-semibold">{user.name}</p>
          <p className="truncate text-sm text-muted">{user.email}</p>
        </div>
        <Dropdown.Menu
          aria-label="Account"
          onAction={(key) => (key === "logout" ? onLogout() : router.push(key))}
        >
          {getAccountLinks(user.role).map(({ href, label }) => {
            const Icon = ICONS[label];
            return (
              <Dropdown.Item key={href} id={href} textValue={label}>
                <Icon className="size-4 shrink-0 text-muted" aria-hidden="true" />
                <Label>{label}</Label>
              </Dropdown.Item>
            );
          })}
          <Dropdown.Item id="logout" textValue="Logout" variant="danger">
            <LogOut className="size-4 shrink-0 text-danger" aria-hidden="true" />
            <Label>Logout</Label>
          </Dropdown.Item>
        </Dropdown.Menu>
      </Dropdown.Popover>
    </Dropdown>
  );
}
