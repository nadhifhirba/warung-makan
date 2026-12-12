export type MenuItem = { name: string; price: number };
export type Hours = { open: string; close: string; note?: string };
export type Review = { id: string; name: string; rating: number; text: string; createdAt: string };

type Detail = { hours: Hours; menu: MenuItem[]; reviews: [string, number, string, string][] };

export const DETAILS: Record<string, Detail> = {
  "bubur-ayam-bu-ratmi": {
    hours: { open: "05.30", close: "09.30", note: "Libur hari Jumat" },
    menu: [
      { name: "Bubur ayam biasa", price: 15000 },
      { name: "Bubur ayam telur", price: 19000 },
      { name: "Sate usus", price: 4000 },
    ],
    reviews: [
      ["Dimas", 5, "Buburnya halus, sambalnya ditaruh terpisah jadi bisa atur sendiri.", "2026-12-08T00:40:00.000Z"],
      ["Lia", 4, "Datang jam delapan sudah tinggal sedikit, besok coba lebih pagi.", "2026-12-02T01:10:00.000Z"],
    ],
  },
  "nasi-uduk-mpok-isah": {
    hours: { open: "05.00", close: "10.00" },
    menu: [
      { name: "Nasi uduk komplit", price: 14000 },
      { name: "Telur balado", price: 5000 },
      { name: "Tempe orek", price: 3000 },
    ],
    reviews: [
      ["Rudi", 5, "Sambal kacangnya juara, porsinya pas buat sarapan.", "2026-12-07T23:30:00.000Z"],
      ["Nisa", 4, "Murah dan cepat, tapi tempat duduknya cuma dua bangku.", "2026-11-30T23:50:00.000Z"],
    ],
  },
  "soto-betawi-pak-dulloh": {
    hours: { open: "08.00", close: "15.00" },
    menu: [
      { name: "Soto Betawi daging", price: 35000 },
      { name: "Soto Betawi campur", price: 38000 },
      { name: "Emping", price: 6000 },
    ],
    reviews: [
      ["Arif", 5, "Kuahnya kental tapi tidak bikin enek. Dagingnya empuk.", "2026-12-09T05:20:00.000Z"],
      ["Sinta", 4, "Enak, antre sekitar sepuluh menit jam makan siang.", "2026-12-04T05:45:00.000Z"],
    ],
  },
  "mie-ayam-koh-seng": {
    hours: { open: "07.00", close: "14.00" },
    menu: [
      { name: "Mie ayam biasa", price: 22000 },
      { name: "Mie ayam pangsit", price: 27000 },
      { name: "Pangsit goreng", price: 10000 },
    ],
    reviews: [
      ["Kevin", 4, "Mienya kenyal, kuah kaldunya bening dan gurih.", "2026-12-06T02:15:00.000Z"],
      ["Ayu", 4, "Pangsit gorengnya renyah, cocok dibagi berdua.", "2026-12-01T03:00:00.000Z"],
    ],
  },
  "martabak-bang-jali": {
    hours: { open: "18.00", close: "23.30", note: "Tutup lebih cepat kalau adonan habis" },
    menu: [
      { name: "Martabak manis cokelat kacang", price: 55000 },
      { name: "Martabak manis keju", price: 65000 },
      { name: "Martabak telur bebek", price: 60000 },
    ],
    reviews: [
      ["Bayu", 5, "Tebal dan lembut, isiannya tidak pelit.", "2026-12-09T14:30:00.000Z"],
      ["Rara", 4, "Mahal sedikit, tapi satu loyang cukup untuk empat orang.", "2026-12-05T13:40:00.000Z"],
    ],
  },
  "nasi-goreng-kambing-cak-rono": {
    hours: { open: "18.00", close: "01.00" },
    menu: [
      { name: "Nasi goreng kambing", price: 32000 },
      { name: "Nasi goreng kambing spesial", price: 40000 },
      { name: "Es teh manis", price: 5000 },
    ],
    reviews: [
      ["Fikri", 4, "Wangi rempahnya kuat, porsinya besar.", "2026-12-08T15:10:00.000Z"],
      ["Tia", 4, "Agak pedas buat saya, minta kurangi cabai saat pesan.", "2026-12-03T16:20:00.000Z"],
    ],
  },
  "sate-taichan-bang-odi": {
    hours: { open: "17.00", close: "00.00" },
    menu: [
      { name: "Sate taichan 10 tusuk", price: 28000 },
      { name: "Sate kulit 10 tusuk", price: 25000 },
      { name: "Lontong", price: 5000 },
    ],
    reviews: [
      ["Gilang", 5, "Sambal level tiga benar-benar pedas. Satenya juicy.", "2026-12-09T13:00:00.000Z"],
      ["Mega", 4, "Ramai sekali malam Minggu, datang sebelum jam tujuh.", "2026-12-06T12:30:00.000Z"],
    ],
  },
  "kopi-tetangga-cipete": {
    hours: { open: "07.00", close: "21.00" },
    menu: [
      { name: "Kopi susu gula aren", price: 25000 },
      { name: "Roti bakar cokelat", price: 22000 },
      { name: "Es kopi hitam", price: 20000 },
    ],
    reviews: [
      ["Laras", 5, "Kopi susunya tidak terlalu manis, roti bakarnya pas.", "2026-12-10T02:00:00.000Z"],
      ["Yoga", 4, "Enak buat nongkrong pagi, kalau siang agak panas.", "2026-12-04T04:30:00.000Z"],
    ],
  },
  "seafood-tenda-biru-senopati": {
    hours: { open: "17.00", close: "23.00" },
    menu: [
      { name: "Udang saus padang", price: 75000 },
      { name: "Cumi bakar", price: 65000 },
      { name: "Kerang rebus", price: 45000 },
    ],
    reviews: [
      ["Hendra", 4, "Cocok untuk makan ramai-ramai, bumbunya meresap.", "2026-12-07T13:20:00.000Z"],
      ["Putri", 3, "Rasanya enak tapi tunggunya lama saat penuh.", "2026-12-01T14:00:00.000Z"],
    ],
  },
  "warteg-bahari-tebet": {
    hours: { open: "06.00", close: "21.00" },
    menu: [
      { name: "Nasi, sayur, dan telur", price: 13000 },
      { name: "Nasi dan ayam goreng", price: 18000 },
      { name: "Es teh tawar", price: 3000 },
    ],
    reviews: [
      ["Joko", 4, "Lauknya banyak pilihan dan harganya masuk akal.", "2026-12-08T05:30:00.000Z"],
      ["Rina", 4, "Sambal terasinya pedas, minta sedikit dulu.", "2026-12-02T06:10:00.000Z"],
    ],
  },
  "sate-padang-uda-fajri": {
    hours: { open: "16.00", close: "23.00" },
    menu: [
      { name: "Sate Padang 10 tusuk", price: 30000 },
      { name: "Lontong", price: 6000 },
      { name: "Kerupuk jangek", price: 5000 },
    ],
    reviews: [
      ["Andre", 5, "Kuahnya kental dan hangat terus, satenya empuk.", "2026-12-09T12:10:00.000Z"],
      ["Dewi", 4, "Porsi cukup, kerupuk jangeknya wajib.", "2026-12-04T11:50:00.000Z"],
    ],
  },
  "bakso-kuah-pak-hendra": {
    hours: { open: "10.00", close: "22.00" },
    menu: [
      { name: "Bakso urat", price: 25000 },
      { name: "Bakso halus", price: 22000 },
      { name: "Tambah mie kuning", price: 4000 },
    ],
    reviews: [
      ["Bima", 4, "Bakso uratnya padat, kuahnya bening dan segar.", "2026-12-07T11:40:00.000Z"],
      ["Sari", 4, "Tempatnya sempit, tapi pelayanannya cepat.", "2026-12-03T12:20:00.000Z"],
    ],
  },
  "roti-bakar-koh-anton": {
    hours: { open: "18.00", close: "02.00" },
    menu: [
      { name: "Roti bakar srikaya", price: 15000 },
      { name: "Roti bakar cokelat keju", price: 20000 },
      { name: "Kopi tubruk", price: 8000 },
    ],
    reviews: [
      ["Tomi", 4, "Roti bakarnya wangi arang, srikayanya buatan sendiri.", "2026-12-08T16:00:00.000Z"],
      ["Wulan", 3, "Enak, tapi cokelatnya kurang banyak.", "2026-12-02T15:30:00.000Z"],
    ],
  },
  "ayam-geprek-mbak-tari": {
    hours: { open: "10.00", close: "21.00" },
    menu: [
      { name: "Ayam geprek dan nasi", price: 20000 },
      { name: "Ayam geprek keju", price: 26000 },
      { name: "Tahu tempe tambahan", price: 5000 },
    ],
    reviews: [
      ["Reza", 4, "Level tiga sudah pedas sekali, ayamnya renyah.", "2026-12-09T06:30:00.000Z"],
      ["Intan", 4, "Sambal bawangnya digeprek baru, wangi.", "2026-12-05T05:50:00.000Z"],
    ],
  },
  "gorengan-pak-jaya": {
    hours: { open: "05.30", close: "09.00" },
    menu: [
      { name: "Bakwan", price: 2000 },
      { name: "Tahu isi", price: 2000 },
      { name: "Pisang goreng", price: 2500 },
    ],
    reviews: [
      ["Hadi", 5, "Gorengannya selalu baru dan tidak berminyak.", "2026-12-10T23:20:00.000Z"],
      ["Lina", 4, "Datang jam delapan sudah habis tahu isinya.", "2026-12-06T00:30:00.000Z"],
    ],
  },
};

export const seedReviews: Record<string, Review[]> = Object.fromEntries(
  Object.entries(DETAILS).map(([id, d]) => [
    id,
    d.reviews.map(([name, rating, text, createdAt], i) => ({ id: `${id}-r${i + 1}`, name, rating, text, createdAt })),
  ]),
);

const minutesOf = (hhmm: string) => {
  const [h, m] = hhmm.split(".").map(Number);
  return h * 60 + m;
};

export function openState(hours: Hours, at: number) {
  const local = new Date(at + 7 * 3600 * 1000);
  const now = local.getUTCHours() * 60 + local.getUTCMinutes();
  const open = minutesOf(hours.open);
  const close = minutesOf(hours.close);
  const isOpen = open < close ? now >= open && now < close : now >= open || now < close;
  return isOpen ? `Buka sekarang, tutup ${hours.close}` : `Tutup sekarang, buka ${hours.open}`;
}

export function formatRupiah(n: number) {
  return `Rp${Math.round(n)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ".")}`;
}
