import { formatPriceRange } from "@/lib/catalog";

export function PriceTiers({ range }: { range: number }) {
  const label = formatPriceRange(range);
  const on = label.length / 2;
  return (
    <span className="tiers" aria-label={`Kisaran harga ${on} dari 4`}>
      {[1, 2, 3, 4].map((n) => (
        <span key={n} className={n > on ? "tier-off" : undefined} aria-hidden="true">
          Rp
        </span>
      ))}
    </span>
  );
}
