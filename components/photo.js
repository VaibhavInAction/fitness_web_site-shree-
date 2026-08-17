// Placeholder for a real photo. Replace with next/image once the shoot is done —
// the label says which photo belongs in each slot.
export default function Photo({ label, className = "" }) {
  return (
    <div
      className={`flex items-center justify-center border border-dashed border-line bg-ink-soft p-6 text-center text-xs uppercase tracking-widest text-muted ${className}`}
    >
      {label}
    </div>
  );
}
