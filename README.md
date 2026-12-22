# Belajar TKA

Web latihan TKA SD/MI tanpa framework (HTML + CSS + JavaScript). Data pengguna tersimpan di browser masing-masing, tidak ada server.

## Struktur
- `index.html` : kerangka halaman dan aturan keamanan (CSP)
- `style.css` : tampilan
- `app.js` : logika aplikasi (navigasi, kuis, timer, riwayat, cadangan, upload PDF)
- `materi.js` : materi berbentuk kartu, ikon, dan gambar
- `gen.js` : pembuat soal otomatis (latihan per bab dan semua paket tryout)
- `sw.js`, `manifest.webmanifest`, `icon-*.png` : agar bisa dipasang di HP dan dibuka offline
- `vendor/` : pdf.js dan font yang di-host sendiri

## Cara kerja soal
- Latihan: tiap bab punya 3 tingkat (C1-C2, C3-C4, C5-C6), masing-masing 10 soal.
- Tryout: 3 tingkat x 3 pilihan (Matematika, Bahasa Indonesia, Campuran) x 10 paket (3 paket 35 soal, 7 paket 50 soal).
- Soal dibuat dari seed tetap, jadi paket yang sama selalu berisi soal yang sama. Untuk menambah variasi, edit bank di `gen.js`.

## Publish ke GitHub Pages
Upload semua isi folder ke repo (index.html di paling luar), lalu Settings > Pages > Deploy from a branch > main > root.
Setiap mengubah file, naikkan nomor versi cache di `sw.js` (misalnya `tka-v8` menjadi `tka-v9`).
