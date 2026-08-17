import Link from "next/link";
import LeadForm from "@/components/lead-form";
import Photo from "@/components/photo";
import { packages, philosophy, results, services, site, whatsappLink } from "@/lib/content";

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-2 md:py-24">
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-accent">
            {site.trainer} — Certified Personal Trainer
          </p>
          <h1 className="mt-4 font-display text-5xl font-bold uppercase leading-[0.95] sm:text-7xl">
            More than
            <br />
            muscle.
          </h1>
          <p className="mt-6 max-w-md text-lg text-muted">{site.intro}</p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/contact"
              className="bg-accent px-6 py-4 text-center font-display text-lg font-bold uppercase tracking-wide text-ink"
            >
              Book a free assessment
            </Link>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener"
              className="border border-line px-6 py-4 text-center font-display text-lg font-bold uppercase tracking-wide hover:border-accent"
            >
              WhatsApp
            </a>
          </div>

          <p className="mt-5 text-sm text-muted">
            First assessment is free — movement screen, measurements, and a plan.
          </p>
        </div>

        <Photo label="Hero photo — Shrivatsa coaching, real session" className="aspect-[4/5]" />
      </section>

      {/* Philosophy */}
      <section className="border-y border-line bg-ink-soft">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <h2 className="font-display text-3xl font-bold uppercase sm:text-4xl">
            How training works here
          </h2>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {philosophy.map((p, i) => (
              <div key={p.title} className="fade-up">
                <p className="font-display text-4xl font-bold text-accent">0{i + 1}</p>
                <h3 className="mt-2 font-display text-2xl font-bold uppercase">{p.title}</h3>
                <p className="mt-2 text-muted">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="mx-auto max-w-6xl px-5 py-16">
        <h2 className="font-display text-3xl font-bold uppercase sm:text-4xl">What I coach</h2>
        <div className="mt-10 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <Link
              key={s.slug}
              href={`/services/${s.slug}`}
              className="group bg-ink p-7 hover:bg-ink-soft"
            >
              <h3 className="font-display text-2xl font-bold uppercase group-hover:text-accent">
                {s.title}
              </h3>
              <p className="mt-2 text-sm text-muted">{s.summary}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Results */}
      <section className="border-y border-line bg-ink-soft">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <div className="flex items-end justify-between gap-4">
            <h2 className="font-display text-3xl font-bold uppercase sm:text-4xl">Results</h2>
            <Link href="/results" className="text-sm text-accent">
              See all →
            </Link>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {results.map((r, i) => (
              <div key={i} className="fade-up">
                <Photo label={`Before / after — ${r.name}`} className="aspect-square" />
                <p className="mt-3 font-display text-xl font-bold uppercase">{r.name}</p>
                <p className="text-sm text-muted">{r.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing teaser */}
      <section className="mx-auto max-w-6xl px-5 py-16">
        <h2 className="font-display text-3xl font-bold uppercase sm:text-4xl">Packages</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {packages.map((p) => (
            <div
              key={p.name}
              className={`border p-7 ${p.featured ? "border-accent" : "border-line"}`}
            >
              <p className="font-display text-2xl font-bold uppercase">{p.name}</p>
              <p className="mt-3 font-display text-4xl font-bold text-accent">{p.price}</p>
              <p className="text-sm text-muted">{p.per}</p>
              <p className="mt-4 text-sm">{p.sessions}</p>
            </div>
          ))}
        </div>
        <Link href="/pricing" className="mt-8 inline-block text-sm text-accent">
          Full comparison →
        </Link>
      </section>

      {/* Lead form */}
      <section id="book" className="border-t border-line bg-ink-soft">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-2">
          <div>
            <h2 className="font-display text-4xl font-bold uppercase leading-none sm:text-5xl">
              Start with a<br />
              <span className="text-accent">free assessment</span>
            </h2>
            <p className="mt-5 max-w-sm text-muted">
              Thirty minutes. Movement screen, measurements, and an honest answer on what it will
              take. No obligation to sign up.
            </p>
            <a href={`tel:+91${site.phone}`} className="mt-6 block font-display text-2xl font-bold">
              +91 {site.phone}
            </a>
          </div>
          <LeadForm />
        </div>
      </section>
    </>
  );
}
