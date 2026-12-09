import type { Place } from "./store";

export type Tone = "green" | "yellow" | "red";

/** Sign colour encodes price: green is cheap, yellow is middle, red is the dear end. */
export function stallTone(priceRange: number): Tone {
  if (priceRange <= 1) return "green";
  if (priceRange === 2) return "yellow";
  return "red";
}

/** Stall code on the plan: letter = row, number = column. The first stall spans two columns. */
export function stallCode(index: number): string {
  const row = index < 2 ? 0 : 1 + Math.floor((index - 2) / 3);
  const col = index < 2 ? index + 1 : ((index - 2) % 3) + 1;
  return `${String.fromCharCode(65 + (row % 26))}-0${col}`;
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
