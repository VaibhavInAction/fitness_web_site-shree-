import LeadForm from "@/components/lead-form";
import { site, whatsappLink } from "@/lib/content";

export const metadata = {
  title: "Book a free assessment",
  description: `Book a free fitness assessment with ${site.trainer} in ${site.city}.`,
};

export default function Contact() {
  return (
    <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 md:grid-cols-2">
      <div>
        <h1 className="font-display text-5xl font-bold uppercase leading-none sm:text-6xl">
          Book your
          <br />
          <span className="text-accent">free assessment</span>
        </h1>
        <p className="mt-5 max-w-md text-muted">
          Thirty minutes. Movement screen, measurements, and an honest answer on what your goal will
          take. No obligation to sign up afterwards.
        </p>

        <div className="mt-10 space-y-4">
          <a href={`tel:+91${site.phone}`} className="block border border-line p-5 hover:border-accent">
            <p className="text-xs uppercase tracking-widest text-accent">Call</p>
            <p className="font-display text-2xl font-bold">+91 {site.phone}</p>
          </a>
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener"
            className="block border border-line p-5 hover:border-accent"
          >
            <p className="text-xs uppercase tracking-widest text-accent">WhatsApp</p>
            <p className="font-display text-2xl font-bold">Message Shrivatsa</p>
          </a>
          <a href={site.mapsUrl} target="_blank" rel="noopener" className="block border border-line p-5 hover:border-accent">
            <p className="text-xs uppercase tracking-widest text-accent">Train here</p>
            <p className="font-display text-2xl font-bold">{site.address}</p>
          </a>
        </div>
      </div>

      <div className="border border-line p-7">
        <LeadForm />
      </div>
    </div>
  );
}
