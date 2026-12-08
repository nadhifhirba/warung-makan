export const FOOD_TAGS = [
  "sarapan",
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

export const FEELING_PRESETS = [
  {
    label: "Yang anget-anget",
    tags: ["sarapan", "soto", "bakso", "nasi"],
    query: "lagi pengen yang anget dan bikin badan santai",
    helper: "Bubur, soto, bakso, atau nasi hangat.",
  },
  {
    label: "Yang pedes nampol",
    tags: ["pedas", "sate", "mie", "malam"],
    query: "yang pedesnya berasa sampai keringetan",
    helper: "Taichan, mie pedas, sate, dan cemilan larut malam.",
  },
  {
    label: "Yang manis-manis",
    tags: ["manis", "martabak", "jajanan", "kopi"],
    query: "butuh yang manis buat naikin mood",
    helper: "Martabak, roti bakar, dan teman kopi santai.",
  },
  {
    label: "Yang gurih berlemak",
    tags: ["nasi", "ayam", "gorengan", "sate"],
    query: "yang gurih, padat, dan bikin puas",
    helper: "Nasi uduk, ayam, sate, sama gorengan panas.",
  },
  {
    label: "Yang seger-seger",
    tags: ["kopi", "sarapan", "soto", "seafood"],
    query: "yang segar, ringan, dan enak diajak santai",
    helper: "Kopi, sarapan awal, atau seafood buat rame-rame.",
  },
] as const;

export function formatPriceRange(priceRange: number) {
  const safe = Math.min(4, Math.max(1, Math.round(priceRange || 1)));
  return Array.from({ length: safe }, () => "Rp").join("");
}

export function normalizeText(value: string) {
  return value.toLowerCase().trim();
}

export function tagMatches(placeTags: string[], activeTags: string[]) {
  if (activeTags.length === 0) return true;
  return activeTags.some((tag) => placeTags.includes(tag));
}
