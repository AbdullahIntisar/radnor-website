import NextImage from "next/image";
import NextLink from "next/link";
import { cn } from "@/lib/utils";

type LogoProps = {
  /**
   * "flag" = logo with the UAE flag line, no slogan (header). "slogan" = full logo with
   * "World-focused. Emirates-based." (footer). "compact" = logo only.
   */
  variant?: "flag" | "compact" | "slogan";
  className?: string;
  /** Load immediately (header logo is above the fold). */
  priority?: boolean;
};

const LOGOS = {
  flag: { src: "/brand/radnor-logo-flag.svg", width: 2082, height: 690 },
  compact: { src: "/brand/radnor-logo.svg", width: 2082, height: 626 },
  slogan: { src: "/brand/radnor-logo-slogan.svg", width: 2082, height: 774 },
};

/** Official RADNOR logo (vector, from the client's PDF). Files live in public/brand/. */
export function Logo({ variant = "flag", className, priority = false }: LogoProps) {
  const logo = LOGOS[variant];
  return (
    <NextLink href="/" aria-label="Radnor General Trading, home" className={cn("inline-flex shrink-0", className)}>
      <NextImage
        src={logo.src}
        alt="RADNOR General Trading LLC — رادنور للتجارة العامة ذ.م.م"
        width={logo.width}
        height={logo.height}
        unoptimized
        preload={priority}
        loading={priority ? "eager" : "lazy"}
        className="h-full w-auto"
      />
    </NextLink>
  );
}
