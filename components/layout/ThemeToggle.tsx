"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { useLocale } from "@/components/i18n/LocaleContext";
import { THEME_STORAGE_KEY } from "@/components/layout/ThemeBootstrap";

function applyTheme(isDark: boolean) {
  const root = document.documentElement;
  if (isDark) {
    root.classList.add("dark");
    root.style.colorScheme = "dark";
  } else {
    root.classList.remove("dark");
    root.style.colorScheme = "light";
  }
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) {
    metaTheme.setAttribute("content", isDark ? "#020617" : "#38BDF8");
  }
}

export function ThemeToggle() {
  const { ui } = useLocale();
  const [mounted, setMounted] = useState(false);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const currentlyDark = document.documentElement.classList.contains("dark");
    setIsDark(currentlyDark);
    setMounted(true);

    const media = window.matchMedia?.("(prefers-color-scheme: dark)");
    const onMediaChange = (e: MediaQueryListEvent) => {
      try {
        const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
        if (stored !== "dark" && stored !== "light") {
          applyTheme(e.matches);
          setIsDark(e.matches);
        }
      } catch {
        // Ignore storage read errors
      }
    };

    const onStorage = (e: StorageEvent) => {
      if (e.key === THEME_STORAGE_KEY && (e.newValue === "dark" || e.newValue === "light")) {
        const nextDark = e.newValue === "dark";
        applyTheme(nextDark);
        setIsDark(nextDark);
      }
    };

    media?.addEventListener?.("change", onMediaChange);
    window.addEventListener("storage", onStorage);
    return () => {
      media?.removeEventListener?.("change", onMediaChange);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  const toggleTheme = () => {
    const nextDark = !isDark;
    setIsDark(nextDark);
    applyTheme(nextDark);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, nextDark ? "dark" : "light");
    } catch {
      // Ignore storage write errors in strict private browsing
    }
  };

  const label = mounted
    ? isDark
      ? ui.nav.switchToLight
      : ui.nav.switchToDark
    : ui.nav.switchToDark;

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      aria-pressed={mounted ? isDark : undefined}
      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 hover:border-slate-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 dark:hover:border-slate-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 transition-colors shrink-0"
    >
      {mounted && isDark ? (
        <Sun className="h-4 w-4 text-amber-400" aria-hidden="true" />
      ) : (
        <Moon className="h-4 w-4 text-slate-700 dark:text-slate-200" aria-hidden="true" />
      )}
    </button>
  );
}
