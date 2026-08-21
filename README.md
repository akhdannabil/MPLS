# Buku Panduan MPLS 2026–2027 — Pondok Pesantren Al-Ittihad

Website statis berisi ringkasan Buku Panduan MPLS & Tata Tertib Pondok Pesantren Al-Ittihad, Karangtengah, Cianjur.

## Struktur Project

```
mpls-site/
├── index.html        halaman utama (semua konten & section)
├── css/
│   └── styles.css    seluruh styling
├── js/
│   └── script.js     interaksi (scroll reveal, form biodata, tombol cetak)
├── vercel.json        konfigurasi deploy Vercel
└── README.md
```

## Menjalankan di Lokal

Buka `index.html` langsung di browser, atau jalankan server statis sederhana:

```bash
npx serve .
```

## Deploy ke Vercel

**Cara 1 — Drag & Drop (paling gampang)**
1. Buka [vercel.com](https://vercel.com) → login
2. Klik **Add New → Project**
3. Pilih **Deploy without Git**, lalu drag seluruh folder `mpls-site` ke situ
4. Tunggu proses build, nanti dapat URL `nama-project.vercel.app`

**Cara 2 — Vercel CLI**
```bash
npm i -g vercel
cd mpls-site
vercel
```

**Cara 3 — Lewat GitHub**
1. Push folder ini ke repo GitHub baru
2. Di Vercel, klik **Add New → Project → Import Git Repository**
3. Pilih repo-nya, biarkan setting default (static site), klik **Deploy**

## Menambahkan Konten

- **Lirik Mars & Hymne**: buka `index.html`, cari komentar `<!-- ============ MARS & HYMNE ============ -->`, tempel teks lirik di sana (tidak disertakan otomatis karena hak cipta pesantren).
- **Halaman/section baru**: tambahkan `<section class="page reveal" id="...">` baru di `index.html`, gunakan class yang sudah ada di `css/styles.css` (`.timeline`, `.letter`, `.konsulat-grid`, `.org-grid`, dll) agar gaya tetap konsisten.
