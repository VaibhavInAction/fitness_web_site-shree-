"use client";

import { useState } from "react";
import { goals, site, times, whatsappLink } from "@/lib/content";

const field =
  "w-full border border-line bg-ink px-4 py-3 text-paper outline-none focus:border-accent";

export default function LeadForm() {
  const [state, setState] = useState("idle"); // idle | sending | done | error

  async function submit(e) {
    e.preventDefault();
    setState("sending");

    const data = Object.fromEntries(new FormData(e.target));
    data.source = new URLSearchParams(window.location.search).get("src") || "website";

    const res = await fetch("/api/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    }).catch(() => null);

    setState(res?.ok ? "done" : "error");
  }

  if (state === "done") {
    return (
      <div className="border border-accent p-8">
        <p className="font-display text-3xl font-bold uppercase text-accent">Got it.</p>
        <p className="mt-3 text-muted">
          Shrivatsa will call you within 24 hours to book your free assessment. If it is urgent,
          message him on WhatsApp.
        </p>
        <a
          href={whatsappLink()}
          target="_blank"
          rel="noopener"
          className="mt-5 inline-block border border-line px-5 py-3 text-sm hover:border-accent"
        >
          Open WhatsApp
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-3">
      <input name="name" required placeholder="Your name" className={field} />
      <input
        name="phone"
        required
        type="tel"
        inputMode="numeric"
        pattern="[0-9+\s]{10,15}"
        placeholder="Phone number"
        className={field}
      />
      <select name="goal" required defaultValue="" className={field}>
        <option value="" disabled>
          What is your goal?
        </option>
        {goals.map((g) => (
          <option key={g}>{g}</option>
        ))}
      </select>
      <select name="preferred_time" required defaultValue="" className={field}>
        <option value="" disabled>
          Preferred training time
        </option>
        {times.map((t) => (
          <option key={t}>{t}</option>
        ))}
      </select>

      <button
        disabled={state === "sending"}
        className="w-full bg-accent px-5 py-4 font-display text-lg font-bold uppercase tracking-wide text-ink disabled:opacity-60"
      >
        {state === "sending" ? "Sending…" : "Book my free assessment"}
      </button>

      {state === "error" && (
        <p className="text-sm text-red-400">
          That did not send. Call{" "}
          <a href={`tel:+91${site.phone}`} className="underline">
            +91 {site.phone}
          </a>{" "}
          or{" "}
          <a href={whatsappLink()} className="underline">
            message on WhatsApp
          </a>
          .
        </p>
      )}

      <p className="text-xs text-muted">
        No spam. Your number is used to book your assessment and nothing else.
      </p>
    </form>
  );
}
