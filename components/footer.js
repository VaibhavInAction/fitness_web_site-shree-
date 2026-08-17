import Link from "next/link";
import { services, site } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-ink-soft">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:grid-cols-2 md:grid-cols-4">
        <div>
          <p className="font-display text-xl font-bold tracking-widest uppercase">
            Physique<span className="text-accent">Lab</span>
          </p>
          <p className="mt-3 text-sm text-muted">{site.trainer}</p>
          <p className="text-sm text-muted">Certified Personal Trainer</p>
        </div>

        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest">Services</p>
          {services.map((s) => (
            <Link
              key={s.slug}
              href={`/services/${s.slug}`}
              className="block py-1 text-sm text-muted hover:text-paper"
            >
              {s.title}
            </Link>
          ))}
        </div>

        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest">Contact</p>
          <a href={`tel:+91${site.phone}`} className="block py-1 text-sm text-muted hover:text-paper">
            +91 {site.phone}
          </a>
          <a href={site.instagram} className="block py-1 text-sm text-muted hover:text-paper">
            Instagram
          </a>
          <a href={site.mapsUrl} className="block py-1 text-sm text-muted hover:text-paper">
            {site.address}
          </a>
        </div>

        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest">Legal</p>
          <Link href="/privacy" className="block py-1 text-sm text-muted hover:text-paper">
            Privacy policy
          </Link>
          <Link href="/terms" className="block py-1 text-sm text-muted hover:text-paper">
            Terms & cancellation
          </Link>
        </div>
      </div>

      <div className="border-t border-line px-5 py-6 text-center text-xs text-muted">
        <p>
          Training and rehabilitation services are not a substitute for medical treatment. Consult
          your physician before beginning any exercise program.
        </p>
        <p className="mt-2">
          © {new Date().getFullYear()} {site.name}
        </p>
      </div>
    </footer>
  );
}
