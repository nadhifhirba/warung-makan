import type { Place } from "./store";

export type Tone = "red" | "yellow" | "blue";

const TONES: Tone[] = ["red", "yellow", "blue"];

export function stallTone(id: string): Tone {
  let h = 0;
  for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) >>> 0;
  return TONES[h % 3];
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
