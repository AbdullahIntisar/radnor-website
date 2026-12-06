import { cn } from "@/lib/utils";

/** Base classes for text inputs and textareas. Add a border colour with fieldBorder(). */
export const inputClass =
  "mt-1.5 h-11 w-full rounded-md border bg-white px-3 text-sm font-normal outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/15";

export function fieldBorder(hasError: boolean) {
  return hasError ? "border-red-400" : "border-line";
}

/** Label + control + error message. The control is passed as children. */
export function Field({
  label,
  error,
  required,
  children,
  className,
}: {
  label: string;
  error?: string;
  required?: boolean;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <label className={cn("block text-sm font-semibold text-ink", className)}>
      {label}
      {required && <span className="text-red-700"> *</span>}
      {children}
      {error && <span className="mt-1 block text-xs font-medium text-red-700">{error}</span>}
    </label>
  );
}

/** Hidden spam trap. People never see it; bots that fill it are ignored by the API. */
export function HoneypotField() {
  return (
    <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
      <label>
        Fax
        <input name="fax" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
      </label>
    </div>
  );
}
