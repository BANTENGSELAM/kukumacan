# Kukumacan (@kukumacan.id) — Landing Page

Landing page untuk brand merchandise seni independen **Kukumacan** (`@kukumacan.id`), disusun untuk pemenuhan tugas **UAS Pemasaran Digital — ISI Yogyakarta**.

**Identitas Mahasiswa:**
`Dianna Ra’adifah - 2410438026 - Tata Kelola Seni - ISI Yogyakarta`

---

## Fitur & Bagian Utama

1. **Hero Section:** Tagline *"Mengarsipkan yang Liar, Merawat Hutan Kita."*, visual utama *outdoor*, dan navigasi cepat ke katalog, WhatsApp, serta Shopee.
2. **Storytelling:** Latar belakang Kukumacan dan kampanye pelestarian hutan hujan serta satwa endemik Nusantara.
3. **Katalog Produk & Spesifikasi Lengkap:**
   - **Handmade Notebooks** (*Seri Roar* Rp220.000 & *Seri Tiger Roar* Rp230.000) dengan galeri interaktif & detail material (Arena Smooth 100 gsm, Cotton Fabrique navy, Kappa cardboard, Rubber ink, jilid manual).
   - **Art Prints** (Canson 160 gsm, cetak saring & cetak tinggi, 23 × 16,5 cm — Rp250.000).
   - **T-Shirt "Caracal in Blue"** (S–XXL — Rp185.000) dengan galeri 5 foto dan tabel *Size Chart* terbuka.
4. **Bukti Visual (Proses Studio):** Dokumentasi cetak saring berlapis, penjilidan manual, meja studio, dan sablon label kain.
5. **Bukti Sosial & Toko Offline Yogyakarta:** Ulasan pelanggan (`@deninnerr`, `@dominicoinggil`), dokumentasi komunitas/display, dan tautan Google Maps untuk **TOS! Art Book Shop & Library by SOKONG**, **Palka Art Craft**, dan **Space Roastery ONE**.
6. **CTA Akhir & Switch Bahasa (`ID / EN`):** Mendukung tampilan dua bahasa (Indonesia & Inggris) serta tautan langsung ke WhatsApp, Shopee, dan Instagram.

---

## Struktur Folder

```text
Web/
├── index.html             # Halaman utama (semantik, responsif, lazy-loaded)
├── css/
│   └── style.css          # Stylesheet editorial dengan variasi palet biru & aksen kuning
├── js/
│   └── script.js          # Menu mobile, galeri thumbnail, switch bahasa ID/EN
├── assets/
│   └── images/            # Foto produk, proses studio, dan dokumentasi terkompresi
├── IMAGE_ASSET_MAP.md     # Pemetaan lengkap seluruh aset gambar
├── .gitignore
└── README.md
```

---

## Deploy ke GitHub & Vercel

Proyek ini menggunakan HTML, CSS, dan JavaScript statis murni tanpa *build step* sehingga sangat ringan:

1. Unggah isi folder `Web/` ke repositori GitHub.
2. Hubungkan repositori ke **Vercel** (*Framework Preset: Other*, *Output Directory: `.`*).
3. Setiap kali ada pembaruan di GitHub, Vercel otomatis melakukan *re-deploy*.
