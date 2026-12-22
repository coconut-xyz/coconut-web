"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "ok" | "error">("idle");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (!valid) {
      setStatus("error");
      return;
    }
    setStatus("ok");
    setEmail("");
  }

  return (
    <div className="mx-auto max-w-xl text-center">
      <p className="text-label text-white">Stay connected</p>
      <p className="mt-3 text-[13px] leading-relaxed text-white/60">
        Sign up for Coconut updates to receive information about new arrivals,
        future events and specials.
      </p>
      {status === "ok" ? (
        <p className="mt-6 text-[13px] text-white">
          You are on the list. Watch{" "}
          <a href="mailto:info@coc0nut.com" className="underline">
            info@coc0nut.com
          </a>{" "}
          for Coconut notes.
        </p>
      ) : (
        <form onSubmit={onSubmit} className="mt-6">
          <label className="sr-only" htmlFor="newsletter-email">
            Email address
          </label>
          <input
            id="newsletter-email"
            type="email"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              setStatus("idle");
            }}
            placeholder="Email address"
            className="h-11 w-full border border-white/30 bg-transparent px-4 text-[13px] text-white outline-none placeholder:text-white/40 focus:border-white"
            autoComplete="email"
            required
          />
          <button
            type="submit"
            className="mt-3 inline-flex h-11 w-full items-center justify-center border border-white bg-transparent text-[13px] uppercase tracking-[0.05em] text-white hover:bg-white hover:text-ink"
          >
            Subscribe
          </button>
        </form>
      )}
      {status === "error" ? (
        <p className="mt-3 text-[13px] text-white/70">Enter a valid email address.</p>
      ) : null}
      <p className="mt-4 text-[12px] text-white/50">
        Read our{" "}
        <Link href="/privacy" className="underline underline-offset-2">
          Privacy Policy
        </Link>
        .
      </p>
    </div>
  );
}
