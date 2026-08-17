import Link from "next/link";
import Photo from "@/components/photo";
import { results, testimonials } from "@/lib/content";

export const metadata = {
  title: "Results",
  description: "Client transformations and testimonials.",
};

export default function Results() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-16">
      <h1 className="font-display text-5xl font-bold uppercase sm:text-6xl">Results</h1>
      <p className="mt-4 max-w-xl text-muted">
        Real clients, shared with their permission. Every photo pair is the same lighting, same
        angle, same time of day.
      </p>

      <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {results.map((r, i) => (
          <div key={i} className="fade-up">
            <div className="grid grid-cols-2 gap-px bg-line">
              <Photo label="Before" className="aspect-[3/4]" />
              <Photo label="After" className="aspect-[3/4]" />
            </div>
            <p className="mt-3 font-display text-xl font-bold uppercase">{r.name}</p>
            <p className="text-sm text-muted">{r.detail}</p>
          </div>
        ))}
      </div>

      <h2 className="mt-20 font-display text-3xl font-bold uppercase">In their words</h2>
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {testimonials.map((t, i) => (
          <blockquote key={i} className="border-l-2 border-accent bg-ink-soft p-7">
            <p className="text-muted">“{t.text}”</p>
            <footer className="mt-4 font-display text-lg font-bold uppercase">{t.name}</footer>
          </blockquote>
        ))}
      </div>

      <Link
        href="/contact"
        className="mt-16 inline-block bg-accent px-6 py-4 font-display text-lg font-bold uppercase tracking-wide text-ink"
      >
        Start your own
      </Link>
    </div>
  );
}
