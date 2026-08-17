import Link from "next/link";
import { packages } from "@/lib/content";

export const metadata = {
  title: "Pricing",
  description: "Personal training packages. First assessment is free.",
};

export default function Pricing() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-16">
      <h1 className="font-display text-5xl font-bold uppercase sm:text-6xl">Packages</h1>
      <p className="mt-4 max-w-xl text-muted">
        Every package starts with a free assessment. No joining fee, no lock-in beyond the package
        you buy.
      </p>

      <div className="mt-14 grid gap-6 md:grid-cols-3">
        {packages.map((p) => (
          <div
            key={p.name}
            className={`flex flex-col border p-7 ${
              p.featured ? "border-accent bg-ink-soft" : "border-line"
            }`}
          >
            {p.featured && (
              <p className="mb-3 text-xs uppercase tracking-widest text-accent">Most popular</p>
            )}
            <h2 className="font-display text-3xl font-bold uppercase">{p.name}</h2>
            <p className="mt-4 font-display text-5xl font-bold text-accent">{p.price}</p>
            <p className="text-sm text-muted">{p.per}</p>
            <p className="mt-5 border-y border-line py-3 font-display text-xl font-bold uppercase">
              {p.sessions}
            </p>

            <ul className="mt-5 flex-1 space-y-2 text-sm">
              {p.features.map((f) => (
                <li key={f}>
                  <span className="text-accent">✓</span> {f}
                </li>
              ))}
              {p.excluded.map((f) => (
                <li key={f} className="text-muted line-through">
                  <span>—</span> {f}
                </li>
              ))}
            </ul>

            <Link
              href="/contact"
              className={`mt-7 py-3 text-center font-display text-lg font-bold uppercase ${
                p.featured ? "bg-accent text-ink" : "border border-line hover:border-accent"
              }`}
            >
              Get started
            </Link>
          </div>
        ))}
      </div>

      <p className="mt-10 text-sm text-muted">
        Payment by UPI, bank transfer or cash. Packages are valid for the stated duration.
        Cancellation and no-show policy is in the{" "}
        <Link href="/terms" className="text-accent">
          terms
        </Link>
        .
      </p>
    </div>
  );
}
