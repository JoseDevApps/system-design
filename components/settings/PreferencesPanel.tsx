"use client";

import { useEffect, useState } from "react";
import { Card } from "@/design-system/components/surfaces/Card";
import { Text } from "@/design-system/components/data-display/Text";
import {
  applyDocumentScale,
  applyDocumentTheme,
  DEFAULT_UI_SCALE,
  DEFAULT_UI_THEME,
  MAX_UI_SCALE,
  MIN_UI_SCALE,
  sanitizeUIScale,
  sanitizeUITheme,
  UI_SCALE_STEP,
  UI_SCALE_STORAGE_KEY,
  UI_THEME_STORAGE_KEY,
} from "@/design-system/foundations/uiPreferences";

function readFromStorage(key: string) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function resolveInitialTheme() {
  if (typeof document === "undefined") return DEFAULT_UI_THEME;

  return sanitizeUITheme(
    readFromStorage(UI_THEME_STORAGE_KEY) ??
      document.documentElement.dataset.theme ??
      DEFAULT_UI_THEME
  );
}

function resolveInitialScale() {
  if (typeof document === "undefined") return DEFAULT_UI_SCALE;

  return sanitizeUIScale(
    readFromStorage(UI_SCALE_STORAGE_KEY) ??
      document.documentElement.style.getPropertyValue("--ui-scale") ??
      DEFAULT_UI_SCALE
  );
}

export function PreferencesPanel() {
  const [theme, setTheme] = useState(resolveInitialTheme);
  const [scale, setScale] = useState(resolveInitialScale);

  useEffect(() => {
    applyDocumentTheme(theme);
    applyDocumentScale(scale);
  }, [theme, scale]);

  function handleThemeChange(value: string) {
    const next = applyDocumentTheme(value);

    try {
      localStorage.setItem(UI_THEME_STORAGE_KEY, next);
    } catch {
      // ignore localStorage restrictions
    }

    setTheme(next);
  }

  function handleScaleChange(value: string) {
    const next = applyDocumentScale(value);

    try {
      localStorage.setItem(UI_SCALE_STORAGE_KEY, next);
    } catch {
      // ignore localStorage restrictions
    }

    setScale(next);
  }

  return (
    <Card className="p-4 space-y-3">
      <div className="flex items-center justify-between gap-4">
        <Text size="sm" tone="muted">
          Theme
        </Text>
        <select
          className="bg-bg text-fg border border-border rounded px-2 py-1"
          onChange={(e) => handleThemeChange(e.target.value)}
          value={theme}
        >
          <option value="bolivia-dark">Bolivia Dark</option>
          <option value="light">Light</option>
        </select>
      </div>

      <div className="flex items-center justify-between gap-4">
        <Text size="sm" tone="muted">
          UI scale ({scale}x)
        </Text>
        <input
          type="range"
          min={MIN_UI_SCALE}
          max={MAX_UI_SCALE}
          step={UI_SCALE_STEP}
          value={scale}
          onChange={(e) => handleScaleChange(e.target.value)}
          aria-label="UI scale"
        />
      </div>

      <Text size="xs" tone="muted">
        Preferences are saved in this browser.
      </Text>
    </Card>
  );
}
