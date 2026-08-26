"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";

export default function ThemeToggle() {
  const { theme, toggleTheme, ready } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      data-cursor="hover"
      className="flex h-9 w-9 items-center justify-center rounded-full border border-foreground/10 text-foreground transition-colors duration-300 hover:border-purple/40 hover:text-purple dark:border-white/10 dark:hover:border-violet/50 dark:hover:text-violet"
    >
      {!ready ? (
        <Sun className="h-4 w-4 opacity-40" aria-hidden />
      ) : isDark ? (
        <Sun className="h-4 w-4 transition-transform duration-300" aria-hidden />
      ) : (
        <Moon className="h-4 w-4 transition-transform duration-300" aria-hidden />
      )}
    </button>
  );
}
