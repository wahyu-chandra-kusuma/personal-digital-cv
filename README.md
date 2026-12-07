# Personal Digital CV — Wahyu Chandra

Website **Personal Digital CV & Portfolio** untuk **Wahyu Chandra** (Mahasiswa D4 Teknik Telekomunikasi, Politeknik Negeri Semarang) yang dibuat untuk memenuhi ketentuan tugas kuliah **Manajemen Jaringan Telekomunikasi** sekaligus sebagai portofolio profesional di bidang telekomunikasi dan infrastruktur TI.

## Deskripsi Proyek

Aplikasi web front-end statis dengan tema **Modern Technology Professional Portfolio** (palet warna dark navy, charcoal, electric blue, dan cyan). Website menampilkan profil diri, latar belakang pendidikan, kompetensi teknis dan soft skills, pengalaman magang di PT Infrastruktur Telekomunikasi Indonesia (Telkominfra), proyek IoT & Tugas Akhir jaringan Wi-Fi Mesh self-healing, ruang sertifikat, serta kontak profesional.

### Fitur Utama

- Navigasi sticky responsif untuk desktop dan smartphone (mobile drawer menu).
- Smooth scrolling dan penandaan section aktif otomatis saat halaman digulir.
- Filter interaktif kategori keahlian (*Technical Skills* dan *Soft Skills*).
- Kartu proyek dengan efek hover dan modal detail proyek.
- Tombol **Download CV** (terhubung ke file CV PDF resmi di folder `assets/`).
- Tombol **Salin Email** dengan umpan balik status aksesibel (`aria-live`).
- Tombol **Back to Top** untuk kembali ke bagian atas halaman dengan cepat.
- Dukungan aksesibilitas dasar (`skip-link`, `aria-*`, kontras warna, `prefers-reduced-motion`) dan metadata SEO dasar.

## Teknologi yang Digunakan

- **HTML5**: Struktur semantik halaman, SEO meta tags, dan aksesibilitas.
- **CSS3**: Tata letak modern (Flexbox & CSS Grid), glassmorphism, responsive media queries, dan print stylesheet.
- **JavaScript (ES6+)**: Interaksi navigasi mobile, IntersectionObserver (scroll-spy & scroll-reveal), filter skills, modal detail proyek, clipboard API, serta animasi topologi jaringan ringan berbasis `<canvas>`.
- **Zero Backend / Zero Database / Zero Paid API**: Berjalan sepenuhnya di browser.

## Struktur Folder

```text
wahyu-chandra-cv/
├── assets/
│   ├── CV_Wahyu_Chandra.pdf               # File CV PDF resmi (ATS) untuk tombol Download CV
│   ├── favicon.svg                        # Ikon tab browser
│   └── profile.jpg                        # Foto profil Wahyu Chandra Kusuma
├── .gitignore                             # Daftar file yang diabaikan Git
├── index.html                             # Halaman utama Personal Digital CV
├── style.css                              # Stylesheet CSS3 & aturan responsif
├── script.js                              # Logika interaksi JavaScript modern
└── README.md                              # Dokumentasi proyek
```

## Cara Menjalankan Website Secara Lokal

Karena website ini merupakan aplikasi front-end statis, Anda dapat menjalankannya melalui web server lokal ringan:

### Opsi 1: Menggunakan Python (disarankan)

Buka terminal/PowerShell di dalam folder proyek, lalu jalankan:

```bash
python -m http.server 8080
```

Kemudian buka browser dan akses:

`http://localhost:8080`

### Opsi 2: Menggunakan Node.js (`npx serve`)

```bash
npx serve -l 8080 .
```

Lalu buka `http://localhost:8080` di browser.

### Opsi 3: VS Code Live Server

Buka folder proyek di VS Code, klik kanan `index.html`, lalu pilih **Open with Live Server**.

## Status Kelengkapan Konten

Seluruh konten utama—foto profil, data pendidikan, pengalaman kerja & organisasi, keahlian, proyek, sertifikasi BNSP/Cisco, email profesional, file CV PDF resmi (`assets/CV_Wahyu_Chandra.pdf`), tautan LinkedIn (`linkedin.com/in/wahyu-chandra-kusuma-`), dan tautan GitHub (`github.com/wahyu-chandra-kusuma`)—telah dilengkapi (nomor telepon pribadi sengaja tidak dicantumkan demi privasi publik).

## Persiapan Unggah ke GitHub Public & Deploy ke Vercel

Proyek ini sudah disusun sebagai aplikasi statis tanpa langkah build khusus sehingga siap diunggah ke GitHub dan di-deploy ke Vercel:

1. **Inisialisasi Git & Push ke GitHub Public**:
   - Buat repositori publik baru di GitHub.
   - Jalankan `git init`, `git add .`, `git commit -m "Initial commit: Personal Digital CV"`, lalu `git remote add origin <URL-REPO>` dan `git push -u origin main`.
2. **Deploy ke Vercel**:
   - Masuk ke dashboard Vercel, pilih **Add New Project**, lalu impor repositori GitHub tersebut.
   - Pilih Framework Preset: **Other** (Static Site), Root Directory: `./`, dan kosongkan Build Command.
   - Klik **Deploy**.
