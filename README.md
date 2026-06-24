# FRCHN UI - Premium Bootstrap 5 Admin Dashboard Template

FRCHN UI adalah template dashboard admin statis modern, bersih, dan berkinerja tinggi yang dirancang menggunakan **Bootstrap 5**, ikon kustom dari **Tabler Icons**, dan kombinasi tipografi **Puritan** (headings) & **Inter** (body). 

Template ini hadir dengan palet warna hijau-mint kustom yang menyejukkan mata serta fungsionalitas lanjutan yang diimplementasikan menggunakan Vanilla JS murni tanpa dependensi eksternal.

---

## 🚀 Fitur Utama (Key Features)

- **47 Halaman HTML Siap Pakai**: Mencakup dashboard analitik, e-commerce, CRM, manajemen proyek, aplikasi interaktif, elemen UI, serta autentikasi & halaman kesalahan.
- **100% Offline / Aset Lokal**: Seluruh berkas CSS, JS, font Google, dan set ikon (FontAwesome, Bootstrap Icons, Tabler Icons) telah diunduh secara lokal di folder `assets/vendor/` demi kecepatan muat instan dan keamanan.
- **Interactive Live Customizer Drawer**: Pengaturan melayang untuk mengubah Tema (Light/Dark), Lebar Konten (Fluid/Boxed), dan Arah Membaca (LTR/RTL) secara instan dengan penyimpanan preferensi otomatis via `localStorage`.
- **Command Palette (`Ctrl + K`)**: Sistem pencarian cepat global untuk menavigasi ke seluruh 47 halaman template secara instan.
- **Draggable Kanban Board App**: Aplikasi Kanban interaktif untuk manajemen tugas visual dengan fitur seret kartu (*drag-and-drop*) murni Vanilla JS.
- **Dynamic Calendar App**: Generator kalender bulanan interaktif yang menampilkan daftar acara, mendeteksi tanggal hari ini, dan memicu modal tambah acara.
- **Simulasi Grafik Real-Time**: Integrasi ApexCharts dengan skema warna yang sinkron dengan mode terang/gelap serta pembaruan data dinamis setiap 6 detik.
- **Notifikasi & Toasts Terintegrasi**: Dropdown notifikasi di navbar dengan tombol pembersihan tanda baca, dan sistem spawner pop-up toast melayang di pojok layar.
- **Multi-Language Selector**: Dropdown bendera bahasa di navbar yang memperbarui status bahasa terpilih secara interaktif.

---

## 📁 Struktur Direktori

```text
FRCHN_UI/
│
├── assets/
│   ├── css/
│   │   └── main.css             # Styling kustom (Variables, Dark mode, Customizer, dll)
│   ├── js/
│   │   ├── config.js           # Konfigurasi skema warna template
│   │   └── main.js             # Logika utama (Customizer, Command Palette, Toasts, dll)
│   └── vendor/                 # Offline CDN Libraries & Assets
│       ├── bootstrap/          # Bootstrap 5.3.3 (CSS & JS Bundle)
│       ├── apexcharts/         # ApexCharts 3.41.0 (CSS & JS)
│       ├── tabler-icons/       # Tabler Icons (CSS & Font files)
│       ├── fontawesome/        # FontAwesome 6.4.0 (CSS & Webfonts)
│       └── google-fonts/       # Font Inter & Puritan (CSS & TTF files)
│
├── html/
│   ├── apps/                   # Kanban Board, Calendar App
│   ├── auth/                   # 7 Halaman Autentikasi (Centered, Split, Cover)
│   ├── dashboards/             # Halaman Analytics, E-commerce, CRM, Projects
│   ├── ecommerce/              # Halaman katalog produk, detail, keranjang, checkout, invoice
│   ├── errors/                 # Halaman Error 404, 500
│   ├── extended-ui/            # Halaman komponen Accordion, Alerts, Buttons, Cards, dll
│   └── vertical-menu-template-no-customizer/
│                               # Halaman utama & 8 variasi tata letak navigasi
│
├── index.html                  # Landing Page Pemasaran Utama
└── planning.md                 # Berkas perencanaan pengembangan proyek
```

---

## 🛠️ Panduan Penggunaan & Kustomisasi

### 1. Menjalankan Template
Karena template ini dibuat menggunakan HTML/CSS/JS statis murni tanpa proses build NodeJS, Anda dapat langsung menggunakannya dengan:
- Membuka file `index.html` di root direktori menggunakan browser apa saja (Chrome, Firefox, Safari, Edge).
- Navigasikan ke live preview dengan mengeklik tombol **Live Preview** pada Landing Page.

### 2. Mengubah Skema Warna Primer
Seluruh skema warna dikendalikan oleh variabel CSS di baris teratas berkas `assets/css/main.css`. Anda cukup mengganti nilai heksadesimal berikut:
```css
:root {
  --color-teal-black: #091413;
  --color-green-dark: #285A48;
  --color-teal-medium: #408A71;
  --color-mint-light: #B0E4CC;
}
```

### 3. Mengubah Font Google
Berkas font telah dimuat secara lokal di folder `assets/vendor/google-fonts/`. Untuk mengubah font:
1. Unduh file font `.ttf` baru.
2. Letakkan di folder `assets/vendor/google-fonts/`.
3. Perbarui definisi `@font-face` di dalam file `assets/vendor/google-fonts/fonts.css`.

---

## 📄 Informasi Rilis & Hak Cipta
- **Versi Rilis**: FRCHN-2026 V.1.0
- **Lisensi**: Single / Unlimited Commercial Developer License.
- **Hak Cipta**: &copy; 2026 FRCHN UI. All rights reserved.