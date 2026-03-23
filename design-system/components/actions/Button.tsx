import type React from "react";
import Link from "next/link";
import { cx } from "../_shared/cx";

type Variant = "primary" | "secondary" | "danger" | "ghost";
type Size = "sm" | "md" | "lg";

type ButtonOwnProps = {
  variant?: Variant;
  size?: Size;
  className?: string;
};

type ButtonAsLinkProps = ButtonOwnProps &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "className" | "href"> & {
    href: string;
  };

type ButtonAsButtonProps = ButtonOwnProps &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "className"> & {
    href?: undefined;
  };

const sizeStyles: Record<Size, string> = {
  sm: "h-9 px-3 text-sm",
  md: "h-10 px-4 text-sm",
  lg: "h-12 px-5 text-base",
};

const variantStyles: Record<Variant, string> = {
  primary: "bg-primary text-primary-fg hover:brightness-[0.98]",
  secondary: "bg-secondary text-secondary-fg hover:brightness-[0.98]",
  danger: "bg-danger text-danger-fg hover:brightness-[0.98]",
  ghost: "bg-transparent text-fg hover:bg-muted",
};

export function Button({
  variant = "primary",
  size = "md",
  className,
  ...props
}: ButtonAsLinkProps | ButtonAsButtonProps) {
  const base = cx(
    "inline-flex items-center justify-center gap-2",
    "rounded-[calc(var(--ui-radius)-8px)] border border-border shadow-[var(--ui-shadow-soft)]",
    "transition active:translate-y-[1px] disabled:opacity-[var(--opacity-disabled)] disabled:pointer-events-none",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color-mix(in_oklab,var(--color-primary)_55%,white)] focus-visible:ring-offset-4 focus-visible:ring-offset-bg",
    sizeStyles[size],
    variantStyles[variant],
    className
  );

  if ("href" in props && typeof props.href === "string") {
    const { href, ...linkProps } = props;
    return <Link href={href} className={base} {...linkProps} />;
  }

  const { type = "button", ...buttonProps } = props;
  return <button type={type} className={base} {...buttonProps} />;
}
