// src/app/page.tsx
import Link from "next/link";
import { Badge, Button, Card, Divider, Text } from "@/design-system/components";

export default function Home() {
  return (
    <div className="min-h-dvh bg-bg text-fg">
      <TopBar />

      <main className="px-[var(--space-page-x)] py-6 space-y-6">
        <Hero />

        {/* Main grid */}
        <section className="grid lg:grid-cols-12 gap-6">
          {/* Quick actions */}
          <Card className="p-5 lg:col-span-8">
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-2">
                <Text as="h2" variant="h2">
                  Quick access
                </Text>
                <Text tone="muted">
                  Landing dashboard skeleton using your token-based design system.
                </Text>
              </div>

              <Badge className="shrink-0">GD · AETN</Badge>
            </div>

            <div className="mt-5 grid sm:grid-cols-2 xl:grid-cols-3 gap-3">
              <ActionTile title="General info" desc="Overview, requirements, flow." href="/gd" />
              <ActionTile
                title="Installers"
                desc="Registered installer companies."
                href="/gd/instaladora"
              />
              <ActionTile
                title="Sizing tool"
                desc="Preliminary capacity sizing."
                href="/gd/dimensionamiento"
              />
              <ActionTile title="Geovisor" desc="Maps and layers." href="/gd/geovisor" />
              <ActionTile title="Geo-ElectroLinera" desc="Infrastructure points." href="/gd/geolinera" />
              <ActionTile
                title="Procedures (external)"
                desc="Official procedures page."
                href="https://www.aetn.gob.bo/web/main?mid=1&cid=218"
                external
              />
            </div>
          </Card>

          {/* Status / panel */}
          <Card className="p-5 lg:col-span-4">
            <Text as="h2" variant="h2">
              Dashboard
            </Text>
            <Text tone="muted" className="mt-2">
              Reserve this area for KPIs (plants, installed power, pending processes).
            </Text>

            <div className="mt-5 grid grid-cols-2 gap-3">
              <Stat label="Status" value="Active" />
              <Stat label="Language" value="ES" />
              <Stat label="Theme" value="Light/Dark" />
              <Stat label="Version" value="v1.0.0" />
            </div>

            <Divider className="my-5" />

            <div className="flex flex-wrap gap-3">
              <Button href="/login" variant="secondary">
                Login
              </Button>
              <Button href="/design-system" variant="ghost">
                UI Showcase
              </Button>
            </div>
          </Card>
        </section>

        {/* Downloads */}
        <section className="grid lg:grid-cols-2 gap-6">
          <DownloadCard
            title="Informative brochure (PDF)"
            desc="Add your real file URL later."
            href="#"
          />
          <DownloadCard
            title="Procedures package (RAR)"
            desc="Add your real file URL later."
            href="#"
          />
        </section>

        {/* Contacts / Legal */}
        <Card className="p-5">
          <div className="grid lg:grid-cols-12 gap-6">
            <div className="lg:col-span-4 space-y-2">
              <SectionTitle>Office contacts</SectionTitle>
              <Line>
                <b>La Paz (Central):</b> (591-2) 2312401
              </Line>
              <Line>
                <b>La Paz (San Jorge):</b> (591-2) 2430309
              </Line>
              <Line>
                <b>Cochabamba:</b> (591-4) 4142100
              </Line>
              <Line>
                <b>Santa Cruz:</b> (591-3) 3111291
              </Line>

              <div className="pt-3">
                <SectionTitle>Email</SectionTitle>
                <a className="text-sm text-link underline underline-offset-4" href="mailto:aetn@aetn.gob.bo">
                  aetn@aetn.gob.bo
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-2">
              <SectionTitle>Address</SectionTitle>
              <Line>
                <b>La Paz (Central):</b> Av. 16 de Julio N1571, El Prado
              </Line>
              <Line>
                <b>La Paz (San Jorge):</b> Av. 6 de Agosto N2905
              </Line>
              <Line>
                <b>Santa Cruz:</b> Edif. Millennial Tower N 949; Calle 21 de mayo (entre Busch y Cañada Strongest).
              </Line>

              <div className="pt-3">
                <SectionTitle>Toll-free</SectionTitle>
                <Text as="h3" variant="h3" className="text-primary">
                  800 10 2407
                </Text>
              </div>
            </div>

            <div className="lg:col-span-3 space-y-2">
              <SectionTitle>Links</SectionTitle>
              <div className="space-y-2 text-sm">
                <a
                  className="inline-flex items-center gap-2 text-link underline underline-offset-4"
                  href="https://www.facebook.com/aetn.gob.bo"
                  target="_blank"
                  rel="noreferrer"
                >
                  Facebook
                </a>
                <div>
                  <a
                    className="inline-flex items-center gap-2 text-link underline underline-offset-4"
                    href="https://www.aetn.gob.bo"
                    target="_blank"
                    rel="noreferrer"
                  >
                    AETN Website
                  </a>
                </div>

                {/* No JS, no hydration issues: native disclosure */}
                <details className="mt-2 rounded-[calc(var(--ui-radius)-10px)] border border-border bg-muted p-3">
                  <summary className="cursor-pointer font-display text-sm text-danger">
                    Data protection (disclosure)
                  </summary>
                  <p className="mt-2 text-sm text-fg/80 leading-relaxed">
                    Paste your official “Protección de datos” text here (or link to a dedicated /legal page).
                  </p>
                </details>
              </div>
            </div>
          </div>
        </Card>

        <Divider />

        {/* Footer */}
        <footer className="py-4 text-center text-sm text-fg/70">
          <span>2022–2024 © </span>
          <a
            className="text-link underline underline-offset-4"
            href="https://www.aetn.gob.bo"
            target="_blank"
            rel="noreferrer"
          >
            AETN
          </a>
          <span> — </span>
          <a
            className="text-link underline underline-offset-4"
            href="http://seth.com.bo"
            target="_blank"
            rel="noreferrer"
          >
            SETH Solution
          </a>
          <span> | Uyuni v1.0.0</span>
        </footer>
      </main>
    </div>
  );
}

/* ---------------- UI blocks ---------------- */

function TopBar() {
  return (
    <header className="sticky top-0 z-30 border-b border-border bg-panel/90 backdrop-blur">
      <div className="px-[var(--space-page-x)] h-16 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <div className="size-9 rounded-[calc(var(--ui-radius)-10px)] border border-border bg-muted grid place-items-center font-display">
            GD
          </div>
          <div className="min-w-0">
            <Text as="div" variant="h3" className="leading-tight truncate">
              Plantas GD
            </Text>
            <Text tone="muted" size="sm" className="truncate">
              Landing dashboard skeleton
            </Text>
          </div>
        </div>

        <nav className="hidden lg:flex items-center gap-2">
          <NavLink href="/gd" active>
            Home
          </NavLink>
          <NavLink href="https://www.aetn.gob.bo" external>
            Web AETN
          </NavLink>
          <NavLink href="https://www.aetn.gob.bo/web/main?mid=1&cid=218" external>
            Procedures GD
          </NavLink>
          <NavLink href="https://www.aetn.gob.bo/web/main?mid=1&cid=216" external>
            Distributed Generation
          </NavLink>
        </nav>

        <div className="flex items-center gap-3">
          <Button href="/login" variant="secondary">
            Login
          </Button>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <Card className="p-5">
      <div className="relative rounded-[calc(var(--ui-radius)-6px)] border border-border">
        {/* No images: use an abstract “institutional” gradient block */}
        <div className="overflow-hidden rounded-[calc(var(--ui-radius)-6px)]">
          <div className="min-h-[260px] bg-[radial-gradient(90%_90%_at_50%_35%,rgba(201,167,81,0.28)_0%,rgba(255,255,255,0)_70%)]" />
        </div>

        <div className="absolute inset-0 p-6 md:p-8 flex items-end">
          <div className="max-w-3xl space-y-3">
            <Badge className="bg-panel/90 text-fg border border-border">AETN · GD</Badge>

            <Text as="h1" variant="display" className="tracking-tight">
              Distributed Generation Portal
            </Text>

            <Text tone="muted" className="max-w-2xl">
              Token-driven UI. Replace this copy with your official intro. Everything inherits from your design
              tokens (colors, typography, spacing, radius).
            </Text>

            <div className="flex flex-wrap gap-3 pt-2">
              <Button href="/gd" variant="primary">
                Enter module
              </Button>
              <Button href="/design-system" variant="ghost" className="bg-panel hover:bg-muted">
                View components
              </Button>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}

function ActionTile({
  title,
  desc,
  href,
  external,
}: {
  title: string;
  desc: string;
  href: string;
  external?: boolean;
}) {
  const cls =
    "h-auto py-3 px-4 justify-start bg-panel hover:bg-muted border border-border rounded-[calc(var(--ui-radius)-10px)]";

  if (external) {
    return (
      <a className={cls} href={href} target="_blank" rel="noreferrer">
        <div className="w-full text-left">
          <div className="flex items-start justify-between gap-3">
            <span className="font-display text-sm">{title}</span>
            <span className="text-fg/50">↗</span>
          </div>
          <div className="text-sm text-fg/70 mt-1">{desc}</div>
        </div>
      </a>
    );
  }

  return (
    <Link className={cls} href={href}>
      <div className="w-full text-left">
        <div className="flex items-start justify-between gap-3">
          <span className="font-display text-sm">{title}</span>
          <span className="text-fg/50">→</span>
        </div>
        <div className="text-sm text-fg/70 mt-1">{desc}</div>
      </div>
    </Link>
  );
}

function DownloadCard({ title, desc, href }: { title: string; desc: string; href: string }) {
  return (
    <Card className="p-5">
      <div className="space-y-4">
        <div className="flex items-start justify-between gap-4">
          <Text as="h2" variant="h2">
            {title}
          </Text>
          <Badge>Download</Badge>
        </div>

        {/* Placeholder area (no images) */}
        <div className="rounded-[calc(var(--ui-radius)-6px)] border border-border bg-muted p-5">
          <Text tone="muted" size="sm">
            {desc}
          </Text>
          <div className="mt-3 grid grid-cols-3 gap-2">
            <div className="h-2 rounded bg-[color:color-mix(in_oklab,var(--color-fg)_10%,transparent)]" />
            <div className="h-2 rounded bg-[color:color-mix(in_oklab,var(--color-fg)_10%,transparent)]" />
            <div className="h-2 rounded bg-[color:color-mix(in_oklab,var(--color-fg)_10%,transparent)]" />
          </div>
        </div>

        <div className="flex justify-center">
          <Button href={href} variant="secondary" target="_blank" rel="noreferrer" download>
            Download
          </Button>
        </div>
      </div>
    </Card>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[calc(var(--ui-radius)-10px)] border border-border bg-muted p-3">
      <Text tone="muted" size="xs">
        {label}
      </Text>
      <Text as="div" className="font-display text-sm mt-1">
        {value}
      </Text>
    </div>
  );
}

function NavLink({
  href,
  children,
  active,
  external,
}: {
  href: string;
  children: React.ReactNode;
  active?: boolean;
  external?: boolean;
}) {
  const cls =
    "px-3 h-10 inline-flex items-center rounded-[calc(var(--ui-radius)-10px)] border border-transparent hover:bg-muted " +
    (active ? "text-primary" : "text-fg/80");

  if (external) {
    return (
      <a className={cls} href={href} target="_blank" rel="noreferrer">
        {children}
      </a>
    );
  }
  return (
    <Link className={cls} href={href}>
      {children}
    </Link>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <Text as="span" className="inline-block font-display text-sm text-primary">
      {children}
    </Text>
  );
}

function Line({ children }: { children: React.ReactNode }) {
  return <div className="text-sm text-fg/80 leading-relaxed">{children}</div>;
}
