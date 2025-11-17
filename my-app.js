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
  } else if (tabName === 'profile') {
    loadPage('pages/profile.html');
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
    // Jika sudah login, tampilkan bottom nav dan load home/onboarding
    document.getElementById('bottom-nav').style.display = 'flex';
    
    if (hasSeenOnboarding) {
      loadPage('pages/home.html');
    } else {
      loadPage('pages/onboarding.html');
    }
  } else {
    // Jika belum login, tampilkan halaman auth (tanpa bottom nav)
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
  // Menu item click handler
  document.addEventListener('click', function (e) {
    if (e.target.closest('.menu-item')) {
      e.preventDefault();
      var menu = e.target.closest('.menu-item').dataset.menu;
      console.log('Menu clicked:', menu);
      
      // Navigate ke halaman sesuai menu
      if (menu === 'barang') {
        loadPage('pages/barang/list.html');
      } else if (menu === 'ruangan') {
        loadPage('pages/ruangan/list.html');
      } else if (menu === 'dispensasi') {
        loadPage('pages/dispensasi/form.html');
      }
    }
  });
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