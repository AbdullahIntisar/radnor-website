"use client";

import NextLink from "next/link";
import { useState, type BaseSyntheticEvent } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, ArrowRight, Check, CheckCircle2, ClipboardList, Loader2, Plus } from "lucide-react";
import { Button, ButtonLink } from "@/components/common/Button";
import { Field, HoneypotField, fieldBorder, inputClass } from "@/components/common/FormField";
import { ProductImage } from "@/components/media/ProductImage";
import { BUYER_TYPES, QUOTE_INTERESTS, TIMELINES } from "@/data/quote";
import { useHydrated, useQuote } from "@/hooks/useQuote";
import { quoteWhatsappMessage } from "@/lib/quotation";
import { cn } from "@/lib/utils";
import { customerSchema, type CustomerInput, type QuoteApiResponse } from "@/lib/validations";
import { whatsappUrl } from "@/lib/whatsapp";
import { QuantityInput } from "./QuantityInput";

type Status = "idle" | "submitting" | "success" | "error";
type Interest = (typeof QUOTE_INTERESTS)[number];

/** Quote page: editable product list + customer form, sent to POST /api/quote. */
export function QuoteRequestForm() {
  const hydrated = useHydrated();
  const { items, count, totalUnits, setQuantity, remove, clear } = useQuote();
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [interests, setInterests] = useState<Interest[]>(["Prices", "MOQ and lead time"]);
  // One id per quote: retries reuse it, so the server never sends the same quote twice.
  const [submissionId, setSubmissionId] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CustomerInput>({
    resolver: zodResolver(customerSchema),
    mode: "onTouched",
    defaultValues: { buyerType: "", timeline: "", consent: false },
  });

  const toggleInterest = (value: Interest) =>
    setInterests((list) => (list.includes(value) ? list.filter((v) => v !== value) : [...list, value]));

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
          customer: { ...customer, interests },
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
      <div className="rounded-lg border border-line px-6 py-14 text-center">
        <CheckCircle2 className="mx-auto size-12 text-green-700" aria-hidden />
        <h2 className="mt-4 text-2xl font-bold text-ink">Quote request sent</h2>
        <p className="mx-auto mt-3 max-w-md leading-relaxed text-muted">
          Thank you. Our sales team has your list and will reply by email with prices, lead time and shipping terms,
          usually within one working day.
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
    return <div className="h-[36rem] animate-pulse rounded-lg bg-surface" aria-hidden />;
  }

  const submitting = status === "submitting";

  return (
    <div className="space-y-8">
      {/* Products */}
      <section aria-labelledby="quote-products" className="rounded-lg border border-line">
        <div className="flex items-baseline justify-between border-b border-line px-5 py-4">
          <h2 id="quote-products" className="font-semibold text-ink">
            Products
          </h2>
          {count > 0 && (
            <p className="text-xs text-muted">
              {count} {count === 1 ? "product" : "products"} · {totalUnits.toLocaleString("en-US")} units
            </p>
          )}
        </div>

        {count === 0 ? (
          <div className="px-5 py-10 text-center">
            <ClipboardList className="mx-auto size-9 text-muted/60" aria-hidden />
            <p className="mt-3 font-semibold text-ink">Your quote list is empty</p>
            <p className="mt-1 text-sm text-muted">Add products from the catalogue to request a quotation.</p>
            <ButtonLink href="/products" className="mt-5">
              Browse Products
            </ButtonLink>
          </div>
        ) : (
          <>
            <ul className="divide-y divide-line px-5">
              {items.map((item) => (
                <li key={item.productId} className="flex items-center gap-4 py-4">
                  <NextLink
                    href={item.href}
                    className="relative hidden size-14 shrink-0 overflow-hidden rounded-md border border-line bg-surface sm:block"
                  >
                    <ProductImage src={item.image} alt={item.name} sizes="56px" className="p-1" />
                  </NextLink>
                  <div className="min-w-0 flex-1">
                    <NextLink href={item.href} className="text-sm font-semibold text-ink transition-colors hover:text-brand">
                      {item.name}
                    </NextLink>
                    <p className="text-xs text-muted">Item code {item.sku}</p>
                    <button
                      type="button"
                      onClick={() => remove(item.productId)}
                      className="mt-1 text-xs text-muted underline underline-offset-2 transition-colors hover:text-red-700"
                    >
                      Remove
                    </button>
                  </div>
                  <QuantityInput
                    size="sm"
                    label={`Quantity for ${item.name}`}
                    value={item.quantity}
                    onChange={(q) => setQuantity(item.productId, q)}
                  />
                </li>
              ))}
            </ul>
            <div className="border-t border-line px-5 py-3">
              <NextLink href="/products" className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:underline">
                <Plus className="size-4" aria-hidden />
                Browse products to add more
              </NextLink>
            </div>
          </>
        )}
      </section>

      {count > 0 && (
        <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
          {status === "error" && (
            <div role="alert" className="flex gap-3 rounded-md border border-red-200 bg-red-50 p-4 text-sm text-red-800">
              <AlertCircle className="mt-0.5 size-5 shrink-0" aria-hidden />
              <div>
                <p className="font-semibold">{errorMessage}</p>
                <p className="mt-1">
                  Your list has been kept. Press the button again to retry, or{" "}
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
            <Field label="Your name" required error={errors.fullName?.message}>
              <input {...register("fullName")} autoComplete="name" className={cn(inputClass, fieldBorder(!!errors.fullName))} />
            </Field>
            <Field label="Company" required error={errors.companyName?.message}>
              <input {...register("companyName")} autoComplete="organization" className={cn(inputClass, fieldBorder(!!errors.companyName))} />
            </Field>
            <Field label="Business email" required error={errors.email?.message}>
              <input {...register("email")} type="email" autoComplete="email" className={cn(inputClass, fieldBorder(!!errors.email))} />
            </Field>
            <Field label="Phone or WhatsApp" required error={errors.phone?.message}>
              <input {...register("phone")} type="tel" autoComplete="tel" placeholder="+971 50 123 4567" className={cn(inputClass, fieldBorder(!!errors.phone))} />
            </Field>
            <Field label="Country" required error={errors.country?.message}>
              <input {...register("country")} autoComplete="country-name" className={cn(inputClass, fieldBorder(!!errors.country))} />
            </Field>
            <Field label="You are" error={errors.buyerType?.message}>
              <select {...register("buyerType")} className={cn(inputClass, "border-line")}>
                <option value="">Choose (optional)</option>
                {BUYER_TYPES.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </Field>
            <Field label="Company website" error={errors.website?.message}>
              <input {...register("website")} type="url" autoComplete="url" placeholder="https://" className={cn(inputClass, fieldBorder(!!errors.website))} />
            </Field>
            <Field label="When do you need it?" error={errors.timeline?.message}>
              <select {...register("timeline")} className={cn(inputClass, "border-line")}>
                <option value="">Choose (optional)</option>
                {TIMELINES.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </Field>
          </div>

          <fieldset>
            <legend className="text-sm font-semibold text-ink">What should the quotation include?</legend>
            <div className="mt-2 flex flex-wrap gap-2">
              {QUOTE_INTERESTS.map((value) => {
                const on = interests.includes(value);
                return (
                  <button
                    key={value}
                    type="button"
                    aria-pressed={on}
                    onClick={() => toggleInterest(value)}
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors",
                      on ? "border-brand bg-brand text-white" : "border-line bg-white text-ink hover:border-brand hover:text-brand",
                    )}
                  >
                    {on && <Check className="size-3.5" aria-hidden />}
                    {value}
                  </button>
                );
              })}
            </div>
          </fieldset>

          <Field label="Notes" error={errors.message?.message}>
            <span className="mt-0.5 block text-xs font-normal text-muted">
              Sizes, packaging, branding, delivery country, or products not on the website.
            </span>
            <textarea
              {...register("message")}
              rows={5}
              className={cn(inputClass, "h-auto resize-y py-2.5", fieldBorder(!!errors.message))}
            />
          </Field>

          <HoneypotField />

          <div>
            <label className="flex items-start gap-3 text-sm text-muted">
              <input {...register("consent")} type="checkbox" className="mt-0.5 size-4 shrink-0 accent-brand" />
              <span>
                I agree that RADNOR stores my details to reply to this request, as described in the{" "}
                <NextLink href="/privacy-policy" className="font-semibold text-brand underline underline-offset-2">
                  privacy policy
                </NextLink>
                .
              </span>
            </label>
            {errors.consent && <p className="mt-1 text-xs font-medium text-red-700">{errors.consent.message}</p>}
          </div>

          <div className="flex flex-col gap-3 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-muted">We usually reply within one working day.</p>
            <Button type="submit" size="lg" disabled={submitting}>
              {submitting ? <Loader2 className="size-4 animate-spin" aria-hidden /> : null}
              {submitting ? "Sending…" : "Send quote request"}
              {!submitting && <ArrowRight className="size-4" aria-hidden />}
            </Button>
          </div>
        </form>
      )}
    </div>
  );
}
