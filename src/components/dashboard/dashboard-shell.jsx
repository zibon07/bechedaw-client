"use client";

import { Drawer } from "@heroui/react";
import { Menu, Store } from "lucide-react";
import { usePathname } from "next/navigation";
import { useState } from "react";
import AssistantWidget from "@/components/assistant/assistant-widget";
import UserMenu from "@/components/layout/user-menu";
import ButtonLink from "@/components/ui/button-link";
import Logo from "@/components/ui/logo";
import { useLogout } from "@/hooks/use-logout";
import { authClient } from "@/lib/auth-client";
import DashboardNav from "./dashboard-nav";
import NotificationBell from "./notification-bell";

const ROLE_LABELS = { user: "Buyer", seller: "Seller", admin: "Admin" };

export default function DashboardShell({ user: initialUser, children }) {
  const logout = useLogout();
  // The assistant button would cover the send button of a chat.
  const isChat = usePathname().includes("/messages");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  // The session hook picks up profile changes without a reload.
  const { data: session } = authClient.useSession();
  const user = { ...initialUser, ...session?.user };

  return (
    <div className="flex min-h-dvh flex-1">
      <aside className="sticky top-0 hidden h-dvh w-64 shrink-0 flex-col gap-8 overflow-y-auto bg-brand-dark p-5 lg:flex">
        <Logo inverted />
        <DashboardNav role={initialUser.role} />
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center gap-2 border-b border-border bg-background/95 px-4 backdrop-blur sm:px-6 lg:px-8">
          <button
            type="button"
            aria-label="Open dashboard menu"
            onClick={() => setIsMenuOpen(true)}
            className="-ml-2 grid size-10 cursor-pointer place-items-center rounded-full hover:bg-surface-secondary lg:hidden"
          >
            <Menu className="size-5" aria-hidden="true" />
          </button>
          <p className="font-display font-semibold">{ROLE_LABELS[initialUser.role]} dashboard</p>
          <div className="ml-auto flex items-center gap-2">
            <ButtonLink href="/listings" variant="ghost" size="sm" className="max-sm:hidden">
              <Store className="size-4" aria-hidden="true" />
              Marketplace
            </ButtonLink>
            <NotificationBell />
            <UserMenu user={user} onLogout={logout} />
          </div>
        </header>
        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
          {children}
        </main>
      </div>

      {initialUser.role !== "admin" && !isChat && <AssistantWidget />}

      <Drawer.Backdrop isOpen={isMenuOpen} onOpenChange={setIsMenuOpen}>
        <Drawer.Content placement="left">
          <Drawer.Dialog aria-label="Dashboard menu" className="w-72 bg-brand-dark p-5 text-white">
            <Drawer.CloseTrigger />
            <Drawer.Body className="space-y-8 p-0">
              <Logo inverted />
              <DashboardNav role={initialUser.role} onNavigate={() => setIsMenuOpen(false)} />
            </Drawer.Body>
          </Drawer.Dialog>
        </Drawer.Content>
      </Drawer.Backdrop>
    </div>
  );
}
