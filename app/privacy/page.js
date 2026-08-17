import { site } from "@/lib/content";

export const metadata = { title: "Privacy policy" };

// TODO — have this reviewed before launch. Health data and client photos are
// sensitive personal data under the DPDP Act.
export default function Privacy() {
  return (
    <div className="mx-auto max-w-2xl px-5 py-16">
      <h1 className="font-display text-4xl font-bold uppercase">Privacy policy</h1>

      <div className="mt-8 space-y-6 text-muted">
        <p>
          <strong className="text-paper">What we collect.</strong> Name, phone number, training goal
          and preferred time when you submit the enquiry form. For clients we also hold health
          history, injuries, body measurements and, with written consent, progress photos.
        </p>
        <p>
          <strong className="text-paper">Why.</strong> To contact you about your enquiry, to design
          and adjust your training program, and to track your progress. We do not sell or share your
          data with third parties for marketing.
        </p>
        <p>
          <strong className="text-paper">Photos.</strong> Progress photos and testimonials are never
          published without separate written permission, which you can withdraw at any time.
        </p>
        <p>
          <strong className="text-paper">Storage.</strong> Data is stored on managed cloud
          infrastructure with access limited to {site.trainer}.
        </p>
        <p>
          <strong className="text-paper">Your rights.</strong> Ask for a copy of your data, ask for
          corrections, or ask for it to be deleted — write to {site.email} or call +91 {site.phone}.
        </p>
        <p className="text-sm">TODO — confirm wording with a lawyer before launch.</p>
      </div>
    </div>
  );
}
