"use client";

import React, { useEffect, useState } from "react";
import { IconMoon, IconSun } from "./PixelIcons";

export function ThemeToggle({ className = "" }: { className?: string }) {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const current = document.documentElement.getAttribute("data-theme");
    if (current === "dark") {
      setTheme("dark");
    }
    setMounted(true);
  }, []);

  const toggleTheme = () => {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("hmy-theme", next);
    } catch {}
  };

  const isDark = mounted && theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={
        isDark
          ? "Switch to Daylight Poster theme"
          : "Switch to Night Horizon theme"
      }
      aria-pressed={isDark}
      className={`inline-flex min-h-[44px] cursor-pointer items-center gap-2 border-2 border-[var(--border-default)] bg-[var(--surface-card)] px-3 py-2 font-mono text-xs font-semibold text-[var(--ink-primary)] shadow-[var(--shadow-interactive)] transition-[transform,box-shadow,background-color] duration-[var(--duration-fast)] ease-[var(--ease-theme)] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[var(--surface-muted)] active:translate-x-0.5 active:translate-y-0.5 active:shadow-[var(--shadow-pressed)] ${className}`}
    >
      {isDark ? <IconSun size={15} /> : <IconMoon size={15} />}
      <span className="hidden sm:inline">{isDark ? "Daylight" : "Horizon"}</span>
    </button>
  );
}
