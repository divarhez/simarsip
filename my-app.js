// Cek apakah user sudah login
var isLoggedIn = localStorage.getItem('simarsip_user_login');
var hasSeenOnboarding = localStorage.getItem('simarsip_onboarding_seen');
var currentTab = 'home'; // Track current active tab

// Fungsi untuk load page
function loadPage(pagePath) {
  fetch(pagePath)
    .then(response => response.text())
    .then(html => {
      document.getElementById('app-container').innerHTML = html;
      
      // Re-setup profile dropdown setelah page dimuat
      setupProfileDropdown();
      
      // Initialize app setelah page dimuat
      if (pagePath.includes('onboarding')) {
        initOnboarding();
      } else if (pagePath.includes('home')) {
        initHome();
      } else if (pagePath.includes('auth')) {
        initAuth();
      } else if (pagePath.includes('requests')) {
        initRequests();
      } else if (pagePath.includes('profile')) {
        initProfile();
      } else if (pagePath.includes('settings')) {
        initSettings();
      } else if (pagePath.includes('barang')) {
        initBarang();
      } else if (pagePath.includes('ruangan')) {
        initRuangan();
      } else if (pagePath.includes('dispensasi')) {
        initDispensasi();
      } else if (pagePath.includes('calendar')) {
        initCalendar();
      }
    })
    .catch(error => console.error('Error loading page:', error));
}

// Fungsi untuk switch tab
function switchTab(tabName) {
  event.preventDefault();
  
  currentTab = tabName;
  
  // Update active nav item
  document.querySelectorAll('.nav-item').forEach(item => {
    item.classList.remove('active');
  });
  document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');
  
  // Load page sesuai tab
  if (tabName === 'home') {
    loadPage('pages/home.html');
  } else if (tabName === 'requests') {
    loadPage('pages/requests/list.html');
  } else if (tabName === 'calendar') {
    loadPage('pages/calendar.html');
  } else if (tabName === 'settings') {
    loadPage('pages/settings.html');
  }
}

// Fungsi untuk menampilkan app setelah splash
function showApp() {
  // Hide splash overlay
  document.getElementById('splash-overlay').style.display = 'none';
  
  // Show app container
  document.getElementById('app-container').style.display = '';
  
  // Load halaman yang sesuai berdasarkan status user
  if (isLoggedIn) {
    // Jika sudah login, tampilkan top nav + bottom nav
    document.getElementById('top-navbar').style.display = 'flex';
    document.getElementById('bottom-nav').style.display = 'flex';
    
    if (hasSeenOnboarding) {
      loadPage('pages/home.html');
    } else {
      loadPage('pages/onboarding.html');
    }
  } else {
    // Jika belum login, tampilkan halaman auth (tanpa navbar)
    loadPage('pages/auth.html');
  }
}

// ============================================
// AUTH FUNCTIONS
// ============================================
function initAuth() {
  // Event listener untuk form auth sudah ada di HTML (onsubmit)
}

function toggleAuthForm(event) {
  event.preventDefault();
  
  const loginForm = document.getElementById('login-form-container');
  const registerForm = document.getElementById('register-form-container');
  
  // Toggle display
  if (loginForm.style.display === 'none') {
    loginForm.style.display = 'block';
    registerForm.style.display = 'none';
  } else {
    loginForm.style.display = 'none';
    registerForm.style.display = 'block';
  }
}

function handleLogin(event) {
  event.preventDefault();
  
  const email = document.getElementById('login-email').value;
  const password = document.getElementById('login-password').value;
  
  // Validasi input
  if (!email || !password) {
    alert('Semua field harus diisi!');
    return;
  }
  
  // Simulasi login (nanti bisa diganti dengan API call)
  // Untuk development, simpan user data ke localStorage
  const user = {
    email: email,
    loginTime: new Date().toISOString()
  };
  
  localStorage.setItem('simarsip_user_login', 'true');
  localStorage.setItem('simarsip_user_data', JSON.stringify(user));
  
  // Update flag isLoggedIn
  isLoggedIn = true;
  
  // Tampilkan alert sukses
  alert('Login berhasil! Selamat datang di SIMARSIP');
  
  // Navigate ke onboarding jika belum pernah lihat
  if (hasSeenOnboarding) {
    loadPage('pages/home.html');
  } else {
    loadPage('pages/onboarding.html');
  }
}

function handleRegister(event) {
  event.preventDefault();
  
  const name = document.getElementById('register-name').value;
  const email = document.getElementById('register-email').value;
  const npm = document.getElementById('register-npm').value;
  const password = document.getElementById('register-password').value;
  const confirmPassword = document.getElementById('register-confirm-password').value;
  
  // Validasi input
  if (!name || !email || !npm || !password || !confirmPassword) {
    alert('Semua field harus diisi!');
    return;
  }
  
  // Validasi password
  if (password.length < 6) {
    alert('Password minimal 6 karakter!');
    return;
  }
  
  if (password !== confirmPassword) {
    alert('Password dan konfirmasi password tidak cocok!');
    return;
  }
  
  // Validasi email format
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    alert('Format email tidak valid!');
    return;
  }
  
  // Simulasi register (nanti bisa diganti dengan API call)
  const user = {
    name: name,
    email: email,
    npm: npm,
    registerTime: new Date().toISOString()
  };
  
  localStorage.setItem('simarsip_user_login', 'true');
  localStorage.setItem('simarsip_user_data', JSON.stringify(user));
  
  // Update flag isLoggedIn
  isLoggedIn = true;
  
  // Tampilkan alert sukses
  alert('Pendaftaran berhasil! Selamat datang di SIMARSIP');
  
  // Navigate ke onboarding
  hasSeenOnboarding = false; // Reset onboarding untuk user baru
  loadPage('pages/onboarding.html');
}

// ============================================
// ONBOARDING FUNCTIONS
// ============================================
function initOnboarding() {
  // Inisialisasi Swiper untuk onboarding
  var swiper = new Swiper('.onboarding-swiper', {
    pagination: {
      el: '.swiper-pagination',
      dynamicBullets: true,
    },
    allowTouchMove: true,
    speed: 400,
  });
  
  // Event listener untuk tombol
  document.addEventListener('click', function (e) {
    // Tombol "Mulai Sekarang"
    if (e.target.id === 'btn-start-app' || e.target.closest('#btn-start-app')) {
      localStorage.setItem('simarsip_onboarding_seen', 'true');
      hasSeenOnboarding = true;
      loadPage('pages/home.html');
    }
    
    // Tombol "Lewati"
    if (e.target.id === 'btn-skip-onboarding' || e.target.closest('#btn-skip-onboarding')) {
      localStorage.setItem('simarsip_onboarding_seen', 'true');
      hasSeenOnboarding = true;
      loadPage('pages/home.html');
    }
  });
}

// ============================================
// HOME FUNCTIONS
// ============================================
function initHome() {
  // Home page is now calendar-based, no special initialization needed
  // All event listeners are handled in the page itself
}

// ============================================
// REQUESTS FUNCTIONS
// ============================================
function initRequests() {
  // Requests page logic
}

// ============================================
// PROFILE FUNCTIONS
// ============================================
function initProfile() {
  // Profile page logic
}

// ============================================
// SETTINGS FUNCTIONS
// ============================================
function initSettings() {
  // Settings page logic
}

// ============================================
// BARANG FUNCTIONS
// ============================================
function initBarang() {
  // Barang pages logic
}

// ============================================
// RUANGAN FUNCTIONS
// ============================================
function initRuangan() {
  // Ruangan pages logic
}

// ============================================
// DISPENSASI FUNCTIONS
// ============================================
function initDispensasi() {
  // Dispensasi pages logic
}

// ============================================
// PROFILE DROPDOWN SETUP
// ============================================
function setupProfileDropdown() {
  const profileBtn = document.getElementById('profile-btn');
  const dropdown = document.getElementById('profile-dropdown');
  const dropdownName = document.getElementById('dropdown-name');
  const logoutBtn = document.getElementById('logout-btn');
  
  if (!profileBtn || !dropdown) return;
  
  // Load user data
  const userData = JSON.parse(localStorage.getItem('simarsip_user_data')) || {};
  if (dropdownName && userData.name) {
    dropdownName.textContent = userData.name;
  }
  
  // Remove old event listeners (prevent duplicate)
  const newProfileBtn = profileBtn.cloneNode(true);
  profileBtn.parentNode.replaceChild(newProfileBtn, profileBtn);
  
  // Get fresh reference
  const freshProfileBtn = document.getElementById('profile-btn');
  const freshDropdown = document.getElementById('profile-dropdown');
  
  // Toggle dropdown on button click
  if (freshProfileBtn) {
    freshProfileBtn.addEventListener('click', function(e) {
      e.preventDefault();
      e.stopPropagation();
      freshDropdown.style.display = freshDropdown.style.display === 'none' ? 'block' : 'none';
    });
  }
  
  // Close dropdown when clicking outside
  document.addEventListener('click', function(e) {
    if (freshProfileBtn && freshDropdown && 
        !freshProfileBtn.contains(e.target) && 
        !freshDropdown.contains(e.target)) {
      freshDropdown.style.display = 'none';
    }
  });
  
  // Handle dropdown items click
  const dropdownItems = freshDropdown.querySelectorAll('.dropdown-item');
  dropdownItems.forEach(item => {
    item.addEventListener('click', function(e) {
      e.preventDefault();
      const tab = this.getAttribute('data-tab');
      if (tab) {
        freshDropdown.style.display = 'none';
        switchTab(tab);
      }
    });
  });
  
  // Handle logout
  if (logoutBtn) {
    const newLogoutBtn = logoutBtn.cloneNode(true);
    logoutBtn.parentNode.replaceChild(newLogoutBtn, logoutBtn);
    
    const freshLogoutBtn = freshDropdown.querySelector('#logout-btn');
    if (freshLogoutBtn) {
      freshLogoutBtn.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        
        // Confirm logout
        if (confirm('Yakin ingin logout?')) {
          localStorage.removeItem('simarsip_user_login');
          localStorage.removeItem('simarsip_user_data');
          localStorage.removeItem('simarsip_onboarding_seen');
          location.reload();
        }
      });
    }
  }
}

// ============================================
// BOTTOM NAV EVENT LISTENERS
// ============================================
document.addEventListener('DOMContentLoaded', function() {
  document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', function(e) {
      e.preventDefault();
      const tab = this.dataset.tab;
      switchTab(tab);
    });
  });
});

// Mulai aplikasi - tampilkan splash selama 2 detik
window.addEventListener('load', function() {
  setTimeout(showApp, 2000);
});