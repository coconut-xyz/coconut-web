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
    <div>
      <p className="text-label">Stay connected</p>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-white/80">
        Sign up for Coconut updates on new arrivals, membership, and company
        news. Read our{" "}
        <Link href="/privacy" className="underline underline-offset-2">
          Privacy Policy
        </Link>
        .
      </p>
      {status === "ok" ? (
        <p className="mt-6 text-sm text-white">
          You are on the list. Watch {""}
          <a href="mailto:info@coc0nut.com" className="underline">
            info@coc0nut.com
          </a>{" "}
          for Coconut notes.
        </p>
      ) : (
        <form onSubmit={onSubmit} className="mt-6 flex max-w-md flex-col gap-3 sm:flex-row">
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
            className="h-11 flex-1 border border-white/25 bg-transparent px-4 text-sm text-white outline-none placeholder:text-white/40 focus:border-white"
            autoComplete="email"
            required
          />
          <button
            type="submit"
            className="h-11 bg-white px-6 text-label text-black hover:bg-white/90"
          >
            Sign up
          </button>
        </form>
      )}
      {status === "error" ? (
        <p className="mt-3 text-sm text-white/70">Enter a valid email address.</p>
      ) : null}
    </div>
  );
}
