# De WAVE Family Massage & Beauty Salon Karawang

Website promosi premium dan aplikasi reservasi digital interaktif untuk **De WAVE Family Massage & Beauty Salon Karawang**.

## ✨ Fitur Utama

- **Desain Mewah & Responsif**: Tema gelap dengan aksen emas mewah (*luxury warm theme*) yang sangat elegan dan sepenuhnya responsif untuk perangkat mobile, tablet, dan desktop.
- **Sistem Reservasi Multi-Step**: Alur booking interaktif 3 langkah dengan validasi form, pemilihan terapis, dan pencetakan tiket reservasi digital.
- **Penyimpanan Lokal (LocalStorage)**: Reservasi dan ulasan disimpan secara persisten di browser pengguna sehingga tidak memerlukan setup database eksternal.
- **Review & Testimoni Dinamis**: Slider testimoni otomatis yang terintegrasi dengan form submit ulasan interaktif (berbintang).
- **Galeri Foto Lightbox**: Grid galeri 8 sudut foto salon dengan tampilan popup media.
- **Peta Lokasi & Panggilan Langsung**: Dilengkapi peta visual, nomor telepon langsung, dan tombol shortcut chat WhatsApp.

## 🛠️ Teknologi & Tools

- **Frontend**: HTML5, Vanilla CSS3 (Custom properties, keyframe animations, grid/flexbox), Vanilla Javascript (ES6)
- **Icons**: FontAwesome 6.4.0 (CDN)
- **Fonts**: Outfit & Playfair Display (Google Fonts)
- **Dev Server**: Vite

## 🚀 Cara Menjalankan Project

1. Pastikan Anda telah menginstal [Node.js](https://nodejs.org/).
2. Masuk ke direktori project:
   ```bash
   cd peaceful-borg
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Jalankan server lokal:
   ```bash
   npm run dev
   ```
5. Buka tautan lokal yang tertera di terminal (contoh: `http://localhost:5173/`).

## 📁 Struktur Direktori

```text
├── assets/
│   └── images/
│       └── dewave_hero.jpg   # Background utama lobby salon (AI Generated)
├── index.html                # Struktur halaman & modal templates
├── style.css                 # File style & responsive design system
├── script.js                 # Logika interaktif (booking flow, review slider, dll)
├── package.json              # Konfigurasi npm & Vite
└── README.md                 # Dokumentasi project
```
