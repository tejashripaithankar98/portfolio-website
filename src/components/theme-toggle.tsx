"use client";

import { useTheme } from "next-themes";
import { MoonIcon, SunIcon } from "./icons";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  // CSS picks the icon, so the right one shows before hydration.
  return (
    <button
      type="button"
      aria-label="Switch between light and dark theme"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      className="btn grid size-11 cursor-pointer place-items-center rounded-md text-muted hover:text-ink"
    >
      <MoonIcon className="btn-spin size-5 dark:hidden" />
      <SunIcon className="btn-spin hidden size-5 dark:block" />
    </button>
  );
}
