"use client";

import { useEffect, useState } from "react";
import {
  defaultThemeName,
  getStoredThemeName,
  selectTheme,
  themeOptions,
  themes,
  THEME_CHANGE_EVENT,
  type ThemeName,
} from "@/lib/theme";

function closeMobileMenu() {
  const details = document.getElementById(
    "mobile-nav-menu",
  ) as HTMLDetailsElement | null;
  if (details) details.open = false;
}

export function ThemePickerMenu() {
  const [activeTheme, setActiveTheme] = useState<ThemeName>(defaultThemeName);

  useEffect(() => {
    setActiveTheme(getStoredThemeName() ?? defaultThemeName);

    function onThemeChange(event: Event) {
      const detail = (event as CustomEvent<ThemeName>).detail;
      if (detail) setActiveTheme(detail);
    }

    window.addEventListener(THEME_CHANGE_EVENT, onThemeChange);
    return () => window.removeEventListener(THEME_CHANGE_EVENT, onThemeChange);
  }, []);

  function pickTheme(id: ThemeName) {
    selectTheme(id);
    setActiveTheme(id);
    closeMobileMenu();
  }

  return (
    <>
      <p className="font-hero text-sm font-semibold tracking-wide text-muted uppercase">
        Test themes
      </p>
      <ul className="mt-3 grid grid-cols-2 gap-2">
        {themeOptions.map((option) => {
          const isActive = activeTheme === option.id;
          return (
            <li key={option.id}>
              <button
                type="button"
                onClick={() => pickTheme(option.id)}
                className={`flex w-full items-center gap-2.5 rounded-xl border px-3 py-3 text-left font-hero text-sm font-semibold transition-colors ${
                  isActive
                    ? "border-primary bg-primary/10 text-primary"
                    : "border-foreground/15 text-foreground hover:border-primary/40 hover:bg-foreground/5"
                }`}
              >
                <span
                  aria-hidden="true"
                  className="size-5 shrink-0 rounded-full ring-2 ring-foreground/10"
                  style={{
                    backgroundColor: themes[option.id].colors.primary,
                  }}
                />
                {option.label}
              </button>
            </li>
          );
        })}
      </ul>
      <p className="mt-4 font-hero text-xs text-muted">
        Active:{" "}
        <span className="font-semibold text-foreground">{activeTheme}</span>
        {" · "}
        saved in this browser
      </p>
    </>
  );
}
