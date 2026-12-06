import NextImage from "next/image";
import NextLink from "next/link";
import { cn } from "@/lib/utils";

type LogoProps = {
  /** "dark" = colour logo for white backgrounds, "light" = white/gold logo for the navy footer. */
  variant?: "dark" | "light";
  className?: string;
  /** Load immediately (header logo is above the fold). */
  priority?: boolean;
};

/** Official RADNOR logo (vector, from the client's PDF). Files live in public/brand/. */
export function Logo({
  variant = "dark",
  className,
  priority = false,
}: LogoProps) {
  return (
    <NextLink
      href="/"
      aria-label="Radnor General Trading, home"
      className={cn("inline-flex shrink-0", className)}
    >
      <NextImage
        src={
          variant === "dark"
            ? "/brand/radnor-logo.svg"
            : "/brand/radnor-logo-light.svg"
        }
        alt="RADNOR General Trading — رادنور للتجارة العامة"
        width={493}
        height={149}
        unoptimized
        preload={priority}
        loading={priority ? "eager" : "lazy"}
        className="h-full w-auto"
      />
    </NextLink>
  );
}
