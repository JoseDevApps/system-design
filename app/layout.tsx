import "@/styles/globals.css";
import type { ReactNode } from "react";
import { cookies } from "next/headers";
import { Archivo, Ubuntu } from "next/font/google";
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

export default async function RootLayout({ children }: { children: ReactNode }) {
  const c = await cookies();
  const theme = c.get("ui.theme")?.value ?? "bolivia-dark";
  const scale = c.get("ui.scale")?.value ?? "1";

  return (
    <html
      lang="en"
      data-theme={theme}
      style={{ ["--ui-scale" as any]: scale }}
      suppressHydrationWarning
      className={`${archivo.variable} ${ubuntu.variable}`}
    >
      <body className="font-sans">
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
