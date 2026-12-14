"use client";

import NextLink from "next/link";
import { useState, type BaseSyntheticEvent } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, CheckCircle2, Loader2, Paperclip, Send, X } from "lucide-react";
import { Button } from "@/components/common/Button";
import { Field, HoneypotField, fieldBorder, inputClass } from "@/components/common/FormField";
import { cn } from "@/lib/utils";
import {
  ATTACHMENT_ACCEPT,
  checkAttachment,
  contactSchema,
  type ApiResponse,
  type AttachmentInput,
  type ContactInput,
} from "@/lib/validations";
import { whatsappUrl } from "@/lib/whatsapp";

type Status = "idle" | "submitting" | "success" | "error";

/** Reads a file as base64 without the "data:…;base64," prefix. */
function readAsBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result).split(",")[1] ?? "");
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}

function formatSize(bytes: number) {
  return bytes < 1024 * 1024 ? `${Math.max(1, Math.round(bytes / 1024))} KB` : `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}

/** Contact form: sends through POST /api/contact (Resend) to the same inbox as quotes. */
export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  // Reused on retry so a slow network can't produce two emails for one message.
  const [submissionId, setSubmissionId] = useState<string | null>(null);
  // Optional drawing or photo for custom orders. Kept outside react-hook-form.
  const [file, setFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState("");
  const [fileInputKey, setFileInputKey] = useState(0);

  const clearFile = () => {
    setFile(null);
    setFileError("");
    setFileInputKey((k) => k + 1);
  };

  const onFileChange = (picked: File | undefined) => {
    if (!picked) return clearFile();
    const problem = checkAttachment(picked);
    if (problem) {
      setFile(null);
      setFileError(problem);
      setFileInputKey((k) => k + 1);
      return;
    }
    setFileError("");
    setFile(picked);
  };

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    mode: "onTouched",
  });

  async function onSubmit(contact: ContactInput, event?: BaseSyntheticEvent) {
    if (status === "submitting") return;
    setStatus("submitting");
    setErrorMessage("");

    const id = submissionId ?? crypto.randomUUID();
    if (!submissionId) setSubmissionId(id);
    const form = event?.target instanceof HTMLFormElement ? event.target : null;
    const fax = form ? String(new FormData(form).get("fax") ?? "") : "";

    try {
      const attachment: AttachmentInput | undefined = file
        ? { filename: file.name, content: await readAsBase64(file) }
        : undefined;
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ contact, attachment, submissionId: id, fax }),
      });
      const data = (await res.json().catch(() => null)) as ApiResponse | null;

      if (res.ok && data?.success) {
        reset();
        clearFile();
        setSubmissionId(null); // a new message gets a new id
        setStatus("success");
        return;
      }
      setErrorMessage(data?.message ?? "We could not send your message. Please try again.");
      setStatus("error");
    } catch {
      setErrorMessage("Network problem. Check your connection and try again.");
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="py-10 text-center">
        <CheckCircle2 className="mx-auto size-12 text-green-700" aria-hidden />
        <h3 className="mt-4 text-xl font-bold text-ink">Message sent</h3>
        <p className="mt-3 leading-relaxed text-muted">
          Thank you for contacting RADNOR. We usually reply within one business day.
        </p>
        <Button variant="outline" className="mt-6" onClick={() => setStatus("idle")}>
          Send another message
        </Button>
      </div>
    );
  }

  const submitting = status === "submitting";

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      {status === "error" && (
        <div role="alert" className="flex gap-3 rounded-md border border-red-200 bg-red-50 p-4 text-sm text-red-800">
          <AlertCircle className="mt-0.5 size-5 shrink-0" aria-hidden />
          <div>
            <p className="font-semibold">{errorMessage}</p>
            <p className="mt-1">
              Your message is still in the form. Press the button again to retry, or{" "}
              <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="font-semibold underline">
                message us on WhatsApp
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
        <Field label="Company" error={errors.companyName?.message}>
          <input {...register("companyName")} autoComplete="organization" className={cn(inputClass, fieldBorder(!!errors.companyName))} />
        </Field>
        <Field label="Email" required error={errors.email?.message}>
          <input {...register("email")} type="email" autoComplete="email" className={cn(inputClass, fieldBorder(!!errors.email))} />
        </Field>
        <Field label="Phone / WhatsApp" error={errors.phone?.message}>
          <input {...register("phone")} type="tel" autoComplete="tel" placeholder="+971 50 123 4567" className={cn(inputClass, fieldBorder(!!errors.phone))} />
        </Field>
      </div>

      <Field label="Country" error={errors.country?.message}>
        <input {...register("country")} autoComplete="country-name" className={cn(inputClass, fieldBorder(!!errors.country))} />
      </Field>

      <Field label="Message" required error={errors.message?.message}>
        <textarea
          {...register("message")}
          rows={6}
          placeholder="Tell us what you need: products, quantities, a custom design, OEM or private label…"
          className={cn(inputClass, "h-auto resize-y py-2.5", fieldBorder(!!errors.message))}
        />
      </Field>

      <div>
        <p className="text-sm font-semibold text-ink">
          Drawing or photo <span className="font-normal text-muted">(optional)</span>
        </p>
        <p className="mt-0.5 text-xs text-muted">For custom instruments: PDF, JPG, PNG, WEBP, DWG or DXF, up to 3 MB.</p>
        {file ? (
          <div className="mt-2 flex items-center gap-3 rounded-md border border-line bg-surface px-3 py-2.5 text-sm">
            <Paperclip className="size-4 shrink-0 text-brand" aria-hidden />
            <span className="min-w-0 flex-1 truncate font-medium text-ink">{file.name}</span>
            <span className="shrink-0 text-xs text-muted">{formatSize(file.size)}</span>
            <button
              type="button"
              onClick={clearFile}
              aria-label="Remove attachment"
              className="inline-flex size-7 items-center justify-center rounded-full text-muted hover:bg-line/60 hover:text-ink"
            >
              <X className="size-4" aria-hidden />
            </button>
          </div>
        ) : (
          <label className="mt-2 flex cursor-pointer items-center justify-center gap-2 rounded-md border border-dashed border-line bg-white px-4 py-4 text-sm font-semibold text-brand transition-colors hover:border-brand hover:bg-surface">
            <Paperclip className="size-4" aria-hidden />
            Attach a file
            <input
              key={fileInputKey}
              type="file"
              accept={ATTACHMENT_ACCEPT}
              onChange={(e) => onFileChange(e.target.files?.[0])}
              className="sr-only"
            />
          </label>
        )}
        {fileError && <p className="mt-1 text-xs font-medium text-red-700">{fileError}</p>}
      </div>

      <HoneypotField />

      <Button type="submit" size="lg" disabled={submitting} className="w-full sm:w-auto">
        {submitting ? <Loader2 className="size-4 animate-spin" aria-hidden /> : <Send className="size-4" aria-hidden />}
        {submitting ? "Sending…" : "Send Message"}
      </Button>
      <p className="text-xs text-muted">
        By sending you agree to be contacted about your enquiry. See our{" "}
        <NextLink href="/privacy-policy" className="underline">
          privacy policy
        </NextLink>
        .
      </p>
    </form>
  );
}
