# KATA KITA V1.0 — GenRe Jawa Timur

Website edukasi dan ruang diskusi digital. Frontend statis dapat di-host di GitHub Pages. Backend KATA AI harus di-deploy terpisah.

## Isi proyek
- `index.html` — struktur halaman
- `style.css` — desain responsif
- `script.js` — navigasi, game, chat UI, kalender tema
- `backend/` — server proxy AI agar API key tidak terekspos

## 1. Jalankan frontend
Buka `index.html` di browser atau unggah tiga file frontend ke repository GitHub Pages:
- `index.html`
- `style.css`
- `script.js`

## 2. Pasang logo resmi GenRe Jawa Timur
Minta file logo resmi berformat PNG transparan atau SVG dari pengelola GenRe Jatim. Simpan sebagai `assets/genre-jatim.png`.
Pada `index.html`, ganti dua elemen `.logo-placeholder` dengan:
`<img src="assets/genre-jatim.png" alt="Logo GenRe Jawa Timur" class="genre-official-logo">`
Tambahkan CSS:
`.genre-official-logo{width:52px;height:52px;object-fit:contain}`
Sesuaikan ukuran berdasarkan pedoman identitas resmi. Jangan gunakan logo hasil tebakan atau gambar ulang.

## 3. Atur tautan sosial dan endpoint
Di bagian atas `script.js`, ubah:
- `aiEndpoint` menjadi URL backend yang sudah di-deploy, contoh `https://api-kata-kita.example.com/api/chat`
- `links.instagram`, `links.youtube`, `links.tiktok` menjadi tautan akun resmi.
Jangan isi URL contoh jika belum ada.

## 4. Deploy backend KATA AI
Backend membutuhkan Node.js 18+.
1. Buat layanan backend pada penyedia hosting Node.js.
2. Unggah folder `backend/`.
3. Jalankan `npm install`, lalu `npm start`.
4. Tambahkan environment variables dari `.env.example` pada dashboard hosting. Jangan commit file `.env` atau API key ke GitHub.
5. Atur `ALLOWED_ORIGINS` ke alamat GitHub Pages/domain website yang benar.
6. Ubah `CONFIG.aiEndpoint` pada `script.js` ke alamat `/api/chat` backend.
7. Tes endpoint `/health`, kemudian uji chat dari website.

Catatan: endpoint AI kompatibel dengan format Chat Completions. Pastikan penyedia/model dan akun API yang dipakai mendukung endpoint tersebut. Penggunaan API dapat menimbulkan biaya.

## 5. Sebelum website dipublikasikan
- Ganti logo placeholder dengan logo resmi.
- Isi tautan Instagram, YouTube, dan TikTok yang benar.
- Perbarui tema dan jadwal berdasarkan keputusan tim.
- Tinjau materi kuis dengan pembina/tim substansi GenRe.
- Hubungkan Voice Box ke layanan penerima yang aman; saat ini formulir hanya demo lokal dan tidak mengirim data.
- Tambahkan kebijakan privasi, kontak pengelola, dan moderasi aspirasi.
- Uji tampilan HP dan laptop.
- Statistik dampak masih berupa ilustrasi/target, bukan capaian aktual.

## Batasan versi ini
- Mini games berjalan di browser dan tidak memerlukan login.
- Skor tidak disimpan ke server dan belum ada leaderboard lintas pengunjung.
- Live Room menggunakan placeholder tautan sampai kanal resmi dimasukkan.
- Artikel dan episode awal adalah contoh konten yang perlu diverifikasi.
- KATA AI memerlukan backend aktif dan API key sah.
