import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  text?: string;
  align?: "left" | "center";
  tone?: "dark" | "light";
  className?: string;
};

/** Small gold label, large title and optional intro text for a section. */
export function SectionHeading({
  eyebrow,
  title,
  text,
  align = "center",
  tone = "dark",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow && (
        <p
          className={cn(
            "mb-3 text-xs font-semibold uppercase tracking-[0.25em]",
            tone === "dark" ? "text-gold-text" : "text-gold",
          )}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={cn(
          "text-3xl font-bold tracking-tight sm:text-4xl",
          tone === "dark" ? "text-ink" : "text-white",
        )}
      >
        {title}
      </h2>
      {text && (
        <p
          className={cn(
            "mt-4 leading-relaxed",
            tone === "dark" ? "text-muted" : "text-white/70",
          )}
        >
          {text}
        </p>
      )}
    </div>
  );
}
