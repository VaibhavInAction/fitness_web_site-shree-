import Link from "next/link";
import Photo from "@/components/photo";
import { bio, certifications, philosophy, site } from "@/lib/content";

export const metadata = {
  title: "About",
  description: `${site.trainer}, certified personal trainer. Assessment-led coaching.`,
};

export default function About() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-16">
      <div className="grid gap-10 md:grid-cols-2">
        <div>
          <h1 className="font-display text-5xl font-bold uppercase leading-none sm:text-6xl">
            {site.trainer}
          </h1>
          <p className="mt-3 text-sm uppercase tracking-[0.2em] text-accent">
            Certified Personal Trainer
          </p>
          {bio.map((p, i) => (
            <p key={i} className="mt-5 text-muted">
              {p}
            </p>
          ))}
        </div>
        <Photo label="Portrait — Shrivatsa, gym setting" className="aspect-[4/5]" />
      </div>

      <h2 className="mt-20 font-display text-3xl font-bold uppercase">Certifications</h2>
      <div className="mt-6 grid gap-px bg-line sm:grid-cols-2">
        {certifications.map((c, i) => (
          <div key={i} className="bg-ink p-6">
            <p className="font-display text-xl font-bold uppercase">{c.name}</p>
            <p className="text-sm text-muted">
              {c.body} · {c.year}
            </p>
          </div>
        ))}
      </div>

      <h2 className="mt-20 font-display text-3xl font-bold uppercase">Training philosophy</h2>
      <div className="mt-6 grid gap-8 md:grid-cols-3">
        {philosophy.map((p) => (
          <div key={p.title}>
            <h3 className="font-display text-2xl font-bold uppercase text-accent">{p.title}</h3>
            <p className="mt-2 text-muted">{p.body}</p>
          </div>
        ))}
      </div>

      <Link
        href="/contact"
        className="mt-16 inline-block bg-accent px-6 py-4 font-display text-lg font-bold uppercase tracking-wide text-ink"
      >
        Book a free assessment
      </Link>
    </div>
  );
}
