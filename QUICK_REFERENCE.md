# 🚀 QUICK REFERENCE - FRONTEND ROADMAP

## 📊 PRIORITY SUMMARY

| # | Feature | Phase | Priority | Effort | Days | Status |
|---|---------|-------|----------|--------|------|--------|
| 1 | Bottom Navigation | 1 | 🔴 HIGH | 4-6h | 1 | TODO |
| 2 | Barang List/Detail/Form | 1 | 🔴 HIGH | 8-10h | 2 | TODO |
| 3 | Ruangan List/Detail/Calendar/Form | 1 | 🔴 HIGH | 10-12h | 2 | TODO |
| 4 | Dispensasi Form/List | 1 | 🔴 HIGH | 6-8h | 1 | TODO |
| 5 | My Requests Page | 2 | 🟠 MEDIUM | 8-10h | 1 | TODO |
| 6 | Profile Page | 2 | 🟠 MEDIUM | 6-8h | 1 | TODO |
| 7 | Settings Page | 2 | 🟠 MEDIUM | 4-6h | 1 | TODO |
| 8 | Request Detail + Timeline | 2 | 🟠 MEDIUM | 6-8h | 1 | TODO |
| 9 | Advanced Filters | 3 | 🟡 LOW | 6-8h | 1 | TODO |
| 10 | Loading States | 3 | 🟡 LOW | 4-6h | 1 | TODO |
| 11 | Error Handling | 3 | 🟡 LOW | 6-8h | 1 | TODO |
| 12 | Empty States | 3 | 🟡 LOW | 4-6h | 1 | TODO |

---

## 📅 PHASE BREAKDOWN

### PHASE 1 (Week 1) - CRITICAL
**Timeline:** Mon - Fri (5 days)
**Total Effort:** 28-36 hours

```
Day 1:  Bottom Navigation      (4-6h)
Day 2:  Barang Pages          (8-10h) ← Split 2 devs
Day 3:  Ruangan Pages         (10-12h) ← Split 2 devs  
Day 4:  Dispensasi Pages      (6-8h)
Day 5:  Testing & Integration (4-6h)
```

### PHASE 2 (Week 2) - IMPORTANT
**Timeline:** Mon - Thu (4 days)
**Total Effort:** 24-32 hours

```
Day 1: My Requests + Profile  (14-18h) ← Split 2 devs
Day 2: Settings + Detail Modal (10-14h)
Day 3: Integration & Testing  (4-6h)
```

### PHASE 3 (Week 3) - NICE TO HAVE
**Timeline:** Mon - Tue (2 days)
**Total Effort:** 20-28 hours

```
Day 1: Filters + Loading + Error  (16-22h)
Day 2: Empty States + Polish     (4-6h)
```

---

## 🎯 START HERE (This Week)

### Task 1: Bottom Navigation Component
**Time:** 4-6 hours
**Priority:** 🔴 CRITICAL

**Deliverables:**
- [ ] Create bottom navbar component
- [ ] 4 tabs: Home, Requests, Profile, Settings
- [ ] Tab icons (emoji or SVG)
- [ ] Tab click handlers
- [ ] Active state styling
- [ ] CSS for mobile responsiveness

**Files to Create/Modify:**
- `css/components.css` (NEW) - Add tab styling
- `my-app.js` - Add tab navigation logic
- `index.html` - Already has bottom nav placeholder

**Code Snippet (Start with):**
```html
<!-- Bottom Navigation -->
<div class="bottom-nav">
  <a href="#" class="nav-item active" data-tab="home">
    <span class="nav-icon">🏠</span>
    <span class="nav-label">Home</span>
  </a>
  <a href="#" class="nav-item" data-tab="requests">
    <span class="nav-icon">📋</span>
    <span class="nav-label">Requests</span>
  </a>
  <a href="#" class="nav-item" data-tab="profile">
    <span class="nav-icon">👤</span>
    <span class="nav-label">Profile</span>
  </a>
  <a href="#" class="nav-item" data-tab="settings">
    <span class="nav-icon">⚙️</span>
    <span class="nav-label">Settings</span>
  </a>
</div>
```

---

### Task 2: Barang Pages (List, Detail, Form)
**Time:** 8-10 hours
**Priority:** 🔴 CRITICAL

**Files to Create:**
- `pages/barang/list.html` - Daftar barang
- `pages/barang/detail.html` - Detail barang + form
- Mock data dengan 5-10 items

**Key Features:**
- [ ] Mock data array dengan barang
- [ ] Display card items
- [ ] Search/filter UI
- [ ] Click to detail
- [ ] Form with date picker
- [ ] Form submit handler
- [ ] Validation

**Sample Mock Data:**
```javascript
const barangList = [
  {
    id: 1,
    nama: "Projector A1",
    kategori: "Elektronik",
    kondisi: "Baik",
    stok: 2,
    rating: 4.5,
    foto: "📷",
    deskripsi: "Projector berkualitas tinggi untuk presentasi"
  },
  {
    id: 2,
    nama: "Sound System",
    kategori: "Elektronik",
    kondisi: "Baik",
    stok: 1,
    rating: 4.8,
    foto: "🔊",
    deskripsi: "Sound system dengan kualitas audio jernih"
  },
  // ... lebih banyak items
];
```

---

### Task 3: Ruangan Pages
**Time:** 10-12 hours
**Priority:** 🔴 CRITICAL

**Files to Create:**
- `pages/ruangan/list.html` - Daftar ruangan
- `pages/ruangan/detail.html` - Detail ruangan
- `pages/ruangan/calendar.html` - Calendar picker
- Mock data dengan ruangan

**Key Features:**
- [ ] Mock data ruangan
- [ ] Card display
- [ ] Calendar date picker
- [ ] Time slot selector
- [ ] Availability checker
- [ ] Form dengan time selection
- [ ] Submit handler

---

### Task 4: Dispensasi Pages
**Time:** 6-8 hours
**Priority:** 🔴 CRITICAL

**Files to Create:**
- `pages/dispensasi/form.html` - Form pengajuan
- `pages/dispensasi/list.html` - Daftar pengajuan

**Key Features:**
- [ ] Form fields (jenis, alasan, bukti)
- [ ] File upload handling
- [ ] Form validation
- [ ] Submit handler
- [ ] List display

---

## 🔧 TOOLS & LIBRARIES TO CONSIDER

**Already Included:**
- ✓ Framework7 - Mobile UI framework
- ✓ Swiper - Slider/carousel
- ✓ Vanilla JS - Logic

**Recommended to Add:**
- [ ] Flatpickr - Date/time picker (lightweight)
- [ ] Day.js - Date manipulation (lightweight)
- [ ] FormValidation - Form validation library
- [ ] Animate.css - Animations

**Optional (Phase 3+):**
- [ ] Chart.js - Data visualization
- [ ] PWA capabilities
- [ ] Service Workers - Offline support

---

## 🎨 CSS ARCHITECTURE

**Recommended File Structure:**
```
css/
├── app.css              (Main file - import all)
├── variables.css        (CSS custom properties)
├── base.css            (Reset, typography)
├── components.css      (Reusable components)
├── pages.css           (Page-specific styles)
├── animations.css      (Animations & transitions)
├── utilities.css       (Helper classes)
└── responsive.css      (Media queries)
```

**Key CSS Variables to Define:**
```css
:root {
  --primary: #667eea;
  --secondary: #764ba2;
  --success: #10b981;
  --warning: #f59e0b;
  --error: #ef4444;
  --light: #f5f5f5;
  --dark: #333;
  
  --spacing: 16px;
  --radius: 8px;
  --shadow-sm: 0 2px 8px rgba(0,0,0,0.08);
  --shadow-md: 0 4px 15px rgba(0,0,0,0.1);
  --transition: 300ms ease-in-out;
}
```

---

## 📝 DEVELOPMENT CHECKLIST

### Before Starting Each Feature:
- [ ] Create wireframe/mockup
- [ ] Create HTML file structure
- [ ] Create mock data (if needed)
- [ ] Add CSS skeleton
- [ ] Write JavaScript logic
- [ ] Test on mobile viewport
- [ ] Get feedback & iterate

### Before Committing:
- [ ] Code is clean & commented
- [ ] No console errors
- [ ] Mobile responsive tested
- [ ] All links work
- [ ] Forms validate properly
- [ ] Performance is acceptable

---

## 💡 BEST PRACTICES

1. **Mobile First** - Design mobile viewports first, then scale up
2. **Component Reusability** - Create card/button components early
3. **Mock Data** - Use consistent mock data structure across features
4. **Error Handling** - Add try-catch blocks, show user-friendly errors
5. **Accessibility** - Use semantic HTML, ARIA labels
6. **Performance** - Lazy load images, minimize CSS/JS
7. **Naming** - Use clear, descriptive names for files/functions
8. **Comments** - Comment complex logic
9. **Testing** - Test frequently on actual devices
10. **Versioning** - Commit after each feature completion

---

## 🚨 COMMON PITFALLS TO AVOID

❌ **Don't:**
- Build desktop first, then try mobile
- Mix styles in HTML attributes
- Use inline JavaScript (onclick, etc)
- Hardcode values instead of using variables
- Skip mobile testing
- Forget about loading states
- Ignore error scenarios
- Create duplicate code

✅ **Do:**
- Mobile-first responsive design
- Separate concerns (HTML, CSS, JS)
- Use event listeners in JS files
- Define constants & variables
- Test on real mobile devices
- Show loading indicators
- Handle errors gracefully
- Create reusable components

---

## 📞 QUICK CONTACT FOR DECISIONS

**Questions Before Starting:**
1. Should we use a calendar library or custom date picker?
   - 📍 Recommendation: Custom simple picker for MVP
2. Should we support image upload?
   - 📍 Recommendation: File input, show preview (no server yet)
3. Should we add animations on page transitions?
   - 📍 Recommendation: Subtle fade/slide (300ms)
4. Dark mode support?
   - 📍 Recommendation: Phase 3 (nice to have)
5. Offline support needed?
   - 📍 Recommendation: Phase 4 (after backend ready)

---

## 📈 SUCCESS METRICS

By end of **Week 1:**
- ✓ All 3 main features (Barang, Ruangan, Dispensasi) have working UI
- ✓ Bottom navigation fully functional
- ✓ Mobile responsive on 375px-480px screens
- ✓ All forms validate & submit data to localStorage
- ✓ No console errors

By end of **Week 2:**
- ✓ My Requests page shows all submissions
- ✓ Profile page displays user info
- ✓ Settings page functional
- ✓ Request detail page shows timeline
- ✓ All data persists correctly

By end of **Week 3:**
- ✓ Advanced search/filter working
- ✓ Loading states visible during data fetch
- ✓ Error messages user-friendly
- ✓ Empty states with helpful messages
- ✓ Ready for beta testing

---

**Last Updated:** November 17, 2025  
**Prepared By:** AI Development Assistant  
**Next Review:** November 24, 2025
