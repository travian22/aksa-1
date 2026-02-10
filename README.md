# AKSA Frontend

Aplikasi dashboard admin modern yang dibangun menggunakan **React 18** dan **Vite**. Menyediakan fitur manajemen user, activity log, profil, serta tampilan dashboard dengan statistik dan chart.

## Tech Stack

| Teknologi | Versi |
|---|---|
| React | 18.3 |
| Vite | 6.0 |
| Tailwind CSS | 3.4 |
| React Router DOM | 6.28 |
| Lucide React | 0.460 |

## Fitur Utama

- **Autentikasi** — Login/logout dengan penyimpanan sesi di `localStorage`
- **Dashboard** — Statistik user (total, active, inactive, admin) dengan bar chart & donut chart murni CSS
- **Manajemen User** — CRUD user, pencarian, pagination, tampilan tabel & kartu
- **Activity Log** — Riwayat aktivitas user (tambah, edit, hapus)
- **Profil** — Halaman edit profil pengguna
- **Dark Mode** — Tema light / dark / system dengan toggle
- **Command Palette** — Navigasi cepat via keyboard shortcut (`Ctrl+K`)
- **Export CSV** — Ekspor data user ke file CSV
- **Toast Notification** — Notifikasi in-app untuk feedback aksi
- **Responsive** — Layout mobile-friendly dengan sidebar collapsible
- **Skeleton Loading** — Placeholder skeleton saat data dimuat

## Struktur Folder

```
src/
├── components/
│   ├── CommandPalette.jsx        # Command palette (Ctrl+K)
│   ├── layout/                   # MainLayout, Navbar, Sidebar, ThemeToggle
│   ├── routing/                  # PrivateRoute (guard)
│   ├── ui/                       # Komponen reusable (Button, Card, Modal, dll)
│   └── users/                    # Komponen khusus halaman users
├── contexts/                     # React Context (Auth, Theme, Toast, Activity)
├── data/                         # Mock data
├── hooks/                        # Custom hooks
├── pages/                        # Halaman utama (Dashboard, Users, Activity, Profile, Login)
└── utils/                        # Utilitas (exportCSV)
```

## Prasyarat

- **Node.js** ≥ 18
- **npm** atau **yarn**

## Instalasi & Menjalankan

```bash
# 1. Clone repository
git clone <repo-url>
cd aksa-fe

# 2. Install dependencies
npm install

# 3. Jalankan development server
npm run dev
```

Aplikasi akan berjalan di `http://localhost:5173`.

## Login Default

| Username | Password |
|---|---|
| `admin` | `123` |

## Scripts

| Perintah | Deskripsi |
|---|---|
| `npm run dev` | Menjalankan development server |
| `npm run build` | Build untuk production |
| `npm run preview` | Preview hasil build |

## Deployment

Project ini sudah dikonfigurasi untuk deploy ke **Vercel** dengan SPA rewrite (`vercel.json`). File `_redirects` juga tersedia untuk deployment di **Netlify**.

```bash
npm run build
```

Output build berada di folder `dist/`.

## Path Alias

Gunakan `@/` sebagai alias untuk folder `src/`:

```jsx
import { Button } from '@/components/ui';
```
