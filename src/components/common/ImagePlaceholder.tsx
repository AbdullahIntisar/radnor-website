import { Camera } from "lucide-react";
import { cn } from "@/lib/utils";

type ImagePlaceholderProps = {
  label?: string;
  tone?: "light" | "dark";
  className?: string;
};

/** Neutral stand-in used wherever a real photo has not been supplied yet. */
export function ImagePlaceholder({
  label,
  tone = "light",
  className,
}: ImagePlaceholderProps) {
  return (
    <div
      role="img"
      aria-label={label ?? "Image coming soon"}
      className={cn(
        "flex flex-col items-center justify-center gap-2 text-center",
        tone === "light"
          ? "bg-gradient-to-br from-surface to-line/60 text-muted/60"
          : "bg-gradient-to-br from-white/10 to-white/5 text-white/40",
        className,
      )}
    >
      <Camera className="size-8" strokeWidth={1.5} aria-hidden />
      {label && <span className="px-4 text-xs font-medium">{label}</span>}
    </div>
  );
}
