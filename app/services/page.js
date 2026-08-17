import Link from "next/link";
import { services } from "@/lib/content";

export const metadata = {
  title: "Services",
  description: "Personal training, strength & conditioning, fat loss, rehabilitation, mobility and lifestyle coaching.",
};

export default function Services() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-16">
      <h1 className="font-display text-5xl font-bold uppercase sm:text-6xl">Services</h1>
      <p className="mt-4 max-w-xl text-muted">
        Six ways to train. Which one you need is decided at the assessment, not before it.
      </p>

      <div className="mt-14 space-y-px bg-line">
        {services.map((s) => (
          <div key={s.slug} className="bg-ink py-10">
            <div className="grid gap-6 md:grid-cols-3">
              <div>
                <h2 className="font-display text-3xl font-bold uppercase">{s.title}</h2>
                <p className="mt-2 text-sm text-muted">{s.summary}</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-accent">Who it is for</p>
                <p className="mt-2 text-sm text-muted">{s.who}</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-accent">What you get</p>
                <ul className="mt-2 space-y-1 text-sm text-muted">
                  {s.gets.map((g) => (
                    <li key={g}>— {g}</li>
                  ))}
                </ul>
                <Link href={`/services/${s.slug}`} className="mt-4 inline-block text-sm text-accent">
                  More →
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
