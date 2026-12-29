"use client";

import { Skeleton, toast } from "@heroui/react";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import ButtonLink from "@/components/ui/button-link";
import Container from "@/components/ui/container";
import Logo from "@/components/ui/logo";
import { resetApiState } from "@/lib/api-client";
import { authClient } from "@/lib/auth-client";
import { MAIN_LINKS } from "@/lib/navigation";
import SearchForm from "./search-form";
import UserMenu from "./user-menu";

function isActive(pathname, href) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;
  const [isOpen, setIsOpen] = useState(false);
  const close = () => setIsOpen(false);

  async function handleLogout() {
    const { error } = await authClient.signOut();
    if (error) {
      toast.danger("Could not log you out. Please try again.");
      return;
    }
    await resetApiState();
    toast.success("You are logged out");
    router.push("/");
    router.refresh();
  }

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
      <Container className="flex h-16 items-center gap-4">
        <Logo />

        <nav aria-label="Main" className="ml-2 hidden items-center gap-1 xl:flex">
          {MAIN_LINKS.map(({ href, label }) => {
            const active = isActive(pathname, href);
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? "page" : undefined}
                className={`whitespace-nowrap rounded-full px-3 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "bg-surface-tertiary text-accent"
                    : "text-muted hover:bg-surface-secondary hover:text-foreground"
                }`}
              >
                {label}
              </Link>
            );
          })}
        </nav>

        <SearchForm className="ml-auto hidden max-w-md flex-1 md:block xl:max-w-72" />

        <div className="ml-auto flex items-center gap-2 md:ml-0">
          {isPending ? (
            <Skeleton className="size-8 rounded-full" />
          ) : user ? (
            <UserMenu user={user} onLogout={handleLogout} />
          ) : (
            <div className="hidden items-center gap-2 sm:flex">
              <ButtonLink href="/login" variant="ghost" size="sm">
                Login
              </ButtonLink>
              <ButtonLink href="/register" size="sm">
                Register
              </ButtonLink>
            </div>
          )}
          <button
            type="button"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            onClick={() => setIsOpen(!isOpen)}
            className="grid size-10 place-items-center rounded-full hover:bg-surface-tertiary xl:hidden"
          >
            {isOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </Container>

      {isOpen && (
        <div
          id="mobile-menu"
          className="absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-border bg-background shadow-lg xl:hidden"
        >
          <Container className="space-y-4 py-4">
            <SearchForm className="md:hidden" onSearch={close} />
            <nav aria-label="Mobile" className="flex flex-col">
              {MAIN_LINKS.map(({ href, label }) => {
                const active = isActive(pathname, href);
                return (
                  <Link
                    key={href}
                    href={href}
                    onClick={close}
                    aria-current={active ? "page" : undefined}
                    className={`rounded-lg px-3 py-3 font-medium ${
                      active ? "bg-surface-tertiary text-accent" : "hover:bg-surface-secondary"
                    }`}
                  >
                    {label}
                  </Link>
                );
              })}
            </nav>
            {!isPending && !user && (
              <div className="grid grid-cols-2 gap-3 sm:hidden">
                <ButtonLink href="/login" variant="outline" fullWidth onClick={close}>
                  Login
                </ButtonLink>
                <ButtonLink href="/register" fullWidth onClick={close}>
                  Register
                </ButtonLink>
              </div>
            )}
          </Container>
        </div>
      )}
    </header>
  );
}
