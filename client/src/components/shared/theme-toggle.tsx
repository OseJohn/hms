"use client";

import { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";

const subscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  const mounted = useSyncExternalStore(
    subscribe,
    getClientSnapshot,
    getServerSnapshot
  );

  if (!mounted) {
    return (
      <div
        aria-hidden="true"
        className="h-10 w-28 rounded-lg border border-border bg-surface"
      />
    );
  }

  return (
    <label className="flex items-center gap-2">
      <span className="sr-only">Colour theme</span>

      <select
        aria-label="Colour theme"
        value={theme ?? "system"}
        onChange={(event) => setTheme(event.target.value)}
        className="h-10 rounded-lg border border-border bg-surface px-3 text-sm font-medium text-foreground outline-none transition-colors focus-visible:ring-2 focus-visible:ring-brand-teal"
      >
        <option value="light">Light</option>
        <option value="dark">Dark</option>
        <option value="system">System</option>
      </select>
    </label>
  );
}