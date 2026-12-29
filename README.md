# EVENTORA – Event Organizer Management System

**Tagline:** Plan Smart. Design Better. Execute Perfectly.

Sistem manajemen event organizer profesional untuk acara pendidikan, olimpiade sains, kompetisi akademik, seminar, dan acara outdoor skala besar.

## Cara Menjalankan

```bash
# 1. Masuk ke folder project
cd eventora

# 2. Install dependencies
npm install

# 3. Jalankan development server
npm run dev
```

Buka browser: **http://localhost:3000**

Di halaman login, klik **Sign In** (kredensial sudah terisi otomatis).

## Fitur Phase 1 yang Sudah Jadi

- Login (demo)
- Executive Dashboard + chart
- CRM & Lead Pipeline
- Manajemen Proyek (list + detail + tasks)
- Sidebar responsif (dark navy + electric blue)
- Sample data realistis

## Struktur Folder

```
src/
├── app/
│   ├── dashboard/     → Dashboard utama
│   ├── crm/           → Lead pipeline
│   ├── projects/      → Daftar & detail proyek
│   └── login/         → Halaman login
├── components/layout/ → Sidebar & layout
├── data/              → Sample data
├── lib/               → Utility functions
└── types/             → TypeScript types
```

## Tech Stack

- Next.js 16 (App Router)
- React 19 + TypeScript
- Tailwind CSS 4
- Recharts (chart)
- Lucide React (icons)

## Langkah Selanjutnya

1. Integrasi Supabase (auth + database)
2. Role-Based Access Control
3. Venue Designer 2D (Konva.js)
4. Modul lainnya sesuai spesifikasi

---

Dibuat sebagai fondasi production-ready untuk EVENTORA.
