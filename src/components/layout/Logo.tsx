import NextLink from "next/link";
import { cn } from "@/lib/utils";

type LogoProps = {
  variant?: "dark" | "light";
  className?: string;
};

/** Text wordmark. Swap for the official SVG logo once it is received. */
export function Logo({ variant = "dark", className }: LogoProps) {
  return (
    <NextLink
      href="/"
      aria-label="Radnor General Trading, home"
      className={cn("inline-flex flex-col leading-none", className)}
    >
      <span
        className={cn(
          "font-display text-2xl font-bold tracking-wide",
          variant === "dark" ? "text-brand" : "text-white",
        )}
      >
        RADNOR
      </span>
      <span
        className={cn(
          "mt-1 text-[0.6rem] font-semibold tracking-[0.32em]",
          variant === "dark" ? "text-gold-text" : "text-gold",
        )}
      >
        GENERAL TRADING
      </span>
    </NextLink>
  );
}
