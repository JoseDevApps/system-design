"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cx } from "@/design-system/components/_shared/cx";

export function TopLink({
  item,
}: {
  item: { label: string; href: string; external?: boolean };
}) {
  const pathname = usePathname();
  const active = !item.external && (pathname === item.href || pathname.startsWith(`${item.href}/`));

  const cls = cx(
    "px-3 h-10 inline-flex items-center rounded-[calc(var(--ui-radius)-10px)]",
    "border border-transparent hover:bg-muted",
    active ? "text-primary bg-muted/60" : "text-fg/80"
  );

  if (item.external) {
    return (
      <a className={cls} href={item.href} target="_blank" rel="noreferrer">
        {item.label}
      </a>
    );
  }

  return (
    <Link className={cls} href={item.href} aria-current={active ? "page" : undefined}>
      {item.label}
    </Link>
  );
}
