"use client";

import * as Dialog from "@radix-ui/react-dialog";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { ChevronRight, LogOut, Settings, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Logo } from "@/components/logo";
import { ThemeToggle } from "@/components/theme-toggle";
import { copy } from "@/lib/i18n/uz";

function SalaryPill() {
  return (
    <button
      aria-label={copy.header.salaryAccessibleLabel}
      className="group flex min-h-11 flex-col justify-center rounded-xl px-3 text-left transition-colors hover:bg-secondary focus-visible:outline-offset-2 sm:px-4"
      type="button"
    >
      <span className="hidden items-center gap-2 text-xs font-medium text-muted-foreground sm:flex">
        <span>{copy.header.salary}</span>
        <span aria-hidden="true" className="text-border">·</span>
        <span>{copy.header.remaining}</span>
      </span>
      <span className="flex items-center gap-1.5 text-sm font-semibold tabular-nums text-foreground sm:mt-0.5 sm:text-[15px]">
        <span className="sm:hidden text-muted-foreground">{copy.header.remaining}</span>
        <span>2 340 000</span>
        <span className="hidden font-medium text-muted-foreground sm:inline">so‘m</span>
      </span>
      <span aria-hidden="true" className="mt-1.5 hidden h-0.5 overflow-hidden rounded-full bg-secondary sm:block">
        <span className="block h-full w-[53%] rounded-full bg-primary transition-[width] duration-200" />
      </span>
    </button>
  );
}

function ProfileMenu() {
  const [settingsOpen, setSettingsOpen] = useState(false);

  return (
    <>
      <DropdownMenu.Root>
        <DropdownMenu.Trigger asChild>
          <button
            aria-label={copy.header.profileMenu}
            className="inline-flex size-10 items-center justify-center rounded-full border bg-card text-xs font-semibold tracking-wide text-foreground transition-colors hover:bg-secondary"
            type="button"
          >
            SA
          </button>
        </DropdownMenu.Trigger>
        <DropdownMenu.Portal>
          <DropdownMenu.Content
            align="end"
            className="z-[60] min-w-52 rounded-xl border bg-popover p-1.5 text-popover-foreground outline-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0"
            sideOffset={8}
          >
            <DropdownMenu.Item
              className="flex min-h-11 cursor-pointer items-center gap-3 rounded-lg px-3 text-sm outline-none transition-colors focus:bg-secondary"
              onSelect={() => setSettingsOpen(true)}
            >
              <Settings aria-hidden="true" className="size-4 text-muted-foreground" />
              {copy.header.settings}
              <ChevronRight aria-hidden="true" className="ml-auto size-4 text-muted-foreground" />
            </DropdownMenu.Item>
            <DropdownMenu.Separator className="my-1.5 h-px bg-border" />
            <DropdownMenu.Item
              className="flex min-h-11 cursor-pointer items-center gap-3 rounded-lg px-3 text-sm text-muted-foreground outline-none transition-colors focus:bg-secondary focus:text-foreground"
              onSelect={() => undefined}
            >
              <LogOut aria-hidden="true" className="size-4" />
              {copy.header.signOut}
            </DropdownMenu.Item>
          </DropdownMenu.Content>
        </DropdownMenu.Portal>
      </DropdownMenu.Root>

      <Dialog.Root open={settingsOpen} onOpenChange={setSettingsOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-[70] bg-[var(--overlay)] backdrop-blur-[2px] data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
          <Dialog.Content className="fixed left-1/2 top-1/2 z-[71] w-[calc(100%-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-2xl border bg-card p-6 text-card-foreground focus:outline-none sm:p-7">
            <div className="flex items-start justify-between gap-4">
              <div>
                <Dialog.Title className="text-lg font-semibold tracking-tight">
                  {copy.header.settings}
                </Dialog.Title>
                <Dialog.Description className="mt-1.5 text-sm leading-6 text-muted-foreground">
                  {copy.header.settingsDescription}
                </Dialog.Description>
              </div>
              <Dialog.Close asChild>
                <button
                  aria-label={copy.header.close}
                  className="inline-flex size-10 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                  type="button"
                >
                  <X aria-hidden="true" className="size-4" />
                </button>
              </Dialog.Close>
            </div>
            <div className="mt-6 rounded-xl border bg-muted/50 px-4 py-3.5">
              <p className="text-xs font-medium text-muted-foreground">{copy.header.salary}</p>
              <p className="mt-1 text-base font-semibold tabular-nums">5 000 000 so‘m</p>
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  );
}

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const updateScrollState = () => setIsScrolled(window.scrollY > 8);

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 h-16 border-b backdrop-blur-xl backdrop-saturate-150 transition-colors duration-200 ${
        isScrolled ? "bg-background/95" : "bg-[var(--surface-glass)]"
      }`}
    >
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-2 px-4 sm:px-8">
        <Link aria-label={copy.header.home} className="shrink-0 rounded-lg" href="/">
          <Logo />
        </Link>
        <div className="flex min-w-0 items-center gap-1 sm:gap-2">
          <SalaryPill />
          <span aria-hidden="true" className="mx-1 hidden h-8 w-px bg-border sm:block" />
          <ThemeToggle />
          <ProfileMenu />
        </div>
      </div>
    </header>
  );
}
