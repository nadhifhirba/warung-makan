import { priceLabel, priceTier } from "@/lib/stall";

export function PriceTiers({ range, showLabel = true }: { range: number; showLabel?: boolean }) {
  const on = priceTier(range);
  const label = priceLabel(range);
  return (
    <span className="price">
      <span className="tiers" aria-hidden="true">
        {[1, 2, 3].map((n) => (
          <span key={n} className={n > on ? "tier-off" : undefined}>
            Rp
          </span>
        ))}
      </span>
      {showLabel ? <span className="price-label">{label}</span> : null}
      <span className="sr-only">
        Harga: {label}, {on} dari 3
      </span>
    </span>
  );
}
