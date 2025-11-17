# SIMARSIP - Aplikasi Mobile Peminjaman Barang & Ruangan

## 📱 Deskripsi Aplikasi

**SIMARSIP** adalah aplikasi mobile (Android/iOS) yang dibangun menggunakan **Framework7** untuk membantu **Himpunan Mahasiswa** dalam mengelola:

1. **Peminjaman Barang** - Pengajuan permohonan peminjaman barang organisasi
2. **Peminjaman Ruangan** - Pemesanan ruangan untuk kegiatan
3. **Pengajuan Dispensasi** - Pengajuan surat dispensasi akademik

---

## 🎯 Flow Aplikasi

### 1. **Splash Screen** (2 detik)
- Ditampilkan saat aplikasi pertama kali dibuka
- Menampilkan logo dan nama aplikasi dengan animasi loading

### 2. **Onboarding Slider** (Hanya untuk pengguna baru)
- Tampil setelah splash screen
- Berisi 6 slide yang menjelaskan fitur aplikasi:
  - Slide 1: Selamat datang di SIMARSIP
  - Slide 2: Fitur Peminjaman Barang
  - Slide 3: Fitur Peminjaman Ruangan
  - Slide 4: Fitur Pengajuan Dispensasi
  - Slide 5: Tracking status pengajuan
  - Slide 6: Call-to-action "Mulai Sekarang"
- User dapat skip atau swipe untuk melanjutkan
- Status disimpan di localStorage

### 3. **Home Page**
- Menu utama dengan 3 opsi (Peminjaman Barang, Ruangan, Dispensasi)
- Daftar riwayat pengajuan
- Navbar dengan judul aplikasi

---

## 📂 Struktur File

```
simarsip/
├── index.html                 # File HTML utama
├── my-app.js                  # JavaScript logika aplikasi
├── package.json               # Dependensi proyek
├── css/
│   └── app.css               # Styling (Splash, Onboarding, Home)
├── js/
│   └── app.js                # (Tidak digunakan - lihat my-app.js)
├── pages/
│   ├── splash-screen.html    # Halaman Splash
│   ├── onboarding.html       # Halaman Onboarding dengan Swiper
│   └── home.html             # Halaman Home utama
└── README.md                 # File ini
```

---

## 🛠️ Teknologi yang Digunakan

- **Framework7** - Framework mobile UI
- **Swiper** - Slider/carousel untuk onboarding
- **Vanilla JavaScript** - Logic aplikasi
- **CSS3** - Styling dan animasi
- **LocalStorage** - Penyimpanan data client-side

---

## 🎨 Fitur UI/UX

### Splash Screen
- Gradient background (purple)
- Animasi bounce pada logo
- Loader spinner
- Durasi: 2 detik

### Onboarding Slider
- Swiper untuk navigasi antar slide
- Pagination dinamis dengan bullet points
- Ikon emoji untuk setiap slide
- Tombol "Lewati" untuk skip
- Tombol "Mulai Sekarang" untuk lanjut
- Slide terakhir dengan gradient background

### Home Page
- Navbar gradient
- Menu items dengan ikon emoji
- Card-style layout untuk menu items
- List untuk riwayat pengajuan

---

## 🚀 Cara Menjalankan

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Jalankan server lokal:**
   ```bash
   npm start
   ```
   
   atau jika tidak ada script start:
   ```bash
   npx serve .
   ```

3. **Akses di browser:**
   ```
   http://localhost:3000 (untuk npm start)
   atau
   http://localhost:5000 (untuk npx serve)
   ```

4. **Testing di mobile:**
   - Gunakan Chrome DevTools > Device Mode untuk simulasi mobile
   - Atau scan dengan device Android/iOS menggunakan IP lokal

---

## 💾 LocalStorage

Aplikasi menggunakan localStorage untuk menyimpan:
- `simarsip_onboarding_seen` - Status apakah user sudah melihat onboarding

---

## 🔄 Flow Navigasi

```
┌─────────────┐
│ Splash (2s) │
└──────┬──────┘
       │
       ├─────────────────────────────┐
       │                             │
   Sudah Lihat               Belum Lihat
   Onboarding?               Onboarding?
       │                             │
       ▼                             ▼
    ┌──────┐                  ┌──────────────┐
    │Home  │◄─────────────────┤ Onboarding   │
    └──────┘  "Mulai Sekarang"└──────────────┘
       │              atau "Lewati"
       │
       ├─ Menu Peminjaman Barang
       ├─ Menu Peminjaman Ruangan
       ├─ Menu Pengajuan Dispensasi
       └─ Riwayat Pengajuan
```

---

## 📝 Catatan Pengembangan

1. **Pages/Landing-page.html** sudah tidak digunakan, bisa dihapus
2. **js/app.js** tidak digunakan, semua logika ada di my-app.js
3. Untuk menambah fitur baru, buat file HTML baru di folder `pages/`
4. Tambahkan route baru di `my-app.js` untuk navigasi

---

## 🎯 Roadmap Pengembangan

- [ ] Halaman Peminjaman Barang (form + daftar barang)
- [ ] Halaman Peminjaman Ruangan (kalender + form)
- [ ] Halaman Pengajuan Dispensasi (form pengajuan)
- [ ] Halaman Detail Pengajuan (status tracking)
- [ ] Login/Authentication
- [ ] Backend API Integration
- [ ] Push Notifications
- [ ] Offline Mode

---

## ✅ Checklist untuk Production

- [ ] Ganti title di index.html
- [ ] Update meta tags (description, keywords)
- [ ] Tambah app icon untuk mobile
- [ ] Setup manifest.json untuk PWA
- [ ] Testing di berbagai ukuran device
- [ ] Testing di Android dan iOS
- [ ] Optimasi performa

---

**Dibuat dengan ❤️ untuk SIMARSIP**
