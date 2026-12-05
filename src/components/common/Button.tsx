import NextLink from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "accent" | "outline" | "outline-light";
type Size = "sm" | "md" | "lg";

type StyleProps = {
  variant?: Variant;
  size?: Size;
  className?: string;
};

const base =
  "inline-flex items-center justify-center gap-2 rounded-md font-semibold transition-colors " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold " +
  "disabled:pointer-events-none disabled:opacity-50";

const variants: Record<Variant, string> = {
  primary: "bg-brand text-white hover:bg-brand-dark",
  accent: "bg-gold text-navy hover:bg-gold-text hover:text-white",
  outline: "border border-brand text-brand hover:bg-brand hover:text-white",
  "outline-light":
    "border border-white/70 text-white hover:bg-white hover:text-navy",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-6 text-sm",
  lg: "h-12 px-8 text-base",
};

export function buttonStyles({
  variant = "primary",
  size = "md",
  className,
}: StyleProps = {}) {
  return cn(base, variants[variant], sizes[size], className);
}

/** A real button element, for actions such as "Add to Quote" or form submit. */
export function Button({
  variant,
  size,
  className,
  type = "button",
  ...props
}: ComponentProps<"button"> & StyleProps) {
  return (
    <button
      type={type}
      className={buttonStyles({ variant, size, className })}
      {...props}
    />
  );
}

/** A link that looks like a button, for navigation such as "Explore Products". */
export function ButtonLink({
  variant,
  size,
  className,
  ...props
}: ComponentProps<typeof NextLink> & StyleProps) {
  return (
    <NextLink
      className={buttonStyles({ variant, size, className })}
      {...props}
    />
  );
}
