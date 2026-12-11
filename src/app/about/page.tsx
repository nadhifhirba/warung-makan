import Link from "next/link";

const points = [
  {
    title: "Cari dari jenis makanan, bukan cuma nama",
    body: "Lagi pengen yang pedas, manis, atau sarapan hangat? Pilih jenisnya, kios yang cocok muncul.",
  },
  {
    title: "Mood siap pakai",
    body: "Satu ketuk pindah ke suasana yang kamu mau: anget, nampol, manis, sampai cari makan tengah malam.",
  },
  {
    title: "Cukup untuk memutuskan",
    body: "Ada alamat, rating, jumlah ulasan, dan harga per orang dalam tiga tingkat: murah, sedang, mahal.",
  },
  {
    title: "Denah per wilayah",
    body: "Kios dikelompokkan menurut wilayah Jakarta: Pusat, Selatan, Barat, Timur. Kode seperti S-02 menunjukkan blok dan urutan daftarnya.",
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
            <li key={point.title} className="ruled-item">
              <h2>{point.title}</h2>
              <p>{point.body}</p>
            </li>
          ))}
        </ul>

        <h2 className="section-title">Cara keliling pasar</h2>
        <ol className="ruled steps">
          <li className="ruled-item">
            <h3>Jelajah</h3>
            <p>Pilih jenis atau mood yang paling mirip dengan selera kamu.</p>
          </li>
          <li className="ruled-item">
            <h3>Buka kios</h3>
            <p>Lihat rating, ulasan, alamat, dan letak kios di denah untuk membantu memutuskan.</p>
          </li>
          <li className="ruled-item">
            <h3>Daftarkan kios sendiri</h3>
            <p>Punya tempat favorit lain? Masukkan supaya denah makin ramai.</p>
          </li>
        </ol>

        <p className="hint note">
          Nama kios, rating, dan ulasan di sini adalah data contoh yang dibuat untuk prototipe ini, bukan penilaian
          tempat makan sungguhan.
        </p>

        <div className="actions">
          <Link href="/" className="btn btn-primary">
            Mulai keliling
          </Link>
          <Link href="/add" className="btn">
            Daftarkan kios
          </Link>
        </div>
      </div>
    </div>
  );
}
