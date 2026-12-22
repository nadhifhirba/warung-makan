export const FOOD_TAGS = [
  "sarapan",
  "bubur",
  "mie",
  "sate",
  "kopi",
  "gorengan",
  "manis",
  "pedas",
  "seafood",
  "soto",
  "bakso",
  "martabak",
  "nasi",
  "ayam",
  "jajanan",
  "malam",
] as const;

export type FoodTag = (typeof FOOD_TAGS)[number];

export const TAG_META: Record<FoodTag, { label: string; hint: string }> = {
  sarapan: { label: "Sarapan", hint: "Buat start pagi yang santai." },
  bubur: { label: "Bubur", hint: "Lembut, hangat, teman pagi." },
  mie: { label: "Mie", hint: "Slurpy, hangat, dan selalu aman." },
  sate: { label: "Sate", hint: "Bakar-bakaran yang bikin fokus." },
  kopi: { label: "Kopi", hint: "Teman ngetik dan ngobrol lama." },
  gorengan: { label: "Gorengan", hint: "Kriuk-kriuk penguat mood." },
  manis: { label: "Manis", hint: "Penutup yang bikin senyum." },
  pedas: { label: "Pedas", hint: "Biar keringatnya keluar sekalian." },
  seafood: { label: "Seafood", hint: "Rasa laut buat makan rame-rame." },
  soto: { label: "Soto", hint: "Hangat, gurih, dan bikin balik lagi." },
  bakso: { label: "Bakso", hint: "Kenyal, kenyang, dan ikonik." },
  martabak: { label: "Martabak", hint: "Camilan malam yang susah ditolak." },
  nasi: { label: "Nasi", hint: "Kalau bingung, pilih yang ada nasinya." },
  ayam: { label: "Ayam", hint: "Andalan semua jam makan." },
  jajanan: { label: "Jajanan", hint: "Ngemil dulu, mikir belakangan." },
  malam: { label: "Malam", hint: "Buru-buru cari yang buka sampai larut." },
};

export const MOODS = [
  { label: "Yang anget-anget", tag: "sarapan" },
  { label: "Yang pedes nampol", tag: "pedas" },
  { label: "Yang manis-manis", tag: "manis" },
  { label: "Buat begadang", tag: "malam" },
] as const;

const MOOD_TAGS: readonly string[] = MOODS.map((m) => m.tag);

export const JENIS_TAGS = FOOD_TAGS.filter((t) => !MOOD_TAGS.includes(t));

export function formatPriceRange(priceRange: number) {
  const safe = Math.min(3, Math.max(1, Math.round(priceRange || 1)));
  return Array.from({ length: safe }, () => "Rp").join("");
}

export function normalizeText(value: string) {
  return value.toLowerCase().trim();
}

export function tagMatches(placeTags: string[], activeTags: string[]) {
  if (activeTags.length === 0) return true;
  return activeTags.some((tag) => placeTags.includes(tag));
}
