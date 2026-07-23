"use client";

import { useActionState } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { subscribeToNewsletter } from "@/lib/actions/newsletter";
import { initialActionState } from "@/lib/validations";

export function NewsletterForm() {
  const [state, formAction, pending] = useActionState(
    subscribeToNewsletter,
    initialActionState,
  );

  if (state.ok) {
    return (
      <p
        className="flex items-center justify-center gap-2 py-2 text-sm text-profit"
        role="status"
      >
        <CheckCircle2 className="size-4" aria-hidden />
        {state.message}
      </p>
    );
  }

  return (
    <form action={formAction} className="mx-auto w-full max-w-md">
      <div className="flex flex-col gap-3 sm:flex-row">
        <label htmlFor="newsletter-email" className="sr-only">
          Email address
        </label>
        <Input
          id="newsletter-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="you@example.com"
          aria-describedby={state.message ? "newsletter-error" : undefined}
          className="flex-1"
        />
        {/* Honeypot — hidden from real users, catches naive bots. */}
        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="hidden"
        />
        <Button type="submit" disabled={pending}>
          {pending && <Loader2 className="size-4 animate-spin" aria-hidden />}
          Subscribe
        </Button>
      </div>
      {state.message && (
        <p id="newsletter-error" className="mt-2 text-sm text-loss" role="alert">
          {state.message}
        </p>
      )}
      <p className="mt-3 text-xs text-muted-foreground/70">
        One email a week. No signals, no spam — unsubscribe anytime.
      </p>
    </form>
  );
}
