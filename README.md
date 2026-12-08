# Warung Makan

Peta pasar untuk cari warung Jakarta sesuai mood: setiap warung adalah kios di denah, dan kamu tinggal jalan ke yang cocok.

![Peta pasar Warung Makan](public/readme/hero.png)

## Yang bisa dilakukan

- **Peta** (`/`): cari berdasarkan nama atau tag, saring dengan feeling dan tag makanan, urutkan menurut rating, terbaru, atau vote. Hasil tampil sebagai kios di denah dengan jalur jalan kaki dan pintu masuk.
- **Kios** (`/place/[id]`): rating, vote, kisaran harga, alamat, koordinat perkiraan, denah kecil letak kios, vote, dan bagikan ke WhatsApp.
- **Tambah** (`/add`): daftarkan warung baru dengan tag, deskripsi, dan gambar; papan nama pratinjau ikut berubah saat mengetik.
- **Tentang** (`/about`): cara kerja pencocokan tag.

## Menjalankan

```bash
npm ci
npm run dev      # http://localhost:3000
npm run build
npm start
```

## Status

Prototipe front-end. Data warung dan vote disimpan di browser (Zustand + localStorage), tanpa database dan tanpa moderasi. Rating adalah data contoh, bukan ulasan nyata. Denah kios bersifat ilustrasi, bukan peta yang bisa dinavigasi.
