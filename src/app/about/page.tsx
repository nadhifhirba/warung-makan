import Link from "next/link";

const points = [
  {
    n: "01",
    title: "Cari dari jenis makanan, bukan cuma nama",
    body: "Lagi pengen yang pedas, manis, atau sarapan hangat? Pilih jenisnya, kios yang cocok muncul.",
  },
  {
    n: "02",
    title: "Mood siap pakai",
    body: "Satu ketuk pindah ke suasana yang kamu mau: anget, nampol, gurih, sampai cari makan tengah malam.",
  },
  {
    n: "03",
    title: "Cukup untuk memutuskan",
    body: "Ada alamat, harga, rating, suara pembeli, dan warna papan yang menandai kisaran harga.",
  },
  {
    n: "04",
    title: "Kios lokal, rasa familiar",
    body: "Isinya dekat dengan keseharian Jakarta: warung, tenda, kopi, dan jajanan.",
  },
];

export default function AboutPage() {
  return (
    <div>
      <section className="field-hero">
        <div className="shell">
          <h1 className="display hero-title">Denah buat yang bingung makan apa.</h1>
        </div>
      </section>
      <div className="shell doc">
        <p className="lede">
          Daripada scroll daftar panjang, anggap Jakarta sebagai satu pasar. Pilih rasa yang lagi dicari, lalu Pasar
          menyaring kios berdasarkan jenis dan mood.
        </p>

        <ul className="ruled">
          {points.map((point) => (
            <li key={point.n} className="ruled-item">
              <span className="ruled-key">{point.n}</span>
              <h2>{point.title}</h2>
              <p>{point.body}</p>
            </li>
          ))}
        </ul>

        <h2 className="section-title">Cara keliling pasar</h2>
        <ol className="ruled">
          <li className="ruled-item">
            <span className="ruled-key">1</span>
            <h3>Jelajah</h3>
            <p>Pilih jenis atau mood yang paling mirip dengan selera kamu.</p>
          </li>
          <li className="ruled-item">
            <span className="ruled-key">2</span>
            <h3>Buka kios</h3>
            <p>Lihat rating, suara, alamat, dan denah perkiraan untuk membantu memutuskan.</p>
          </li>
          <li className="ruled-item">
            <span className="ruled-key">3</span>
            <h3>Pasang kios sendiri</h3>
            <p>Punya tempat favorit lain? Masukkan supaya denah makin ramai.</p>
          </li>
        </ol>
        <div className="actions">
          <Link href="/" className="btn btn-primary">
            Mulai keliling
          </Link>
          <Link href="/add" className="btn">
            Pasang kios
          </Link>
        </div>
      </div>
    </div>
  );
}
