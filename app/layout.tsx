import "@/styles/globals.css";
import type { ReactNode } from "react";
import { Archivo, Ubuntu } from "next/font/google";
import {
  DEFAULT_UI_SCALE,
  DEFAULT_UI_THEME,
  MAX_UI_SCALE,
  MIN_UI_SCALE,
  UI_SCALE_STEP,
  UI_SCALE_STORAGE_KEY,
  UI_THEME_STORAGE_KEY,
  UI_THEMES,
} from "@/design-system/foundations/uiPreferences";
import { AppProviders } from "./providers";

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  weight: ["400", "500", "600", "700"],
});

const ubuntu = Ubuntu({
  subsets: ["latin"],
  variable: "--font-ubuntu",
  weight: ["400", "500", "700"],
});

const uiBootstrapScript = `(function () {
  try {
    var root = document.documentElement;
    var themeKey = "${UI_THEME_STORAGE_KEY}";
    var scaleKey = "${UI_SCALE_STORAGE_KEY}";
    var defaultTheme = "${DEFAULT_UI_THEME}";
    var defaultScale = ${Number(DEFAULT_UI_SCALE)};
    var min = ${MIN_UI_SCALE};
    var max = ${MAX_UI_SCALE};
    var step = ${UI_SCALE_STEP};
    var themes = ${JSON.stringify(UI_THEMES)};

    var rawTheme = localStorage.getItem(themeKey);
    var theme = themes.indexOf(rawTheme || "") >= 0 ? rawTheme : defaultTheme;
    root.dataset.theme = theme;

    var rawScale = localStorage.getItem(scaleKey);
    var parsed = Number.parseFloat(rawScale || "");
    var scale = Number.isFinite(parsed) ? parsed : defaultScale;
    scale = Math.min(max, Math.max(min, scale));
    scale = Math.round(scale / step) * step;
    root.style.setProperty("--ui-scale", String(Number(scale.toFixed(2))));
  } catch (_e) {}
})();`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      data-theme={DEFAULT_UI_THEME}
      suppressHydrationWarning
      className={`${archivo.variable} ${ubuntu.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: uiBootstrapScript }} />
      </head>
      <body className="font-sans">
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
