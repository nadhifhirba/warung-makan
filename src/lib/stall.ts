import type { Place, Zone } from "./store";

export const ZONES: { id: Zone; label: string; letter: string; city: string }[] = [
  { id: "barat", label: "Barat", letter: "B", city: "Jakarta Barat" },
  { id: "pusat", label: "Pusat", letter: "P", city: "Jakarta Pusat" },
  { id: "timur", label: "Timur", letter: "T", city: "Jakarta Timur" },
  { id: "selatan", label: "Selatan", letter: "S", city: "Jakarta Selatan" },
];

export const PRICE_TIERS = [
  { label: "Murah", note: "di bawah Rp25.000 per orang" },
  { label: "Sedang", note: "Rp25.000 sampai Rp50.000 per orang" },
  { label: "Mahal", note: "di atas Rp50.000 per orang" },
] as const;

export function priceTier(range: number): number {
  return Math.min(3, Math.max(1, Math.round(range || 1)));
}

export function priceLabel(range: number): string {
  return PRICE_TIERS[priceTier(range) - 1].label;
}

function guessZone(address: string): Zone {
  if (/selatan/i.test(address)) return "selatan";
  if (/barat/i.test(address)) return "barat";
  if (/timur/i.test(address)) return "timur";
  return "pusat";
}

export function placeZone(place: Pick<Place, "zone" | "address">): Zone {
  return place.zone ?? guessZone(place.address);
}

export function zoneInfo(zone: Zone) {
  return ZONES.find((z) => z.id === zone) ?? ZONES[0];
}

export function zoneMembers(places: Place[], zone: Zone): Place[] {
  return places
    .filter((p) => placeZone(p) === zone)
    .sort((a, b) => a.createdAt.localeCompare(b.createdAt) || a.id.localeCompare(b.id));
}

/** Block letter plus position in the block, in order of registration. */
export function stallCodes(places: Place[]): Record<string, string> {
  const codes: Record<string, string> = {};
  for (const zone of ZONES) {
    zoneMembers(places, zone.id).forEach((p, i) => {
      codes[p.id] = `${zone.letter}-${String(i + 1).padStart(2, "0")}`;
    });
  }
  return codes;
}

export function planOrder(places: Place[]): Place[] {
  return ZONES.flatMap((z) => zoneMembers(places, z.id));
}

export function placeArea(place: Pick<Place, "area" | "address">): string {
  if (place.area) return place.area;
  const parts = place.address.split(",").map((p) => p.trim());
  const last = parts[parts.length - 1];
  return last && /jakarta/i.test(last) ? last : "Jakarta";
}

export function hasPhoto(url: string): boolean {
  return /^https?:\/\//i.test(url) || (/^data:image\//i.test(url) && !/^data:image\/svg/i.test(url));
}
