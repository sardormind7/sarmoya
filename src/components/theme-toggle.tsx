"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";
import { copy } from "@/lib/i18n/uz";

const subscribeToMount = () => () => {};
const getClientMountState = () => true;
const getServerMountState = () => false;

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(
    subscribeToMount,
    getClientMountState,
    getServerMountState,
  );

  const isDark = resolvedTheme === "dark";

  return (
    <button
      aria-label={copy.header.changeTheme}
      className="inline-flex size-11 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground disabled:cursor-wait"
      disabled={!mounted}
      onClick={() => setTheme(isDark ? "light" : "dark")}
      type="button"
    >
      {mounted ? (
        isDark ? <Sun aria-hidden="true" className="size-4.5" /> : <Moon aria-hidden="true" className="size-4.5" />
      ) : (
        <span aria-hidden="true" className="size-4.5 rounded-full bg-secondary" />
      )}
    </button>
  );
}
