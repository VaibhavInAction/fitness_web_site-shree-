import { site } from "@/lib/content";

export const metadata = { title: "Terms & cancellation" };

// TODO — fill in the real notice periods, expiry rules and refund policy.
export default function Terms() {
  return (
    <div className="mx-auto max-w-2xl px-5 py-16">
      <h1 className="font-display text-4xl font-bold uppercase">Terms & cancellation</h1>

      <div className="mt-8 space-y-6 text-muted">
        <p>
          <strong className="text-paper">Health screening.</strong> Every client completes a PAR-Q
          health questionnaire and signs a liability waiver before the first session. Disclose
          injuries, medication and medical conditions honestly — programming depends on it.
        </p>
        <p>
          <strong className="text-paper">Medical disclaimer.</strong> Training and rehabilitation
          services are not a substitute for medical treatment or physiotherapy. Consult your
          physician before beginning any exercise program.
        </p>
        <p>
          <strong className="text-paper">Cancellation.</strong> TODO — e.g. sessions cancelled with
          less than 12 hours notice are counted as used.
        </p>
        <p>
          <strong className="text-paper">No-show.</strong> TODO — e.g. a missed session without
          notice is deducted from the package.
        </p>
        <p>
          <strong className="text-paper">Package expiry.</strong> TODO — e.g. packages expire 45
          days from the start date and unused sessions do not carry over.
        </p>
        <p>
          <strong className="text-paper">Refunds.</strong> TODO — state the refund policy.
        </p>
        <p>
          Questions: {site.email} · +91 {site.phone}
        </p>
      </div>
    </div>
  );
}
