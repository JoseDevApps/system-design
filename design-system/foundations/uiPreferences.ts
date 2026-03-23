export const UI_THEME_STORAGE_KEY = "ui.theme";
export const UI_SCALE_STORAGE_KEY = "ui.scale";

export const UI_THEMES = ["light", "bolivia-dark"] as const;
export type UITheme = (typeof UI_THEMES)[number];

export const DEFAULT_UI_THEME: UITheme = "bolivia-dark";
export const DEFAULT_UI_SCALE = "1";

export const MIN_UI_SCALE = 0.9;
export const MAX_UI_SCALE = 1.15;
export const UI_SCALE_STEP = 0.05;

export function sanitizeUITheme(input: string | null | undefined): UITheme {
  return UI_THEMES.includes(input as UITheme) ? (input as UITheme) : DEFAULT_UI_THEME;
}

export function sanitizeUIScale(input: string | number | null | undefined): string {
  const parsed =
    typeof input === "number" ? input : Number.parseFloat((input ?? "").trim());

  if (!Number.isFinite(parsed)) return DEFAULT_UI_SCALE;

  const clamped = Math.min(MAX_UI_SCALE, Math.max(MIN_UI_SCALE, parsed));
  const stepped = Math.round(clamped / UI_SCALE_STEP) * UI_SCALE_STEP;
  return String(Number(stepped.toFixed(2)));
}

export function applyDocumentTheme(input: string | null | undefined): UITheme {
  const next = sanitizeUITheme(input);
  if (typeof document !== "undefined") {
    document.documentElement.dataset.theme = next;
  }
  return next;
}

export function applyDocumentScale(input: string | number | null | undefined): string {
  const next = sanitizeUIScale(input);
  if (typeof document !== "undefined") {
    document.documentElement.style.setProperty("--ui-scale", next);
  }
  return next;
}
