# 📋 REKOMENDASI FRONTEND DEVELOPMENT - SIMARSIP

**Tanggal:** November 17, 2025  
**Status:** Active Development  
**Fokus:** Frontend - UI/UX & Pages

---

## 🎯 CURRENT STATE ANALYSIS

### ✅ Yang Sudah Ada:
- ✓ Splash Screen dengan animasi
- ✓ Auth Page (Login/Register) dengan validasi
- ✓ Onboarding Slider (6 slide)
- ✓ Home Page dengan menu utama
- ✓ LocalStorage untuk state management
- ✓ Basic styling & responsive design
- ✓ Dynamic page loading system

### ❌ Yang Masih Dibutuhkan:
- ✗ Halaman detail untuk setiap feature (Barang, Ruangan, Dispensasi)
- ✗ Form submission untuk setiap fitur
- ✗ Status tracking & history page
- ✗ User profile & settings
- ✗ Navigation system yang lebih baik
- ✗ Loading states & error handling
- ✗ Empty states & placeholder
- ✗ Bottom navigation/Tab bar
- ✗ Search & filter functionality
- ✗ Detail modal/drawer components

---

## 📌 PRIORITAS DEVELOPMENT (Frontend)

### 🔴 PHASE 1 (Critical - Minggu 1)
Priority: HIGH | Complexity: MEDIUM | Effort: 2-3 days

#### 1. **Navigation System - Bottom Tab Bar**
- **Deskripsi:** Tambah bottom navigation dengan 4 tabs
- **Components Needed:**
  - Home tab
  - My Requests tab (riwayat pengajuan)
  - Profile tab
  - Settings tab
- **Estimated Time:** 4-6 jam
- **Dependencies:** CSS styling, event handlers

#### 2. **Peminjaman Barang - Full Page** 
- **Deskripsi:** Halaman untuk view daftar barang dan form peminjaman
- **Sub-pages:**
  - `/barang/list` - Daftar barang dengan filter & search
  - `/barang/detail/:id` - Detail barang (spesifikasi, stok, dll)
  - `/barang/form` - Form peminjaman barang
- **Components:**
  - Item card dengan foto, nama, deskripsi, stok
  - Search bar
  - Filter (kategori, ketersediaan)
  - Form dengan date picker, quantity, alasan
  - Submit button
- **Estimated Time:** 8-10 jam
- **Dependencies:** Form handling, data structure

#### 3. **Peminjaman Ruangan - Full Page**
- **Deskripsi:** Halaman untuk view ruangan & form pemesanan
- **Sub-pages:**
  - `/ruangan/list` - Daftar ruangan dengan filter
  - `/ruangan/detail/:id` - Detail ruangan (kapasitas, fasilitas, jadwal)
  - `/ruangan/calendar` - Calendar picker untuk ketersediaan
  - `/ruangan/form` - Form pemesanan ruangan
- **Components:**
  - Calendar widget untuk date selection
  - Ruangan card dengan kapasitas & fasilitas
  - Availability checker
  - Form dengan waktu, tanggal, alasan
- **Estimated Time:** 10-12 jam
- **Dependencies:** Calendar library (optional), date handling

#### 4. **Pengajuan Dispensasi - Full Page**
- **Deskripsi:** Halaman untuk pengajuan dispensasi
- **Sub-pages:**
  - `/dispensasi/form` - Form pengajuan
  - `/dispensasi/list` - Daftar pengajuan user
- **Components:**
  - Form fields (jenis dispensasi, alasan, bukti)
  - Document upload
  - Submit form
- **Estimated Time:** 6-8 jam
- **Dependencies:** File upload handling

**Total Phase 1:** 28-36 jam (~4-5 hari kerja)

---

### 🟠 PHASE 2 (Important - Minggu 2)
Priority: MEDIUM | Complexity: MEDIUM-HIGH | Effort: 2-3 days

#### 5. **My Requests / History Page**
- **Deskripsi:** View semua pengajuan user dengan status tracking
- **Features:**
  - List semua request (barang, ruangan, dispensasi)
  - Filter by status (pending, approved, rejected, completed)
  - Sort by date
  - Detail request dengan status update timeline
  - Cancel/Edit option jika belum diapprove
- **Components:**
  - Status badge (pending/approved/rejected)
  - Timeline component untuk tracking
  - Expandable list items
  - Filter tabs
- **Estimated Time:** 8-10 jam
- **Dependencies:** Timeline styling, status management

#### 6. **User Profile Page**
- **Deskripsi:** Halaman profil user dengan informasi & edit
- **Features:**
  - Display user info (nama, email, npm, foto)
  - Edit profile form
  - View statistics (total request, approved, etc)
  - Logout button
- **Components:**
  - Profile header dengan avatar
  - Edit form modal/page
  - Stats card
  - Action buttons
- **Estimated Time:** 6-8 jam
- **Dependencies:** Image upload, form handling

#### 7. **Settings Page**
- **Deskripsi:** Pengaturan aplikasi & preferences
- **Features:**
  - Notification settings
  - Theme (light/dark mode)
  - Language setting
  - About app
  - Privacy & terms
- **Components:**
  - Toggle switches
  - Select dropdowns
  - Links to terms/privacy
- **Estimated Time:** 4-6 jam
- **Dependencies:** Theme system, settings storage

#### 8. **Request Detail Modal/Page**
- **Deskripsi:** Detail lengkap setiap request dengan status tracking
- **Features:**
  - Request summary
  - Status history/timeline
  - Admin notes/feedback
  - Action buttons (cancel/retry)
- **Components:**
  - Timeline component
  - Status badges
  - Note display
- **Estimated Time:** 6-8 jam
- **Dependencies:** Data structure, timeline styling

**Total Phase 2:** 24-32 jam (~3-4 hari kerja)

---

### 🟡 PHASE 3 (Nice to Have - Minggu 3)
Priority: LOW-MEDIUM | Complexity: MEDIUM | Effort: 2-3 days

#### 9. **Advanced Filters & Search**
- **Deskripsi:** Fitur search & filter yang lebih advanced
- **Features:**
  - Global search across items
  - Advanced filter options
  - Save filter presets
  - Search history
- **Estimated Time:** 6-8 jam

#### 10. **Loading States & Skeletons**
- **Deskripsi:** Loading skeleton screens untuk setiap halaman
- **Features:**
  - Skeleton loaders
  - Loading indicators
  - Smooth transitions
- **Estimated Time:** 4-6 jam

#### 11. **Error Handling & Validation**
- **Deskripsi:** Comprehensive error handling & input validation
- **Features:**
  - Form validation messages
  - Error pages (404, 500)
  - Retry mechanisms
  - Toast notifications
- **Estimated Time:** 6-8 jam

#### 12. **Empty States & Placeholders**
- **Deskripsi:** Empty state illustrations untuk setiap halaman
- **Features:**
  - Empty state images/illustrations
  - Helpful empty messages
  - Call-to-action buttons
- **Estimated Time:** 4-6 hab

**Total Phase 3:** 20-28 jam (~2-3 hari kerja)

---

### 🟢 PHASE 4 (Enhancement - Minggu 4+)
Priority: LOW | Complexity: MEDIUM-HIGH | Effort: 2-3 days

#### 13. **Notifications System**
- Toast/Alert notifications
- Push notification setup (jika ada backend)
- Notification center/panel

#### 14. **Image Gallery & Upload**
- Photo upload untuk form
- Image gallery untuk barang/ruangan
- Image cropping & optimization

#### 15. **Performance Optimization**
- Image lazy loading
- Code splitting
- Caching strategy
- Bundle size optimization

#### 16. **Accessibility (A11y)**
- ARIA labels
- Keyboard navigation
- Screen reader support
- Color contrast

---

## 🎨 DESIGN SYSTEM RECOMMENDATIONS

### Color Palette
```
Primary: #667eea (Biru Ungu) - untuk buttons, active states
Secondary: #764ba2 (Ungu) - untuk accents
Success: #10b981 (Hijau) - untuk approved status
Warning: #f59e0b (Oranye) - untuk pending status
Error: #ef4444 (Merah) - untuk rejected status
Neutral: #6b7280 (Abu-abu) - untuk text, disabled
Light: #f5f5f5 - untuk background
```

### Typography Scale
```
H1: 28px (bold) - Page titles
H2: 20px (bold) - Section titles
H3: 16px (semibold) - Subsection titles
Body: 14px (regular) - Body text
Small: 12px (regular) - Captions
```

### Component Guidelines
- **Border Radius:** 8px (buttons, cards), 12px (modals)
- **Shadow:** 
  - Light: `0 2px 8px rgba(0,0,0,0.08)`
  - Medium: `0 4px 15px rgba(0,0,0,0.1)`
  - Heavy: `0 10px 40px rgba(0,0,0,0.2)`
- **Spacing:** 4px unit (4, 8, 12, 16, 20, 24, 32, 40px)
- **Animation:** 300ms ease-in-out untuk transitions

---

## 📁 SUGGESTED FOLDER STRUCTURE

```
simarsip/
├── css/
│   ├── app.css                    # Main styles
│   ├── components.css             # Component styles
│   ├── pages.css                  # Page-specific styles
│   ├── utilities.css              # Utility classes
│   └── responsive.css             # Media queries
├── js/
│   ├── app.js                     # (deprecated - move to my-app.js)
│   └── utils/
│       ├── api.js                 # API calls (future)
│       ├── validators.js          # Form validation
│       ├── storage.js             # LocalStorage helpers
│       └── helpers.js             # Utility functions
├── pages/
│   ├── auth.html                  # ✓ Login/Register
│   ├── home.html                  # ✓ Home
│   ├── onboarding.html            # ✓ Onboarding
│   ├── splash-screen.html         # ✓ Splash
│   ├── barang/
│   │   ├── list.html              # Peminjaman Barang - List
│   │   ├── detail.html            # Peminjaman Barang - Detail
│   │   └── form.html              # Peminjaman Barang - Form
│   ├── ruangan/
│   │   ├── list.html              # Peminjaman Ruangan - List
│   │   ├── detail.html            # Peminjaman Ruangan - Detail
│   │   ├── calendar.html          # Peminjaman Ruangan - Calendar
│   │   └── form.html              # Peminjaman Ruangan - Form
│   ├── dispensasi/
│   │   ├── list.html              # Pengajuan Dispensasi - List
│   │   └── form.html              # Pengajuan Dispensasi - Form
│   ├── requests/
│   │   ├── list.html              # My Requests - List
│   │   └── detail.html            # My Requests - Detail
│   ├── profile.html               # User Profile
│   ├── settings.html              # Settings
│   └── components/
│       ├── header.html            # Top navbar component
│       ├── footer.html            # Bottom nav component
│       └── modal.html             # Modal template
├── components/
│   ├── status-badge.js            # Status badge component
│   ├── timeline.js                # Timeline component
│   ├── card.js                    # Card component
│   └── modal.js                   # Modal component
├── assets/
│   ├── icons/                     # SVG icons
│   ├── images/                    # App images
│   └── illustrations/             # Empty state illustrations
├── index.html                     # ✓ Main entry
├── my-app.js                      # ✓ Main app logic
└── package.json                   # ✓ Dependencies
```

---

## 🔧 IMPLEMENTATION CHECKLIST - PHASE 1

### Week 1 - Sprint 1

**Day 1: Bottom Navigation & Navigation Logic**
- [ ] Create bottom tab bar component
- [ ] Implement tab switching logic
- [ ] Add navigation handlers
- [ ] Style with icons
- [ ] Mobile responsive testing

**Day 2-3: Peminjaman Barang Pages**
- [ ] Create barang/list.html
  - [ ] Mock data with 5-10 sample items
  - [ ] Card styling
  - [ ] Basic search/filter UI
- [ ] Create barang/detail.html
  - [ ] Detail layout with specs
  - [ ] Add to cart/request button
- [ ] Create barang/form.html
  - [ ] Form with date picker & quantity
  - [ ] Form validation
  - [ ] Submit handler

**Day 4-5: Peminjaman Ruangan Pages**
- [ ] Create ruangan/list.html with filters
- [ ] Create ruangan/calendar.html or date picker modal
- [ ] Create ruangan/form.html with time selection
- [ ] Add validation & styling

**Day 5: Pengajuan Dispensasi**
- [ ] Create dispensasi/form.html
- [ ] Create dispensasi/list.html
- [ ] Add file upload handling
- [ ] Form validation

**Day 6: Integration & Testing**
- [ ] Connect all pages to navigation
- [ ] Test tab switching
- [ ] Test responsive on mobile viewport
- [ ] Fix UI bugs

---

## 📊 DEVELOPMENT TIMELINE ESTIMATE

```
Phase 1 (Critical):     4-5 days   →  Weeks 1
Phase 2 (Important):    3-4 days   →  Weeks 2
Phase 3 (Nice to Have): 2-3 days   →  Weeks 3
Phase 4 (Enhancement):  2-3 days   →  Weeks 4+

Total Frontend Dev:     12-15 days (~3 weeks with backend parallel)
```

---

## 🚀 NEXT IMMEDIATE STEPS

1. **TODAY - Plan Architecture:**
   - Finalize component structure
   - Create detailed wireframes for each page
   - Define data models/mock data

2. **TOMORROW - Start Phase 1:**
   - Implement bottom navigation
   - Create barang pages structure
   - Set up mock data

3. **THIS WEEK:**
   - Complete Phase 1 (all 3 main features)
   - Test on mobile device/emulator
   - Get feedback & iterate

---

## ⚠️ IMPORTANT NOTES

### Current Technical Debt:
1. **Vanilla JS** - Siap untuk di-upgrade ke Vue/React jika diperlukan
2. **No validation library** - Pertimbangkan untuk menambah validasi yang lebih robust
3. **No state management** - localStorage cukup untuk MVP, tapi perlu refactor later
4. **Hardcoded data** - Siap untuk API integration

### Best Practices untuk Diikuti:
1. Selalu gunakan `data-*` attributes untuk interactivity
2. Maintain CSS component naming convention (BEM-like)
3. Keep HTML semantic dan accessible
4. Comment complex logic di JS
5. Test di mobile viewport secara reguler
6. Commit setiap feature completion

---

## 📱 TESTING REQUIREMENTS

**Devices to Test:**
- iPhone 12 (375px)
- iPhone 14 Pro (390px)
- Samsung Galaxy S10 (360px)
- iPad Air (768px)
- Desktop (1024px)

**Browsers:**
- Chrome (latest)
- Safari (latest)
- Firefox (latest)

---

## 💡 TIPS & TRICKS

1. **Reusable Components** - Buat component utilities untuk card, button, modal
2. **CSS Variables** - Gunakan CSS custom properties untuk theme colors
3. **Mobile First** - Design mobile dulu, lalu scale up
4. **Performance** - Lazy load images, minimize repaints
5. **Accessibility** - Gunakan semantic HTML5 elements

---

**Last Updated:** November 17, 2025  
**Next Review:** November 24, 2025  
**Owner:** Development Team
