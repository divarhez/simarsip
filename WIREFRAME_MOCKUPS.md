# 📱 WIREFRAME & NAVIGATION MAP - SIMARSIP

## Application Flow Map

```
┌──────────────────────────────────────────────────┐
│                 SPLASH SCREEN (2s)               │
│                     SIMARSIP                      │
└────────────────────┬─────────────────────────────┘
                     │
         ┌───────────┴───────────┐
         │                       │
    ┌────▼─────┐            ┌───▼──────┐
    │  LOGIN   │            │ REGISTER │
    └────┬─────┘            └───┬──────┘
         │                       │
         └───────────┬───────────┘
                     │
         ┌───────────▼────────────┐
         │  ONBOARDING (New User) │
         └───────────┬────────────┘
                     │
         ┌───────────▼────────────────────┐
         │      HOME PAGE (TAB: Home)     │
         │                                │
         │  ┌──────────────────────────┐ │
         │  │ Peminjaman Barang        │ │
         │  │ Peminjaman Ruangan       │ │
         │  │ Pengajuan Dispensasi     │ │
         │  └──────────────────────────┘ │
         │                                │
         │  📊 Riwayat Pengajuan Preview  │
         └────────────────────────────────┘
                     │
        ┌────────────┼────────────┐
        │            │            │
    ┌───▼────┐   ┌──▼───┐   ┌───▼────┐
    │ BARANG │   │RUANGAN   │DISPENSASI│
    │  LIST  │   │  LIST    │  FORM   │
    └────────┘   └────────┘   └────────┘
        │            │            │
    ┌───▼────┐   ┌──▼───┐
    │ BARANG │   │RUANGAN   
    │DETAIL+ │   │DETAIL+
    │ FORM   │   │CALENDAR
    └────────┘   └────────┘
        │            │
        │    ┌───────┘
        │    │
        └────┼─────────────────────────┐
             │                         │
        ┌────▼─────────┐        ┌─────▼────┐
        │  REQUEST     │        │ BOTTOM   │
        │  TRACKING    │        │ TAB: MY  │
        │  PAGE        │        │ REQUESTS │
        └──────────────┘        └──────────┘
             │                        │
             └────────────┬───────────┘
                          │
                  ┌───────▼────────┐
                  │    PROFILE     │
                  │  (TAB: Profile)│
                  └────────────────┘
                          │
                    ┌─────▼──────┐
                    │  SETTINGS  │
                    │(TAB:Settings)
                    └────────────┘
```

---

## 🗂️ BOTTOM NAVIGATION STRUCTURE

```
┌─────────────────────────────────────────────┐
│                                             │
│          PAGE CONTENT AREA                  │
│                                             │
│                                             │
├─────────────────────────────────────────────┤
│ 🏠 Home  │ 📋 My Requests │ 👤 Profile │ ⚙️ Settings │
└─────────────────────────────────────────────┘
  (Active)     (Inactive)     (Inactive)   (Inactive)
```

---

## 📄 DETAILED PAGE LAYOUTS

### 1. HOME PAGE (Active Tab - 🏠)

```
┌─────────────────────────────────────┐
│ SIMARSIP    [≡]                     │  ← Navbar with menu
├─────────────────────────────────────┤
│                                     │
│  🎯 MENU UTAMA                      │
│                                     │
│  ┌──────────────────────────────┐   │
│  │ 📦 Peminjaman Barang         │   │ ← Clickable Card
│  │ Ajukan permohonan barang     │   │
│  └──────────────────────────────┘   │
│                                     │
│  ┌──────────────────────────────┐   │
│  │ 🏢 Peminjaman Ruangan        │   │
│  │ Pesan ruangan untuk kegiatan │   │
│  └──────────────────────────────┘   │
│                                     │
│  ┌──────────────────────────────┐   │
│  │ 📄 Pengajuan Dispensasi      │   │
│  │ Ajukan surat dispensasi      │   │
│  └──────────────────────────────┘   │
│                                     │
│  📊 RIWAYAT PENGAJUAN              │
│  ┌──────────────────────────────┐   │
│  │ ✓ Barang - 5 Nov             │   │
│  │   Status: Approved           │   │
│  └──────────────────────────────┘   │
│  ┌──────────────────────────────┐   │
│  │ ⏳ Ruangan - 3 Nov            │   │
│  │   Status: Pending            │   │
│  └──────────────────────────────┘   │
│                                     │
├─────────────────────────────────────┤
│ 🏠 Home 📋 Requests 👤 Profile ⚙️  │
└─────────────────────────────────────┘
```

### 2. PEMINJAMAN BARANG - LIST PAGE

```
┌─────────────────────────────────────┐
│ ◀ Peminjaman Barang      [⋮]         │  ← Back button & menu
├─────────────────────────────────────┤
│                                     │
│  🔍 Cari barang...                  │  ← Search bar
│                                     │
│  [Semua ▼] [Tersedia ▼]             │  ← Filter chips
│                                     │
│  ┌──────────────────────────────┐   │
│  │ 📷 Projector A1              │   │
│  │ Kondisi: Baik                │   │
│  │ Stok: 2 | ⭐ 4.5/5          │   │ ← Item card
│  │         [View Detail]        │   │
│  └──────────────────────────────┘   │
│                                     │
│  ┌──────────────────────────────┐   │
│  │ 📷 Sound System              │   │
│  │ Kondisi: Baik                │   │
│  │ Stok: 1 | ⭐ 4.8/5          │   │
│  │         [View Detail]        │   │
│  └──────────────────────────────┘   │
│                                     │
│  ┌──────────────────────────────┐   │
│  │ 📷 Laptop (Tidak Tersedia)   │   │
│  │ Kondisi: Baik                │   │
│  │ Stok: 0 | ⭐ 4.2/5          │   │
│  │         [View Detail]        │   │
│  └──────────────────────────────┘   │
│                                     │
├─────────────────────────────────────┤
│ 🏠 Home 📋 Requests 👤 Profile ⚙️  │
└─────────────────────────────────────┘
```

### 3. PEMINJAMAN BARANG - DETAIL + FORM

```
┌─────────────────────────────────────┐
│ ◀ Detail Barang              [⋮]    │
├─────────────────────────────────────┤
│                                     │
│       📷 PROJECTOR A1               │
│  ┌──────────────────────────────┐   │
│  │ [Large Image]                │   │
│  │                              │   │
│  └──────────────────────────────┘   │
│                                     │
│  📊 SPESIFIKASI                     │
│  • Merek: EPSON                     │
│  • Model: EB-2250U                  │
│  • Kondisi: Baik                    │
│  • Stok Tersedia: 2                 │
│  • Rating: ⭐ 4.5/5 (12 reviews)    │
│                                     │
│  📝 DESKRIPSI                       │
│  Projector berkualitas tinggi...    │
│                                     │
│  🔴 FORM PEMINJAMAN                 │
│  Tanggal Peminjaman:                │
│  [15 Nov 2024        ▼]             │
│                                     │
│  Tanggal Kembali:                   │
│  [17 Nov 2024        ▼]             │
│                                     │
│  Alasan:                            │
│  [Presentasi tugas akhir...]        │
│                                     │
│  Kuantitas:                         │
│  [-] 1 [+]                          │
│                                     │
│  [Ajukan Peminjaman]                │ ← Submit button
│                                     │
├─────────────────────────────────────┤
│ 🏠 Home 📋 Requests 👤 Profile ⚙️  │
└─────────────────────────────────────┘
```

### 4. PEMINJAMAN RUANGAN - CALENDAR VIEW

```
┌─────────────────────────────────────┐
│ ◀ Peminjaman Ruangan         [⋮]    │
├─────────────────────────────────────┤
│                                     │
│  NOVEMBER 2024                      │
│  [◀  November 2024      ▶]          │
│                                     │
│  Mo Tu We Th Fr Sa Su               │
│  __ __ __ __ __ 01 02               │
│  03 04 05 06 07 08 09               │
│  10 11 12 13 14 15 16   ← Selected  │
│  17 18 19 20 21 22 23   ← Available │
│  24 25 26 27 28 29 30   ← Available │
│                                     │
│  WAKTU PEMESANAN                    │
│  Dari: [10:00  ▼]                   │
│  Sampai: [12:00  ▼]                 │
│                                     │
│  DAFTAR RUANGAN TERSEDIA            │
│  ┌──────────────────────────────┐   │
│  │ Ruang A1 - Kapasitas 20      │   │
│  │ Fasilitas: AC, Proyektor     │   │
│  │ Status: Tersedia              │   │
│  │          [Pilih]              │   │
│  └──────────────────────────────┘   │
│  ┌──────────────────────────────┐   │
│  │ Ruang A2 - Kapasitas 50      │   │
│  │ Fasilitas: AC, Proyektor     │   │
│  │ Status: Tersedia              │   │
│  │          [Pilih]              │   │
│  └──────────────────────────────┘   │
│                                     │
├─────────────────────────────────────┤
│ 🏠 Home 📋 Requests 👤 Profile ⚙️  │
└─────────────────────────────────────┘
```

### 5. MY REQUESTS PAGE (📋 TAB)

```
┌─────────────────────────────────────┐
│ SIMARSIP           🔔 [✓ 2 new]     │  ← Navbar with badge
├─────────────────────────────────────┤
│                                     │
│  RIWAYAT PENGAJUAN                  │
│                                     │
│  [Semua ▼] [Pending ▼] [Done ▼]    │ ← Filters
│                                     │
│  ┌──────────────────────────────┐   │
│  │ 📦 Projector A1              │   │
│  │ Peminjaman Barang            │   │
│  │ 15 Nov - 17 Nov 2024         │   │ ← Request card
│  │                              │   │
│  │ Status: ✓ Approved           │   │ ← Status badge
│  │ Di-approve: 14 Nov 2024      │   │
│  │        [View Detail]         │   │
│  └──────────────────────────────┘   │
│                                     │
│  ┌──────────────────────────────┐   │
│  │ 🏢 Ruang A1                  │   │
│  │ Peminjaman Ruangan           │   │
│  │ 20 Nov 10:00 - 12:00         │   │
│  │                              │   │
│  │ Status: ⏳ Pending           │   │
│  │ Diajukan: 10 Nov 2024        │   │
│  │  [View Detail] [Cancel]      │   │
│  └──────────────────────────────┘   │
│                                     │
│  ┌──────────────────────────────┐   │
│  │ 📄 Dispensasi Ujian          │   │
│  │ Pengajuan Dispensasi         │   │
│  │ Untuk: Ujian Akhir           │   │
│  │                              │   │
│  │ Status: ❌ Rejected          │   │
│  │ Alasan: Dokumen kurang       │   │
│  │  [View Detail] [Retry]       │   │
│  └──────────────────────────────┘   │
│                                     │
├─────────────────────────────────────┤
│ 🏠 Home 📋 Requests 👤 Profile ⚙️  │
└─────────────────────────────────────┘
```

### 6. REQUEST DETAIL PAGE (with Timeline)

```
┌─────────────────────────────────────┐
│ ◀ Detail Pengajuan          [⋮]     │
├─────────────────────────────────────┤
│                                     │
│  📦 PROJECTOR A1                    │
│  Peminjaman Barang                  │
│                                     │
│  ┌──────────────────────────────┐   │
│  │ Status: ✓ APPROVED           │   │
│  └──────────────────────────────┘   │
│                                     │
│  📋 DETAIL PENGAJUAN                │
│  • Tanggal Peminjaman: 15 Nov       │
│  • Tanggal Kembali: 17 Nov          │
│  • Alasan: Presentasi tugas         │
│  • Kuantitas: 1                     │
│  • Contact: 082xxxxx / email@x.com  │
│                                     │
│  📊 TIMELINE STATUS                 │
│  ┌─────────────────────────────┐   │
│  │ 14 Nov 13:00 - Diajukan     │   │ ← Timeline item
│  │ Status: Submitted           │   │
│  └─────────────────────────────┘   │
│  ┌─────────────────────────────┐   │
│  │ 14 Nov 16:30 - Diverifikasi │   │
│  │ Catatan: Verifikasi data ok │   │
│  └─────────────────────────────┘   │
│  ┌─────────────────────────────┐   │
│  │ 15 Nov 09:00 - Disetujui    │   │
│  │ Catatan: Approved by admin  │   │
│  └─────────────────────────────┘   │
│                                     │
│  [Edit] [Share] [Print]             │
│                                     │
├─────────────────────────────────────┤
│ 🏠 Home 📋 Requests 👤 Profile ⚙️  │
└─────────────────────────────────────┘
```

### 7. PROFILE PAGE (👤 TAB)

```
┌─────────────────────────────────────┐
│ SIMARSIP                            │
├─────────────────────────────────────┤
│                                     │
│        👤 PROFIL SAYA               │
│                                     │
│  ┌──────────────────────────────┐   │
│  │  [Avatar Image]              │   │
│  │       Divar Hez              │   │
│  │   npm@student.ui.ac.id       │   │
│  │     NPM: 2110631150          │   │
│  └──────────────────────────────┘   │
│                                     │
│  📊 STATISTIK                       │
│  ┌─────────┐  ┌─────────┐          │
│  │ Total   │  │Approved │          │
│  │   5     │  │   3     │          │
│  └─────────┘  └─────────┘          │
│  ┌─────────┐  ┌─────────┐          │
│  │ Pending │  │Rejected │          │
│  │   1     │  │   1     │          │
│  └─────────┘  └─────────┘          │
│                                     │
│  🔧 PENGATURAN AKUN                 │
│  ┌──────────────────────────────┐   │
│  │ Edit Profil              ▶   │   │
│  └──────────────────────────────┘   │
│  ┌──────────────────────────────┐   │
│  │ Ubah Password            ▶   │   │
│  └──────────────────────────────┘   │
│  ┌──────────────────────────────┐   │
│  │ Keluar              [Logout] │   │
│  └──────────────────────────────┘   │
│                                     │
├─────────────────────────────────────┤
│ 🏠 Home 📋 Requests 👤 Profile ⚙️  │
└─────────────────────────────────────┘
```

### 8. SETTINGS PAGE (⚙️ TAB)

```
┌─────────────────────────────────────┐
│ SIMARSIP                            │
├─────────────────────────────────────┤
│                                     │
│       ⚙️ PENGATURAN                 │
│                                     │
│  NOTIFIKASI                         │
│  ┌──────────────────────────────┐   │
│  │ Notifikasi Pengajuan    [ON] │   │
│  └──────────────────────────────┘   │
│  ┌──────────────────────────────┐   │
│  │ Notifikasi Pesan        [ON] │   │
│  └──────────────────────────────┘   │
│  ┌──────────────────────────────┐   │
│  │ Notifikasi Suara       [OFF] │   │
│  └──────────────────────────────┘   │
│                                     │
│  TAMPILAN                           │
│  ┌──────────────────────────────┐   │
│  │ Mode Gelap (Dark Mode) [OFF] │   │
│  └──────────────────────────────┘   │
│  ┌──────────────────────────────┐   │
│  │ Ukuran Font: Medium      ▼   │   │
│  └──────────────────────────────┘   │
│                                     │
│  BAHASA                             │
│  ┌──────────────────────────────┐   │
│  │ Bahasa: Bahasa Indonesia ▼   │   │
│  └──────────────────────────────┘   │
│                                     │
│  LAINNYA                            │
│  ┌──────────────────────────────┐   │
│  │ Tentang Aplikasi         ▶   │   │
│  └──────────────────────────────┘   │
│  ┌──────────────────────────────┐   │
│  │ Privasi & Syarat         ▶   │   │
│  └──────────────────────────────┘   │
│  ┌──────────────────────────────┐   │
│  │ Versi: 1.0.0                 │   │
│  └──────────────────────────────┘   │
│                                     │
├─────────────────────────────────────┤
│ 🏠 Home 📋 Requests 👤 Profile ⚙️  │
└─────────────────────────────────────┘
```

---

## 🎨 COLOR CODING FOR STATUS

```
✓ APPROVED   → Green   (#10b981) - Successful
⏳ PENDING    → Yellow  (#f59e0b) - Waiting
❌ REJECTED   → Red     (#ef4444) - Error
⏱️  PROCESSING → Blue    (#667eea) - In progress
✓ COMPLETED  → Green   (#10b981) - Done
```

---

## 💻 RESPONSIVE BREAKPOINTS

```
Mobile (Phones):        < 480px   ← Primary focus
Tablet:                480-768px
Desktop:               > 768px
```

**Note:** Semua layout di atas di-design untuk mobile-first approach.

---

**Created:** November 17, 2025
