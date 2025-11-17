// Inisialisasi Framework 7
var app = new Framework7({
  root: '#app',
  routes: [
    {
      path: '/',
      url: 'pages/landing-page.html',  // Langsung load landing page di root
    },
    {
      path: '/home/',
      url: 'index.html',  // Halaman home asli (jika perlu)
    },
  ],
});

// Buat view utama dan navigate langsung ke landing
var mainView = app.views.create('.view-main');
mainView.router.navigate('/', { reloadCurrent: true });  // Force reload ke landing

// Atau, jika ingin redirect otomatis tanpa reload:
app.on('init', function () {
  mainView.router.navigate('/');  // Navigate ke landing saat init
});