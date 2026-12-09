import Link from "next/link";

const points = [
  {
    key: "A-01",
    title: "Cari dari tag, bukan cuma nama",
    body: "Kalau lagi pengen yang pedas, manis, atau sarapan hangat, tinggal pilih tag yang sesuai mood.",
  },
  {
    key: "B-02",
    title: "Mood siap pakai",
    body: "Satu ketuk pindah ke suasana yang kamu mau: anget, nampol, gurih, sampai cari makan tengah malam.",
  },
  {
    key: "C-03",
    title: "Detail yang cukup untuk memutuskan",
    body: "Ada alamat, harga, rating, vote, dan warna papan penanda kisaran harga supaya kamu tidak asal berangkat.",
  },
  {
    key: "D-04",
    title: "Warung lokal, rasa familiar",
    body: "Isinya sengaja dekat dengan keseharian Jakarta: warung, tenda, kopi, dan jajanan.",
  },
];

export default function AboutPage() {
  return (
    <div>
      <h1 className="display page-title">Pasar: denah buat yang bingung makan apa</h1>
      <p className="page-lede">
        Daripada scroll daftar panjang, anggap Jakarta sebagai satu pasar. Pilih rasa yang lagi dicari, lalu Pasar
        menyaring kios berdasarkan tag dan suasana hati.
      </p>

      <section className="steps" aria-label="Isi denah">
        {points.map((point) => (
          <div key={point.key} className="step">
            <div className="step-key">Kios {point.key}</div>
            <h2>{point.title}</h2>
            <p>{point.body}</p>
          </div>
        ))}
      </section>

      <section className="route" aria-label="Cara pakai">
        <div className="route-head">Cara keliling pasar</div>
        <ol>
          <li>
            <strong>1. Jelajah</strong>
            <span>Pilih tag atau mood yang paling mirip dengan mood kamu.</span>
          </li>
          <li>
            <strong>2. Buka kios</strong>
            <span>Lihat rating, vote, alamat, dan denah perkiraan untuk membantu memutuskan.</span>
          </li>
          <li>
            <strong>3. Tambah sendiri</strong>
            <span>Punya tempat favorit lain? Masukkan supaya denah makin ramai.</span>
          </li>
        </ol>
        <div className="route-cta">
          <Link href="/" className="btn btn-red">
            Mulai jelajah
          </Link>
          <Link href="/add" className="btn">
            Pasang papan kios
          </Link>
        </div>
      </section>
    </div>
  );
}
