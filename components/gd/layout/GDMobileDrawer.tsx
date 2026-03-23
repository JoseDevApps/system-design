"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { animate, stagger, set, remove } from "animejs";
import { cx } from "@/design-system/components/_shared/cx";
import { Information, Map } from "@carbon/icons-react";
import { GD_MENU } from "./gdMenu";

/**
 * Drawer móvil para el menú GD.
 * - Controla estado open/rendered para poder animar CIERRE sin cortar.
 * - Animación: overlay fade + drawer slide + items stagger.
 */

const ICONS = {
  overview: <Information size={16} className="fill-current" />,
  geovisor: <Map size={16} className="fill-current" />,
} as const;

function isActivePath(pathname: string, href: string) {
  if (href === "/gd") return pathname === "/gd";
  return pathname === href || pathname.startsWith(href + "/");
}

function usePrefersReducedMotion() {
  return useMemo(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false;
  }, []);
}

export function GDMobileDrawer() {
  const pathname = usePathname();
  const reducedMotion = usePrefersReducedMotion();
  const headingId = useId();

  const [open, setOpen] = useState(false);
  const [rendered, setRendered] = useState(false);

  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const drawerRef = useRef<HTMLDivElement | null>(null);
  const itemRefs = useRef<Array<HTMLAnchorElement | null>>([]);

  const openDrawer = () => {
    if (open) return;

    previousFocusRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;

    setRendered(true);
    setOpen(true);
  };

  const closeDrawer = () => {
    if (!open) return;
    setOpen(false);
  };

  useEffect(() => {
    if (!(rendered && open)) return;

    const drawer = drawerRef.current;
    if (!drawer) return;

    const selectors =
      'a[href],button:not([disabled]),textarea:not([disabled]),input:not([disabled]),select:not([disabled]),[tabindex]:not([tabindex="-1"])';

    const getFocusable = () => Array.from(drawer.querySelectorAll<HTMLElement>(selectors));
    const focusable = getFocusable();
    const initialFocus = closeButtonRef.current ?? focusable[0];
    initialFocus?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        return;
      }

      if (e.key !== "Tab") return;

      const candidates = getFocusable();
      if (!candidates.length) {
        e.preventDefault();
        return;
      }

      const first = candidates[0];
      const last = candidates[candidates.length - 1];
      const active = document.activeElement as HTMLElement | null;

      if (!active || !drawer.contains(active)) {
        e.preventDefault();
        first.focus();
        return;
      }

      if (e.shiftKey && active === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [rendered, open]);

  useEffect(() => {
    if (rendered) return;

    const restoreTarget = previousFocusRef.current ?? triggerRef.current;
    restoreTarget?.focus();
  }, [rendered]);

  useEffect(() => {
    if (rendered) closeDrawer();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  // Animaciones: cuando open/rendered cambian
  useEffect(() => {
    if (!rendered) return;

    const overlay = overlayRef.current;
    const drawer = drawerRef.current;
    if (!overlay || !drawer) return;

    const items = itemRefs.current.filter(Boolean) as HTMLElement[];

    // Limpia animaciones previas
    remove([overlay, drawer, ...items]);

    if (reducedMotion) {
      // Sin animación: solo estados finales
      overlay.style.opacity = open ? "1" : "0";
      drawer.style.transform = open ? "translateX(0)" : "translateX(-16px)";
      if (!open) setRendered(false);
      return;
    }

    if (open) {
      // Estado inicial
      set(overlay, { opacity: 0 });
      set(drawer, { opacity: 0, translateX: -14 });
      set(items, { opacity: 0, translateX: -8 });

      // Overlay fade
      animate(overlay, {
        opacity: [0, 1],
        duration: 180,
        ease: "outQuad",
      });

      // Drawer slide-in
      animate(drawer, {
        opacity: [0, 1],
        translateX: [-14, 0],
        duration: 260,
        ease: "outQuad",
      });

      // Items stagger (sutil)
      animate(items, {
        opacity: [0, 1],
        translateX: [-8, 0],
        duration: 260,
        delay: stagger(45, { start: 120 }),
        ease: "outQuad",
      });
    } else {
      // Cierre: overlay + drawer out
      animate(overlay, {
        opacity: [1, 0],
        duration: 160,
        ease: "outQuad",
      });

      animate(drawer, {
        opacity: [1, 0],
        translateX: [0, -14],
        duration: 220,
        ease: "outQuad",
        onComplete: () => {
          // Desmonta al terminar
          setRendered(false);
        },
      });
    }
  }, [open, rendered, reducedMotion]);

  return (
    <>
      {/* Trigger (solo móvil) */}
      <button
        ref={(node) => {
          triggerRef.current = node;
        }}
        type="button"
        onClick={openDrawer}
        className={cx(
          "lg:hidden",
          "h-10 w-10 rounded-[calc(var(--ui-radius)-10px)]",
          "border border-border bg-muted hover:bg-muted/70",
          "grid place-items-center"
        )}
        aria-label="Abrir menú"
        aria-expanded={open}
        aria-controls="gd-mobile-drawer"
      >
        ☰
      </button>

      {/* Drawer + overlay */}
      {rendered ? (
        <div className="lg:hidden">
          {/* Overlay */}
          <div
            ref={overlayRef}
            className="fixed inset-0 z-50 bg-black/40"
            onClick={closeDrawer}
            aria-hidden="true"
          />

          {/* Drawer */}
          <div
            id="gd-mobile-drawer"
            ref={drawerRef}
            className={cx(
              "fixed z-50 left-0 top-0 h-dvh",
              "w-[min(320px,88vw)]",
              "bg-[color:var(--color-ink,#0b1324)] text-white",
              "border-r border-white/10 shadow-[var(--ui-shadow)]",
              // Safe-area para notches (iOS)
              "pt-[env(safe-area-inset-top)]"
            )}
            role="dialog"
            aria-modal="true"
            aria-labelledby={headingId}
          >
            <div className="h-16 px-4 flex items-center justify-between border-b border-white/10">
              <div className="flex items-center gap-3 min-w-0">
                <div className="size-9 rounded-[calc(var(--ui-radius)-10px)] bg-white/10 border border-white/15 grid place-items-center font-display">
                  PGD
                </div>
                <div className="min-w-0">
                  <h2 id={headingId} className="font-display text-sm truncate">
                    PGD
                  </h2>
                  <div className="text-xs text-white/60 truncate">Plantas de GD</div>
                </div>
              </div>

              <button
                ref={(node) => {
                  closeButtonRef.current = node;
                }}
                type="button"
                onClick={closeDrawer}
                className="h-10 w-10 rounded-[calc(var(--ui-radius)-10px)] border border-white/15 bg-white/10 hover:bg-white/15 grid place-items-center"
                aria-label="Cerrar menú"
              >
                ✕
              </button>
            </div>

            {/* Content scroll */}
            <div className="min-h-0 h-[calc(100dvh-64px-env(safe-area-inset-top))] overflow-y-auto px-3 py-4">
              <div className="px-2 pb-2 text-xs font-display text-white/50 tracking-wide">
                GENERACIÓN DISTRIBUIDA
              </div>

              <nav className="space-y-1" aria-label="Menú GD">
                {GD_MENU.map((item, idx) => {
                  const active = isActivePath(pathname, item.href);

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      ref={(node) => {
                        itemRefs.current[idx] = node;
                      }}
                      className={cx(
                        "flex items-center gap-3",
                        "px-3 py-2 rounded-[calc(var(--ui-radius)-12px)] text-sm",
                        active ? "bg-white/10 text-white" : "text-white/75 hover:bg-white/6 hover:text-white",
                        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
                      )}
                      aria-current={active ? "page" : undefined}
                    >
                      <span className="text-white/70">{ICONS[item.icon]}</span>
                      <span className="truncate">{item.label}</span>
                    </Link>
                  );
                })}
              </nav>

              <div className="mt-4 pt-4 border-t border-white/10 text-xs text-white/55">
                AETN · GD
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
