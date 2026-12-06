"use client";

import NextLink from "next/link";
import { useState, type BaseSyntheticEvent } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, CheckCircle2, ClipboardList, Loader2, MessageCircle, Send } from "lucide-react";
import { Button, ButtonLink } from "@/components/common/Button";
import { EmptyState } from "@/components/common/EmptyState";
import { Field, HoneypotField, fieldBorder, inputClass } from "@/components/common/FormField";
import { useHydrated, useQuote } from "@/hooks/useQuote";
import { quoteWhatsappMessage } from "@/lib/quotation";
import { cn } from "@/lib/utils";
import { customerSchema, type CustomerInput, type QuoteApiResponse } from "@/lib/validations";
import { whatsappUrl } from "@/lib/whatsapp";

type Status = "idle" | "submitting" | "success" | "error";

export function QuoteRequestForm() {
  const hydrated = useHydrated();
  const { items, count, totalUnits, clear } = useQuote();
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  // One id per quote: retries reuse it, so the server never sends the same quote twice.
  const [submissionId, setSubmissionId] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CustomerInput>({
    resolver: zodResolver(customerSchema),
    mode: "onTouched",
  });

  async function onSubmit(customer: CustomerInput, event?: BaseSyntheticEvent) {
    if (status === "submitting") return;
    setStatus("submitting");
    setErrorMessage("");

    const id = submissionId ?? crypto.randomUUID();
    if (!submissionId) setSubmissionId(id);
    const form = event?.target instanceof HTMLFormElement ? event.target : null;
    const fax = form ? String(new FormData(form).get("fax") ?? "") : "";

    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer,
          items: items.map((i) => ({ productId: i.productId, quantity: i.quantity })),
          submissionId: id,
          fax,
        }),
      });
      const data = (await res.json().catch(() => null)) as QuoteApiResponse | null;

      if (res.ok && data?.success) {
        clear(); // only after the server confirmed the email was sent
        setStatus("success");
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      setErrorMessage(data?.message ?? "We could not submit your request. Please try again.");
      setStatus("error");
    } catch {
      setErrorMessage("Network problem. Check your connection and try again.");
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="mx-auto max-w-xl rounded-lg border border-line px-6 py-14 text-center">
        <CheckCircle2 className="mx-auto size-12 text-green-700" aria-hidden />
        <h2 className="mt-4 text-2xl font-bold text-ink">Quotation request sent</h2>
        <p className="mt-3 leading-relaxed text-muted">
          Thank you. Our sales team has received your request and will reply by email with prices and lead
          times, usually within one business day.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/products">Continue Browsing</ButtonLink>
          <ButtonLink href="/" variant="outline">
            Back to Home
          </ButtonLink>
        </div>
      </div>
    );
  }

  if (!hydrated) {
    return <div className="h-96 animate-pulse rounded-lg bg-surface" aria-hidden />;
  }

  if (count === 0) {
    return (
      <EmptyState
        icon={ClipboardList}
        title="Your quote list is empty"
        text="Add products to your quote list first, then come back here to send your request."
        action={<ButtonLink href="/products">Browse Products</ButtonLink>}
      />
    );
  }

  const submitting = status === "submitting";

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_22rem]">
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
        {status === "error" && (
          <div role="alert" className="flex gap-3 rounded-md border border-red-200 bg-red-50 p-4 text-sm text-red-800">
            <AlertCircle className="mt-0.5 size-5 shrink-0" aria-hidden />
            <div>
              <p className="font-semibold">{errorMessage}</p>
              <p className="mt-1">
                Your quote list has been kept. Press the button again to retry, or{" "}
                <a
                  href={whatsappUrl(quoteWhatsappMessage(items))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold underline"
                >
                  send it on WhatsApp
                </a>
                .
              </p>
            </div>
          </div>
        )}

        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Full name" required error={errors.fullName?.message}>
            <input {...register("fullName")} autoComplete="name" className={cn(inputClass, fieldBorder(!!errors.fullName))} />
          </Field>
          <Field label="Company name" required error={errors.companyName?.message}>
            <input {...register("companyName")} autoComplete="organization" className={cn(inputClass, fieldBorder(!!errors.companyName))} />
          </Field>
          <Field label="Business email" required error={errors.email?.message}>
            <input {...register("email")} type="email" autoComplete="email" className={cn(inputClass, fieldBorder(!!errors.email))} />
          </Field>
          <Field label="Phone / WhatsApp" required error={errors.phone?.message}>
            <input {...register("phone")} type="tel" autoComplete="tel" placeholder="+971 50 123 4567" className={cn(inputClass, fieldBorder(!!errors.phone))} />
          </Field>
          <Field label="Country" required error={errors.country?.message}>
            <input {...register("country")} autoComplete="country-name" className={cn(inputClass, fieldBorder(!!errors.country))} />
          </Field>
          <Field label="Company website" error={errors.website?.message}>
            <input {...register("website")} type="url" autoComplete="url" placeholder="https://" className={cn(inputClass, fieldBorder(!!errors.website))} />
          </Field>
        </div>

        <Field label="Additional requirements" error={errors.message?.message}>
          <textarea
            {...register("message")}
            rows={5}
            placeholder="Packaging, branding, delivery country, target dates…"
            className={cn(inputClass, "h-auto resize-y py-2.5", fieldBorder(!!errors.message))}
          />
        </Field>

        <HoneypotField />

        <Button type="submit" size="lg" disabled={submitting} className="w-full sm:w-auto">
          {submitting ? <Loader2 className="size-4 animate-spin" aria-hidden /> : <Send className="size-4" aria-hidden />}
          {submitting ? "Sending…" : "Submit Quotation Request"}
        </Button>
        <p className="text-xs text-muted">
          By submitting you agree to be contacted about this request. See our{" "}
          <NextLink href="/privacy-policy" className="underline">
            privacy policy
          </NextLink>
          .
        </p>
      </form>

      {/* Summary of what will be sent */}
      <aside className="h-fit rounded-lg border border-line bg-surface p-6 lg:sticky lg:top-28">
        <div className="flex items-center justify-between">
          <h2 className="font-semibold text-ink">Your quote list</h2>
          <NextLink href="/quote" className="text-sm font-semibold text-brand hover:underline">
            Edit
          </NextLink>
        </div>
        <ul className="mt-4 max-h-80 divide-y divide-line overflow-y-auto text-sm">
          {items.map((item) => (
            <li key={item.productId} className="flex justify-between gap-3 py-2.5">
              <span className="min-w-0">
                <span className="block truncate font-medium text-ink">{item.name}</span>
                <span className="text-xs text-muted">SKU: {item.sku}</span>
              </span>
              <span className="shrink-0 font-semibold text-ink">× {item.quantity.toLocaleString("en-US")}</span>
            </li>
          ))}
        </ul>
        <p className="mt-4 border-t border-line pt-4 text-sm text-muted">
          {count} {count === 1 ? "product" : "products"} · {totalUnits.toLocaleString("en-US")} units
        </p>
        <a
          href={whatsappUrl(quoteWhatsappMessage(items))}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#128C7E] hover:underline"
        >
          <MessageCircle className="size-4" aria-hidden />
          Prefer WhatsApp? Send the list there
        </a>
      </aside>
    </div>
  );
}
