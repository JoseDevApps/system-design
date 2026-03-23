"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";
import { cx } from "../_shared/cx";

type ToastIntent = "info" | "success" | "warning" | "danger";

type ToastInput = {
  title: string;
  description?: string;
  intent?: ToastIntent;
};

type ToastItem = {
  id: string;
  title: string;
  description?: string;
  intent: ToastIntent;
};

type ToastFn = (t: ToastInput) => void;

const ToastContext = createContext<ToastFn | null>(null);
const TOAST_DURATION_MS = 3500;
const TOAST_LIMIT = 4;

const intentStyles: Record<ToastIntent, string> = {
  info: "border-[color-mix(in_oklab,var(--color-link)_35%,transparent)] bg-[color-mix(in_oklab,var(--color-link)_12%,var(--color-panel))]",
  success:
    "border-[color-mix(in_oklab,var(--color-flag-green)_35%,transparent)] bg-[color-mix(in_oklab,var(--color-flag-green)_12%,var(--color-panel))]",
  warning:
    "border-[color-mix(in_oklab,var(--color-flag-yellow)_35%,transparent)] bg-[color-mix(in_oklab,var(--color-flag-yellow)_13%,var(--color-panel))]",
  danger:
    "border-[color-mix(in_oklab,var(--color-danger)_35%,transparent)] bg-[color-mix(in_oklab,var(--color-danger)_11%,var(--color-panel))]",
};

export function useToast(): ToastFn {
  const fn = useContext(ToastContext);
  if (!fn) throw new Error("useToast must be used within ToastProvider");
  return fn;
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<ToastItem[]>([]);
  const timersRef = useRef<Map<string, number>>(new Map());

  const dismiss = useCallback((id: string) => {
    const timeout = timersRef.current.get(id);
    if (typeof timeout === "number") {
      window.clearTimeout(timeout);
      timersRef.current.delete(id);
    }

    setItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  useEffect(() => {
    const timers = timersRef.current;

    return () => {
      for (const timeout of timers.values()) {
        window.clearTimeout(timeout);
      }
      timers.clear();
    };
  }, []);

  const canUsePortal = typeof document !== "undefined";

  const scheduleDismiss = useCallback(
    (id: string) => {
      const existing = timersRef.current.get(id);
      if (typeof existing === "number") {
        window.clearTimeout(existing);
      }

      const timeout = window.setTimeout(() => {
        dismiss(id);
      }, TOAST_DURATION_MS);

      timersRef.current.set(id, timeout);
    },
    [dismiss]
  );

  const toast = useMemo<ToastFn>(() => {
    return (t) => {
      const id = globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random()}`;
      const item: ToastItem = { id, title: t.title, description: t.description, intent: t.intent ?? "info" };

      setItems((prev) => {
        const next = [...prev, item];
        if (next.length <= TOAST_LIMIT) return next;

        const overflow = next.slice(0, next.length - TOAST_LIMIT);
        for (const stale of overflow) {
          const timeout = timersRef.current.get(stale.id);
          if (typeof timeout === "number") {
            window.clearTimeout(timeout);
            timersRef.current.delete(stale.id);
          }
        }

        return next.slice(-TOAST_LIMIT);
      });

      scheduleDismiss(id);
    };
  }, [scheduleDismiss]);

  return (
    <ToastContext.Provider value={toast}>
      {children}

      {canUsePortal
        ? createPortal(
            <div
              aria-live="polite"
              role="status"
              className="fixed z-50 right-4 bottom-4 w-[min(420px,calc(100vw-32px))] space-y-3"
            >
              {items.map((t) => (
                <div
                  key={t.id}
                  className={cx(
                    "rounded-[calc(var(--ui-radius)-6px)] border shadow-[var(--ui-shadow)] p-3",
                    "backdrop-blur-[2px]",
                    intentStyles[t.intent]
                  )}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1">
                      <div className="font-display text-sm">{t.title}</div>
                      {t.description ? <div className="text-sm opacity-80">{t.description}</div> : null}
                    </div>

                    <button
                      type="button"
                      onClick={() => dismiss(t.id)}
                      className="size-7 shrink-0 rounded-[calc(var(--ui-radius)-12px)] border border-border bg-panel/60 text-fg/80 hover:bg-panel"
                      aria-label="Dismiss toast"
                    >
                      ✕
                    </button>
                  </div>
                </div>
              ))}
            </div>,
            document.body
          )
        : null}
    </ToastContext.Provider>
  );
}
