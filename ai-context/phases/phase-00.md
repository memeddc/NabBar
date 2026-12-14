# Fase 00 — Fondasi Repo & Tooling

## Tujuan
Repo siap dikembangkan dengan aman dan konsisten: semua alat terpasang, CI berjalan, design token tersedia. Belum ada fitur.

## Baca dulu
`memory/MEMORY.md` (stack, struktur folder, konvensi) · `specs/design-system.md` §2–5 · `specs/security.md` §2 Operasional.

## Tugas
1. Init Next.js (App Router, TS strict, ESLint, `src/` TIDAK dipakai — ikuti struktur di MEMORY), pnpm.
2. Tailwind + shadcn/ui (init, style default). Petakan semua token warna `design-system.md` ke CSS variable light/dark dan ke `tailwind` theme (`bg-surface`, `text-muted`, `bg-primary`, `text-celebrate`, `bg-person-a`, ...). Font Plus Jakarta Sans via `next/font`. Dark mode berbasis class + `next-themes`.
3. Pasang dependensi inti: `@supabase/ssr`, `@supabase/supabase-js`, `zod`, `react-hook-form`, `@hookform/resolvers`, `next-intl`, `motion`, `lucide-react`, `sonner`, `vaul`, `recharts`, `server-only`. Dev: `vitest`, `@testing-library/react`, `playwright`, `prettier`, `prettier-plugin-tailwindcss`.
4. Supabase CLI: `supabase init`, konfigurasi lokal, folder `supabase/migrations`, `supabase/tests`.
5. Struktur folder kosong sesuai MEMORY + file placeholder `lib/tenant/index.ts` dengan `resolveTenant()` yang mengembalikan tenant `default` dari env (satu-satunya tempat membaca `NEXT_PUBLIC_SUPABASE_*`).
6. Script `package.json`: `dev`, `build`, `typecheck`, `lint`, `format`, `test`, `test:rls` (`supabase test db`), `test:e2e`, `i18n:check` (script node membandingkan kunci `messages/en.json` vs `id.json`), `db:types`.
7. `.env.example` dengan semua variabel (lihat daftar di bawah); `.gitignore` mencakup `.env*` kecuali example.
8. GitHub Actions `ci.yml`: install → typecheck → lint → unit test → supabase start + `test:rls` → `i18n:check` → build → `pnpm audit --prod --audit-level=high` → gitleaks.
9. Dependabot (npm, github-actions) mingguan.
10. Halaman sementara `/` yang menampilkan contoh token: kartu, tombol primary, teks muted, badge celebrate, di light & dark — untuk memeriksa warna.
11. Buat `CLAUDE.md` & `AGENTS.md` di root sesuai `ai-context/README.md`.
12. **PWA dasar (sejak awal, supaya bisa dites di HP di setiap fase):**
    - `app/manifest.ts` (nama, short_name, `display: standalone`, `start_url`, theme/background color dari token, ikon 192/512 + maskable — ikon sementara boleh polos dengan inisial).
    - Serwist (`@serwist/next`): service worker di `app/sw.ts`, precache app shell & aset statis, **network-only untuk data & API**, halaman `/offline` sederhana.
    - Service worker dinonaktifkan saat `pnpm dev` (aktif di build produksi/preview) agar tidak mengganggu development.
    - `apple-touch-icon` + meta `apple-mobile-web-app-capable`.
    - Struktur `sw.ts` disiapkan agar handler `push` & `notificationclick` bisa ditambahkan di fase 11 tanpa mengubah konfigurasi.

### Variabel env
```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
NEXT_PUBLIC_APP_URL=
OCR_PROVIDER=gemini
OCR_API_KEY=
CRON_SECRET=
NEXT_PUBLIC_VAPID_PUBLIC_KEY=
VAPID_PRIVATE_KEY=
VAPID_SUBJECT=mailto:
```

## Di luar scope
Auth, DB, i18n routing (fase 01–02).

## Acceptance criteria
- [ ] `pnpm dev` menampilkan halaman token yang benar di light & dark.
- [ ] CI berjalan dan hijau di PR.
- [ ] `grep -rn "NEXT_PUBLIC_SUPABASE" --include=*.ts* . | grep -v lib/tenant | grep -v node_modules` → kosong.
- [ ] `CLAUDE.md`, `AGENTS.md`, `.env.example` ada.
- [ ] Preview deploy di Vercel bisa di-install di Android (Chrome: "Install app") dan iOS (Safari: "Add to Home Screen"), terbuka tanpa address bar.
- [ ] Mode pesawat setelah install → halaman `/offline`, bukan error browser.
- [ ] Chrome DevTools → Application → Manifest tanpa error; Service Worker berstatus activated.
