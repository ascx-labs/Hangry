"use client";

import { memo } from "react";
import { Moon, Sun } from "lucide-react";
import { Button } from "./button";

export const ThemeSwitcher = memo(function ThemeSwitcher({
  storageKey = "theme",
}: { storageKey?: string } = {}) {
  return (
    <Button
      variant="ghost"
      aria-label="Toggle light and dark mode"
      size="icon"
      onClick={() => {
        const dark = document.documentElement.classList.toggle("dark");
        document.documentElement.style.colorScheme = dark ? "dark" : "light";
        try {
          localStorage.setItem(storageKey, dark ? "dark" : "light");
        } catch {
          // The switch still works when browser storage is unavailable.
        }
      }}
    >
      <Sun aria-hidden="true" size={20} className="hidden dark:block" />
      <Moon aria-hidden="true" size={20} className="dark:hidden" />
    </Button>
  );
});
