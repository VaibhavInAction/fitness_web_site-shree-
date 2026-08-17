import Link from "next/link";
import { notFound } from "next/navigation";
import LeadForm from "@/components/lead-form";
import Photo from "@/components/photo";
import { services, site } from "@/lib/content";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return {};
  return {
    title: `${service.title} in ${site.city}`,
    description: service.summary,
  };
}

export default async function Service({ params }) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();

  return (
    <div className="mx-auto max-w-6xl px-5 py-16">
      <Link href="/services" className="text-sm text-muted hover:text-paper">
        ← All services
      </Link>

      <div className="mt-8 grid gap-10 md:grid-cols-2">
        <div>
          <h1 className="font-display text-5xl font-bold uppercase leading-none sm:text-6xl">
            {service.title}
          </h1>
          <p className="mt-5 text-lg text-muted">{service.summary}</p>

          <p className="mt-10 text-xs uppercase tracking-widest text-accent">Who it is for</p>
          <p className="mt-2 text-muted">{service.who}</p>

          <p className="mt-8 text-xs uppercase tracking-widest text-accent">What you get</p>
          <ul className="mt-2 space-y-2 text-muted">
            {service.gets.map((g) => (
              <li key={g} className="border-b border-line pb-2">
                {g}
              </li>
            ))}
          </ul>

          {service.note && <p className="mt-8 text-sm text-muted italic">{service.note}</p>}
        </div>

        <div>
          <Photo label={`${service.title} — real session photo`} className="aspect-[4/3]" />
          <div className="mt-8 border border-line p-7">
            <h2 className="font-display text-2xl font-bold uppercase">Book a free assessment</h2>
            <p className="mt-2 mb-5 text-sm text-muted">
              Thirty minutes, no obligation. Shrivatsa calls you back within 24 hours.
            </p>
            <LeadForm />
          </div>
        </div>
      </div>
    </div>
  );
}
