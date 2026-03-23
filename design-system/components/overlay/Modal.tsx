"use client";

import type React from "react";
import { useEffect, useId, useRef } from "react";
import { cx } from "../_shared/cx";
import { Text } from "../data-display/Text";
import { Divider } from "../data-display/Divider";

export function Modal({
  open,
  onOpenChange,
  title,
  description,
  footer,
  children,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  title?: string;
  description?: string;
  footer?: React.ReactNode;
  children?: React.ReactNode;
}) {
  const ref = useRef<HTMLDialogElement | null>(null);
  const titleId = useId();
  const descriptionId = useId();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (open && !el.open) el.showModal();
    if (!open && el.open) el.close();
  }, [open]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const onCancel = (e: Event) => {
      e.preventDefault();
      onOpenChange(false);
    };

    const onClose = () => onOpenChange(false);

    el.addEventListener("cancel", onCancel);
    el.addEventListener("close", onClose);
    return () => {
      el.removeEventListener("cancel", onCancel);
      el.removeEventListener("close", onClose);
    };
  }, [onOpenChange]);

  return (
    <dialog
      ref={ref}
      aria-labelledby={title ? titleId : undefined}
      aria-describedby={description ? descriptionId : undefined}
      className={cx(
        "p-0 bg-transparent border-0 w-[min(680px,calc(100vw-32px))]",
        "overflow-visible"
      )}
      onClick={(e) => {
        if (e.target === ref.current) onOpenChange(false);
      }}
    >
      <div className="rounded-[var(--ui-radius)] bg-panel border border-border shadow-[var(--ui-shadow)]">
        <div className="p-5">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-2">
              {title ? (
                <Text id={titleId} as="h3" variant="h3">
                  {title}
                </Text>
              ) : null}
              {description ? (
                <Text id={descriptionId} tone="muted" size="sm">
                  {description}
                </Text>
              ) : null}
            </div>

            <button
              type="button"
              onClick={() => onOpenChange(false)}
              className="size-9 shrink-0 rounded-[calc(var(--ui-radius)-10px)] border border-border bg-muted text-fg/80 hover:bg-bg"
              aria-label="Close modal"
            >
              ✕
            </button>
          </div>
        </div>

        <Divider />

        <div className="p-5 space-y-3">{children}</div>

        {footer ? (
          <>
            <Divider />
            <div className="p-4">{footer}</div>
          </>
        ) : null}
      </div>
    </dialog>
  );
}
