"use client";

import { useState } from "react";
import { Loader2, Mail, Send } from "lucide-react";
import { profile } from "@/data/portfolio";
import { contactSchema } from "@/lib/contact-schema";
import SectionHeading from "./SectionHeading";

type Status =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "sent" }
  | { kind: "fallback" }
  | { kind: "error"; message: string };

type FieldErrors = Partial<Record<"name" | "email" | "message", string>>;

const inputCls =
  "w-full rounded-md border border-line bg-surface px-3 py-2 text-sm text-fg placeholder:text-muted";

function mailtoHref(name: string, message: string) {
  const subject = encodeURIComponent(`Portfolio message from ${name || "a visitor"}`);
  const body = encodeURIComponent(`${message}\n\n— ${name}`);
  return `mailto:${profile.links.email}?subject=${subject}&body=${body}`;
}

export default function Contact() {
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [fallbackHref, setFallbackHref] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;

    const parsed = contactSchema.safeParse(data);
    if (!parsed.success) {
      const next: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof FieldErrors;
        if (key in { name: 1, email: 1, message: 1 } && !next[key]) next[key] = issue.message;
      }
      setErrors(next);
      setStatus({ kind: "idle" });
      return;
    }
    setErrors({});
    setStatus({ kind: "sending" });

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const json = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        fallback?: boolean;
        error?: string;
        fields?: FieldErrors;
      };
      if (res.ok && json.ok) {
        form.reset();
        setStatus({ kind: "sent" });
      } else if (json.fallback) {
        const href = mailtoHref(parsed.data.name, parsed.data.message);
        setFallbackHref(href);
        setStatus({ kind: "fallback" });
        window.location.href = href;
      } else {
        if (json.fields) setErrors(json.fields);
        setStatus({ kind: "error", message: json.error ?? "Something went wrong. Please try again." });
      }
    } catch {
      setStatus({ kind: "error", message: "Network error. Please try again or email directly." });
    }
  }

  return (
    <section id="contact" aria-labelledby="contact-title" className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <SectionHeading index="05" title="Get in Touch" id="contact-title" />
      <div className="grid gap-8 md:grid-cols-5">
        <div className="md:col-span-2">
          <p className="text-sm leading-relaxed text-muted">
            Open to research collaborations, engineering internships, and conversations about explainable AI and
            resilient data systems.
          </p>
          <a
            href={`mailto:${profile.links.email}`}
            className="mt-4 inline-flex items-center gap-2 font-mono text-sm text-accent hover:underline"
          >
            <Mail size={15} aria-hidden /> {profile.links.email}
          </a>
        </div>

        <form onSubmit={onSubmit} noValidate className="space-y-4 md:col-span-3">
          {/* Honeypot: hidden from users and assistive tech */}
          <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
            <label>
              Website
              <input type="text" name="website" tabIndex={-1} autoComplete="off" defaultValue="" />
            </label>
          </div>

          <div>
            <label htmlFor="c-name" className="mb-1 block text-sm font-medium">
              Name
            </label>
            <input
              id="c-name"
              name="name"
              autoComplete="name"
              required
              aria-invalid={!!errors.name}
              aria-describedby={errors.name ? "c-name-err" : undefined}
              className={inputCls}
            />
            {errors.name && (
              <p id="c-name-err" className="mt-1 text-xs text-red-600 dark:text-red-400">
                {errors.name}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="c-email" className="mb-1 block text-sm font-medium">
              Email
            </label>
            <input
              id="c-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? "c-email-err" : undefined}
              className={inputCls}
            />
            {errors.email && (
              <p id="c-email-err" className="mt-1 text-xs text-red-600 dark:text-red-400">
                {errors.email}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="c-message" className="mb-1 block text-sm font-medium">
              Message
            </label>
            <textarea
              id="c-message"
              name="message"
              rows={5}
              required
              aria-invalid={!!errors.message}
              aria-describedby={errors.message ? "c-message-err" : undefined}
              className={inputCls}
            />
            {errors.message && (
              <p id="c-message-err" className="mt-1 text-xs text-red-600 dark:text-red-400">
                {errors.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={status.kind === "sending"}
            className="inline-flex h-10 items-center gap-2 rounded-md bg-accent px-4 text-sm font-medium text-accent-fg transition-opacity hover:opacity-90 disabled:opacity-60"
          >
            {status.kind === "sending" ? (
              <Loader2 size={16} aria-hidden className="animate-spin" />
            ) : (
              <Send size={16} aria-hidden />
            )}
            {status.kind === "sending" ? "Sending…" : "Send message"}
          </button>

          <div role="status" aria-live="polite" className="text-sm">
            {status.kind === "sent" && (
              <p className="text-accent">Thanks! Your message was sent. I&apos;ll reply soon.</p>
            )}
            {status.kind === "fallback" && (
              <p className="text-muted">
                Direct sending isn&apos;t enabled, so your email app should open.{" "}
                <a href={fallbackHref} className="text-accent underline">
                  Open it again
                </a>
                .
              </p>
            )}
            {status.kind === "error" && (
              <p className="text-red-600 dark:text-red-400">{status.message}</p>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
