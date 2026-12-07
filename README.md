# Personal Digital CV — Wahyu Chandra Kusuma

Website **Personal Digital CV & Portfolio** milik **Wahyu Chandra Kusuma**, mahasiswa D4 Teknik Telekomunikasi, Politeknik Negeri Semarang. Proyek ini dibuat untuk memenuhi tugas mata kuliah **Manajemen Jaringan Telekomunikasi** sekaligus sebagai portofolio profesional di bidang telekomunikasi dan infrastruktur TI.

## Demo

- **Website:** https://personal-digital-cv.vercel.app *(ganti dengan URL Vercel yang sebenarnya)*
- **Repository:** https://github.com/wahyu-chandra-kusuma/personal-digital-cv

## Deskripsi Proyek

Aplikasi web front-end statis dengan tema **Modern Technology Professional Portfolio** (palet warna dark navy, charcoal, electric blue, dan cyan). Website menampilkan:

- Profil diri dan ringkasan tentang penulis
- Latar belakang pendidikan
- Kompetensi teknis dan soft skills
- Pengalaman magang di PT Infrastruktur Telekomunikasi Indonesia (Telkominfra) serta pengalaman organisasi
- Proyek IoT dan Tugas Akhir jaringan Wi-Fi Mesh self-healing
- Sertifikat (BNSP/Cisco)
- Kontak profesional (email, LinkedIn, GitHub)

### Fitur Utama

- Navigasi sticky yang responsif untuk desktop dan smartphone (menu drawer di mobile).
- Smooth scrolling dan penandaan menu aktif otomatis saat halaman digulir (scroll-spy).
- Filter interaktif kategori keahlian (*Technical Skills* dan *Soft Skills*).
- Kartu proyek dengan efek hover dan modal detail proyek.
- Tombol **Salin Email** dengan umpan balik status yang aksesibel (`aria-live`).
- Animasi reveal saat section masuk layar dan animasi topologi jaringan berbasis `<canvas>` di bagian hero.
- Tombol **Back to Top**.
- Dukungan aksesibilitas dasar (`skip-link`, atribut `aria-*`, `prefers-reduced-motion`) dan metadata SEO dasar.

## Teknologi yang Digunakan

| Teknologi | Kegunaan |
|---|---|
| **HTML5** | Struktur semantik halaman, meta tag SEO, dan aksesibilitas |
| **CSS3** | Tampilan dengan Flexbox dan CSS Grid, efek glassmorphism, media query responsif, dan print stylesheet |
| **JavaScript (ES6+)** | Interaksi: menu mobile, IntersectionObserver (scroll-spy dan scroll-reveal), filter skill, modal proyek, Clipboard API, dan animasi `<canvas>` |
| **Google Fonts** | Font Inter, JetBrains Mono, dan Plus Jakarta Sans |
| **Git & GitHub** | Version control dan penyimpanan source code (Public) |
| **Vercel** | Hosting dan deployment website secara publik |

Proyek ini **tidak menggunakan framework, backend, maupun database**. Seluruhnya berjalan di browser.

## Struktur Folder

```text
personal-digital-cv/
├── assets/
│   ├── favicon.svg              # Ikon tab browser
│   └── profile.jpg              # Foto profil
├── .gitignore                   # Daftar file yang diabaikan Git
├── index.html                   # Halaman utama (struktur HTML5)
├── style.css                    # Tampilan CSS3 dan aturan responsif
├── script.js                    # Interaksi JavaScript
└── README.md                    # Dokumentasi proyek
```

## Cara Menjalankan Secara Lokal

1. Clone repository:
   ```bash
   git clone https://github.com/wahyu-chandra-kusuma/personal-digital-cv.git
   cd personal-digital-cv
   ```
2. Jalankan web server lokal sederhana, misalnya dengan Python:
   ```bash
   python -m http.server 8080
   ```
3. Buka `http://localhost:8080` di browser.

Alternatif: gunakan `npx serve .` atau ekstensi **Live Server** di VS Code. Membuka `index.html` langsung di browser juga bisa.

