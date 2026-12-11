import type { Place } from "./store";

type Row = [
  id: string,
  name: string,
  description: string,
  tags: string[],
  area: string,
  zone: Place["zone"],
  address: string,
  price: 1 | 2 | 3,
  rating: number,
  createdAt: string,
];

const rows: Row[] = [
  ["bubur-ayam-bu-ratmi", "Bubur Ayam Bu Ratmi", "Bubur halus dengan ayam suwir, cakwe, dan sambal yang bisa diatur sendiri. Ramai sampai jam sembilan pagi.", ["sarapan", "nasi", "ayam", "pedas"], "Menteng", "pusat", "Jl. Kendal, Menteng, Jakarta Pusat", 2, 4.6, "2026-11-20T06:20:00.000Z"],
  ["nasi-uduk-mpok-isah", "Nasi Uduk Mpok Isah", "Nasi uduk dengan tempe orek, telur balado, dan bihun. Sambal kacangnya dibuat tiap subuh.", ["nasi", "gorengan", "ayam", "sarapan"], "Gondangdia", "pusat", "Jl. Gondangdia Kecil, Menteng, Jakarta Pusat", 1, 4.4, "2026-11-22T05:40:00.000Z"],
  ["soto-betawi-pak-dulloh", "Soto Betawi Pak Dulloh", "Soto Betawi kuah santan dengan daging dan jeroan lembut. Pesan emping dan acar kalau datang siang.", ["soto", "nasi", "ayam", "sarapan"], "Senen", "pusat", "Jl. Kramat Raya, Senen, Jakarta Pusat", 2, 4.7, "2026-11-25T11:00:00.000Z"],
  ["mie-ayam-koh-seng", "Mie Ayam Koh Seng", "Mie kenyal dengan ayam kecap, pangsit goreng, dan kuah kaldu terpisah. Antre rapi dari jam tujuh.", ["mie", "ayam", "sarapan", "nasi"], "Gambir", "pusat", "Jl. Kebon Sirih Barat, Gambir, Jakarta Pusat", 2, 4.1, "2026-11-28T09:10:00.000Z"],
  ["martabak-bang-jali", "Martabak Bang Jali", "Martabak manis tebal dengan cokelat, kacang, dan keju. Buka setelah magrib, tutup saat adonan habis.", ["martabak", "manis", "jajanan", "malam"], "Pecenongan", "pusat", "Jl. Pecenongan, Gambir, Jakarta Pusat", 3, 4.5, "2026-12-01T20:45:00.000Z"],
  ["nasi-goreng-kambing-cak-rono", "Nasi Goreng Kambing Cak Rono", "Nasi goreng kambing beraroma rempah, porsi besar, dimasak di tungku arang sampai lewat tengah malam.", ["nasi", "malam", "pedas"], "Kebon Sirih", "pusat", "Jl. Kebon Sirih, Menteng, Jakarta Pusat", 2, 4.3, "2026-12-04T21:10:00.000Z"],
  ["sate-taichan-bang-odi", "Sate Taichan Bang Odi", "Sate taichan polos dengan tiga pilihan sambal. Yang level tiga, siapkan es teh dulu.", ["sate", "pedas", "malam", "nasi"], "Senayan", "selatan", "Jl. Asia Afrika, Senayan, Jakarta Selatan", 2, 4.6, "2026-11-21T17:15:00.000Z"],
  ["kopi-tetangga-cipete", "Kopi Tetangga Cipete", "Kopi susu gula aren dan roti bakar isi cokelat. Ada dua bangku panjang di depan kios.", ["kopi", "manis", "jajanan"], "Cipete", "selatan", "Jl. Cipete Raya, Cipete Selatan, Jakarta Selatan", 3, 4.4, "2026-11-24T08:00:00.000Z"],
  ["seafood-tenda-biru-senopati", "Seafood Tenda Biru Senopati", "Tenda seafood untuk makan beramai-ramai: udang saus padang, cumi bakar, kerang rebus.", ["seafood", "pedas", "malam", "nasi"], "Senopati", "selatan", "Jl. Senopati, Kebayoran Baru, Jakarta Selatan", 3, 4.0, "2026-11-27T18:25:00.000Z"],
  ["warteg-bahari-tebet", "Warteg Bahari Tebet", "Warteg dengan lauk lengkap, sambal terasi yang galak, dan harga yang tidak naik sejak Oktober.", ["nasi", "ayam", "gorengan", "pedas"], "Tebet", "selatan", "Jl. Tebet Barat Dalam, Tebet, Jakarta Selatan", 1, 4.2, "2026-11-30T13:55:00.000Z"],
  ["sate-padang-uda-fajri", "Sate Padang Uda Fajri", "Sate Padang kuah kental bumbu kuning, lontong, dan kerupuk jangek. Kuahnya dihangatkan terus.", ["sate", "pedas", "nasi", "malam"], "Blok M", "selatan", "Jl. Melawai, Blok M, Jakarta Selatan", 2, 4.5, "2026-12-03T18:05:00.000Z"],
  ["bakso-kuah-pak-hendra", "Bakso Kuah Pak Hendra", "Bakso urat dan bakso halus dengan kuah kaldu sapi bening. Tambahkan mie kuning atau bihun.", ["bakso", "malam", "mie", "nasi"], "Taman Sari", "barat", "Jl. Mangga Besar, Taman Sari, Jakarta Barat", 2, 4.3, "2026-11-23T19:35:00.000Z"],
  ["roti-bakar-koh-anton", "Roti Bakar Koh Anton", "Roti bakar arang dengan selai srikaya, cokelat, atau keju. Duduk lama di sini tidak ditegur.", ["manis", "jajanan", "kopi", "malam"], "Grogol", "barat", "Jl. Grogol Raya, Grogol Petamburan, Jakarta Barat", 1, 3.9, "2026-12-06T19:20:00.000Z"],
  ["ayam-geprek-mbak-tari", "Ayam Geprek Mbak Tari", "Ayam geprek renyah, sambal bawang digeprek saat dipesan. Level pedas dari satu sampai lima.", ["ayam", "pedas", "nasi", "malam"], "Rawamangun", "timur", "Jl. Pemuda, Rawamangun, Jakarta Timur", 2, 4.2, "2026-11-26T12:30:00.000Z"],
  ["gorengan-pak-jaya", "Gorengan Pak Jaya", "Tahu isi, bakwan, dan pisang goreng yang baru naik dari wajan. Habis sebelum jam sembilan.", ["gorengan", "jajanan", "sarapan"], "Pulogadung", "timur", "Jl. Pulogadung, Jakarta Timur", 1, 4.1, "2026-12-09T05:50:00.000Z"],
];

export const seedPlaces: Place[] = rows.map(
  ([id, name, description, tags, area, zone, address, priceRange, rating, createdAt]) => ({
    id,
    name,
    description,
    tags,
    area,
    zone,
    address,
    lat: -6.2,
    lng: 106.82,
    priceRange,
    rating,
    imageUrl: "",
    submittedBy: "Pengelola pasar",
    createdAt,
  }),
);

export const seedVotes: Record<string, number> = {
  "bubur-ayam-bu-ratmi": 52,
  "nasi-uduk-mpok-isah": 87,
  "soto-betawi-pak-dulloh": 64,
  "mie-ayam-koh-seng": 41,
  "martabak-bang-jali": 73,
  "nasi-goreng-kambing-cak-rono": 58,
  "sate-taichan-bang-odi": 95,
  "kopi-tetangga-cipete": 120,
  "seafood-tenda-biru-senopati": 36,
  "warteg-bahari-tebet": 77,
  "sate-padang-uda-fajri": 49,
  "bakso-kuah-pak-hendra": 61,
  "roti-bakar-koh-anton": 28,
  "ayam-geprek-mbak-tari": 44,
  "gorengan-pak-jaya": 69,
};
