"use client";

import { useState } from "react";
import { getAttribution } from "@/lib/attribution";

const genericError = "We couldn't subscribe you right now. Please try again in a moment.";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (isSubmitting) return;
    setError(null);
    setIsSubscribed(false);
    setIsSubmitting(true);

    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email.trim(),
          website_fax_field: honeypot,
          attribution: getAttribution(),
        }),
      });
      const result = await res.json().catch(() => ({}));
      if (res.ok && result.accepted) {
        setIsSubscribed(true);
        setEmail("");
      } else {
        setError(result.error || genericError);
      }
    } catch {
      setError(genericError);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="relative">
      <div className="flex items-center gap-3">
        <input
          type="email"
          required
          maxLength={150}
          readOnly={isSubmitting}
          autoComplete="email"
          aria-label="Email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          className="w-full flex-1 rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none placeholder:text-muted focus:border-accent"
        />
        <button
          type="submit"
          disabled={isSubmitting}
          className="shrink-0 whitespace-nowrap rounded-xl bg-accent px-6 py-3 text-sm font-normal text-white transition-colors hover:bg-foreground disabled:cursor-wait disabled:opacity-70"
        >
          {isSubmitting ? "Subscribing…" : "Subscribe"}
        </button>
      </div>

      {/* Honeypot — hidden from people, filled by bots */}
      <input
        type="text"
        name="website_fax_field"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        value={honeypot}
        onChange={(e) => setHoneypot(e.target.value)}
        className="absolute left-[-9999px] h-0 w-0 opacity-0"
      />

      <div role="status">
        {isSubscribed && (
          <p className="mt-4 text-sm text-muted">
            Thank you. You&apos;re subscribed to Jam Space updates.
          </p>
        )}
      </div>

      {error && (
        <p role="alert" className="mt-4 rounded-lg bg-accent/10 px-4 py-3 text-sm text-accent">
          {error}
        </p>
      )}
    </form>
  );
}
