"use client";

import { useState } from "react";
import { cx } from "@/design-system/components/_shared/cx";
import {
  applyDocumentTheme,
  DEFAULT_UI_THEME,
  sanitizeUITheme,
  UI_THEME_STORAGE_KEY,
} from "@/design-system/foundations/uiPreferences";

const LIGHT = "light";
const DARK = "bolivia-dark";

function resolveInitialTheme() {
  if (typeof document === "undefined") return DEFAULT_UI_THEME;

  let saved: string | null = null;
  try {
    saved = localStorage.getItem(UI_THEME_STORAGE_KEY);
  } catch {
    saved = null;
  }

  return sanitizeUITheme(saved ?? document.documentElement.dataset.theme ?? DEFAULT_UI_THEME);
}

export function ThemeSwitch() {
  const [theme, setTheme] = useState<string>(() => resolveInitialTheme());

  const isDark = theme === DARK;

  function toggle() {
    setTheme((current) => {
      const next = current === DARK ? LIGHT : DARK;
      const applied = applyDocumentTheme(next);

      try {
        localStorage.setItem(UI_THEME_STORAGE_KEY, applied);
      } catch {
        // ignore localStorage restrictions
      }

      return applied;
    });
  }

  return (
    <button
      type="button"
      onClick={toggle}
      className={cx(
        "relative inline-flex items-center",
        "h-10 w-[76px] rounded-full",
        "border border-border bg-muted",
        "shadow-[var(--ui-shadow-soft)]",
        "transition-colors"
      )}
      aria-label="Cambiar tema"
      aria-pressed={isDark}
      title={isDark ? "Cambiar a tema claro" : "Cambiar a tema oscuro"}
    >
      {/* Track label */}
      <span
        className={cx(
          "absolute select-none text-[10px] leading-none text-fg/70",
          isDark ? "left-3 text-left" : "right-3 text-right"
        )}
      >
        {isDark ? "Dark" : "Light"}
      </span>

      {/* Thumb */}
      <span
        className={cx(
          "absolute top-1/2 -translate-y-1/2",
          "size-8 rounded-full",
          "bg-panel border border-border",
          "grid place-items-center text-sm",
          "transition-transform duration-200",
          isDark ? "translate-x-[42px]" : "translate-x-[6px]"
        )}
        aria-hidden="true"
      >
        {isDark ? "☾" : "☀"}
      </span>
    </button>
  );
}
