import { priceLabel, priceTier } from "@/lib/stall";

export const HAND = ["< Rp 25rb", "Rp 25-50rb", "Rp 50rb +"];

export function PriceTiers({ range, showLabel = true }: { range: number; showLabel?: boolean }) {
  const on = priceTier(range);
  const label = priceLabel(range);
  return (
    <span className="price">
      <span className="karton price-tag" aria-hidden="true">
        {HAND[on - 1]}
      </span>
      {showLabel ? <span className="price-label">{label}</span> : null}
      <span className="sr-only">
        Harga: {label}, {on} dari 3
      </span>
    </span>
  );
}
