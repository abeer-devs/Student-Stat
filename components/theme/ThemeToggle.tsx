"use client";

import { Moon, Sun } from "@phosphor-icons/react";
import { useTheme } from "@/components/theme/ThemeProvider";

export function ThemeToggle({ className = "" }: { className?: string }) {
  const { theme, toggleTheme } = useTheme();
  const isLight = theme === "light";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isLight ? "Switch to dark theme" : "Switch to light theme"}
      title={isLight ? "Dark theme" : "Light theme"}
      className={[
        "inline-flex h-9 w-9 items-center justify-center border border-line text-muted",
        "transition-colors duration-150 hover:border-signal hover:text-signal",
        className,
      ].join(" ")}
    >
      {isLight ? <Moon size={16} weight="bold" /> : <Sun size={16} weight="bold" />}
    </button>
  );
}
