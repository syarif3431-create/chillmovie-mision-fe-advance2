# 🎬 Chill Movie

Modern streaming platform simulation built with React.js, Redux Toolkit, Zustand, Axios, and Tailwind CSS.

---

## ✨ Features

- 🎞️ Real-time movie & TV show catalog from TMDB API
- 🔍 Genre-based movie discovery (Action, Horror, Comedy, dll)
- 📺 Dedicated Series & Film pages
- ❤️ Smart Watchlist System (Add/Remove dengan persist)
- � Toast notification saat tambah/hapus film (Redux)
- �👤 User Profile dengan editable username, email & password
- 🛡️ Protected Routes dengan authentication
- 📊 Admin Dashboard (CRUD film management)
- 💳 Subscription page dengan pricing plans
- 🌙 Premium dark cinematic UI
- 📱 Fully responsive design (Mobile & Desktop)
- 🎬 Hero section dengan YouTube trailer embed + fallback image
- 🚫 Custom 404 Not Found page
- 💾 Persistent Local Storage dengan Zustand
- 🔒 Login & Register dengan validasi
- 🎯 SEO optimized dengan react-helmet-async
- ♿ Accessible (aria-labels, semantic HTML)
- 🏪 State management: Redux Toolkit + Zustand

---

## 🧠 Watchlist System

User dapat:
- Menambahkan film ke **Daftar Saya** dari halaman Home, Series, atau Film
- Menghapus film menggunakan smart toggle button
- Melihat daftar film tersimpan di halaman Daftar Saya (grid layout)
- Menyimpan data secara persisten menggunakan Zustand Persist
- Mendapatkan notifikasi real-time saat tambah/hapus (Redux)

---

## 📄 Pages

| Halaman | Route | Deskripsi |
|---------|-------|-----------|
| Login | `/login` | Halaman masuk akun |
| Register | `/register` | Halaman daftar akun baru |
| Home | `/home` | Beranda dengan Hero & Movie Rows |
| Series | `/series` | Katalog TV Series |
| Film | `/film` | Katalog Film per genre |
| Daftar Saya | `/daftar-saya` | Watchlist user |
| Profil | `/profil` | Edit profil & lihat subscription |
| Dashboard | `/dashboard` | Admin CRUD film |
| Subscription | `/subscription` | Pilih paket berlangganan |
| 404 | `*` | Halaman tidak ditemukan |

---

## 🛠️ Tech Stack

| Technology | Version | Usage |
|---|---|---|
| React | ^19.2.5 | Frontend Framework |
| Vite | ^8.0.10 | Build Tool |
| Tailwind CSS | ^3.4.19 | Styling |
| Redux Toolkit | ^2.12.0 | Global State (notifikasi, search, UI) |
| React Redux | ^9.3.0 | React bindings untuk Redux |
| Zustand | ^5.0.13 | State Management (auth, watchlist) |
| React Router DOM | ^7.14.2 | Client-side Routing |
| Axios | ^1.16.1 | HTTP Client |
| TMDB API | v3 | Movie & TV Database |
| React Icons | ^5.6.0 | Icon Library |
| React Helmet Async | ^3.0.0 | SEO Meta Tags |
| Vercel | - | Deployment |

---

## 🏪 State Management

Project ini menggunakan **dua state management** yang berjalan berdampingan:

### Zustand (Persistent State)
| Store | State |
|-------|-------|
| `useAuthStore` | Login/logout, currentUser |
| `useWatchlistStore` | Daftar film (CRUD), persist localStorage |
| `useUIStore` | Mute/unmute Hero video |

### Redux Toolkit (UI State)
| Slice | State |
|-------|-------|
| `uiSlice` | Notifikasi toast, search open/close, selected movie |
| `movieSlice` | Search query, recently viewed, active genre |

---

## 📂 Project Structure

```plaintext
src/
├── api/
│   ├── apiRequests.js       # TMDB endpoint definitions
│   └── axiosConfig.js       # Axios instance configuration
├── assets/
│   ├── image/               # Background images
│   └── logo/                # Icons & logos
├── components/
│   ├── Button.jsx            # Reusable button
│   ├── ErrorBoundary.jsx     # Error boundary wrapper
│   ├── Footer.jsx            # Footer dengan accordion mobile
│   ├── Hero.jsx              # Hero section + YouTube embed
│   ├── InputField.jsx        # Input dengan password toggle
│   ├── MovieCard.jsx         # Movie card + badge + hover popup
│   ├── MovieRow.jsx          # Horizontal scrollable movie row
│   ├── Navbar.jsx            # Navigation bar + dropdown
│   ├── Notification.jsx      # Toast notification (Redux)
│   ├── ProtectedRoute.jsx    # Auth guard
│   └── SEO.jsx               # SEO meta component
├── css/
│   └── app.css               # Global styles & Tailwind
├── layouts/
│   ├── AuthLayout.jsx        # Layout login/register
│   └── MainLayout.jsx        # Layout utama + Notification
├── pages/
│   ├── DaftarSaya.jsx        # Watchlist page
│   ├── DashboardPage.jsx     # Admin CRUD
│   ├── FilmPage.jsx          # Film catalog
│   ├── HomePage.jsx          # Home page
│   ├── LoginPage.jsx         # Login
│   ├── NotFound.jsx          # 404 page
│   ├── ProfilePage.jsx       # User profile
│   ├── RegisterPage.jsx      # Register
│   ├── SeriesPage.jsx        # Series catalog
│   └── SubscriptionPage.jsx  # Subscription plans
├── store/
│   ├── redux/
│   │   ├── store.js          # Redux store configuration
│   │   ├── uiSlice.js        # UI state (notifikasi, search)
│   │   └── movieSlice.js     # Movie state (search, recently viewed)
│   ├── useAuthStore.js       # Zustand: auth state
│   ├── useListStore.js       # Zustand: list (legacy)
│   ├── useUIStore.js         # Zustand: UI (mute)
│   └── useWatchlistStore.js  # Zustand: watchlist (persist)
├── utilities/
│   └── auth.js               # LocalStorage auth helpers
├── App.jsx                   # Root component + routes
└── main.jsx                  # Entry point + Redux Provider
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm atau yarn

### Installation

```bash
# Clone repository
git clone https://github.com/syarif3431-create/chill_movie_react.git
cd chill_movie_react

# Install dependencies
npm install

# Buat file .env
VITE_TMDB_KEY=your_tmdb_api_key_here

# Jalankan development server
npm run dev
```

### Build for Production

```bash
npm run build
npm run preview
```

---

## 🌍 API Source

Data provided by **TMDB (The Movie Database)**:

- Website: https://www.themoviedb.org/
- API Docs: https://developer.themoviedb.org/docs

### Environment Variables

```env
VITE_TMDB_KEY=your_tmdb_api_key_here
```

> Dapatkan API key gratis di https://www.themoviedb.org/settings/api

---

## 🌐 Deployment

Project ini di-deploy menggunakan **Vercel** dengan konfigurasi SPA rewrite:

```json
{
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}
```

Tambahkan `VITE_TMDB_KEY` di Vercel → Settings → Environment Variables.

---

## 👨‍💻 Author

**Syarif Hidayat**

---

## 📝 License

This project is for educational purposes only.
