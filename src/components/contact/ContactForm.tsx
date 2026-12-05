"use client";

import { useState, type FormEvent } from "react";
import { Send } from "lucide-react";
import { Button } from "@/components/common/Button";
import { siteConfig } from "@/data/site";

const inputClass =
  "mt-1.5 h-11 w-full rounded-md border border-line bg-white px-3 text-sm outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/15";

/**
 * Temporary version: opens the visitor's email app with the message filled in.
 * Phase 5 replaces this with a server-side email send.
 */
export function ContactForm() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "");
    const company = String(data.get("company") ?? "");
    const email = String(data.get("email") ?? "");
    const message = String(data.get("message") ?? "");

    const subject = `Website enquiry from ${name}${company ? ` (${company})` : ""}`;
    const body = `${message}\n\nName: ${name}\nCompany: ${company}\nEmail: ${email}`;
    window.location.href = `mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-sm font-semibold text-ink">
          Full name *
          <input
            name="name"
            required
            autoComplete="name"
            className={inputClass}
          />
        </label>
        <label className="block text-sm font-semibold text-ink">
          Company
          <input
            name="company"
            autoComplete="organization"
            className={inputClass}
          />
        </label>
      </div>
      <label className="block text-sm font-semibold text-ink">
        Business email *
        <input
          name="email"
          type="email"
          required
          autoComplete="email"
          className={inputClass}
        />
      </label>
      <label className="block text-sm font-semibold text-ink">
        Message *
        <textarea
          name="message"
          required
          rows={5}
          className={`${inputClass} h-auto resize-y py-2.5`}
        />
      </label>
      <Button type="submit" size="lg">
        <Send className="size-4" aria-hidden />
        Send Message
      </Button>
      {sent && (
        <p className="text-sm text-muted">
          Your email app should now be open with the message ready. Press send
          there to reach us.
        </p>
      )}
    </form>
  );
}
