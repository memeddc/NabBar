# MEMORY — Ingatan Proyek

> File ini dibaca agent di AWAL setiap sesi. Isinya hal yang harus selalu diingat.
> Agent WAJIB menambah bagian **Gotchas** setiap kali menemukan jebakan baru, dan memperbarui **Status singkat** di akhir sesi.

## Identitas
- Produk: **Nabung Bareng** (nama sementara) — PWA tabungan untuk pasangan. Masing-masing menabung di rekening sendiri; aplikasi menyatukan pencatatan, progres tujuan, dan alat bantu keputusan (KPR/DSS).
- Pemilik: Toto. Target: produk SaaS internasional (mulai Indonesia, bahasa en + id).
- Model bisnis: SaaS multi-tenant (1 DB bersama, isolasi per `workspace_id` + RLS), siap white-label nanti. Lihat `decisions.md` ADR-004.

## Stack (TERKUNCI — jangan ganti tanpa ADR baru)
| Lapisan | Pilihan |
|---|---|
| Framework | Next.js App Router, TypeScript `strict`, React Server Components |
| UI | Tailwind CSS + shadcn/ui, ikon lucide-react, animasi `motion` (framer-motion), `canvas-confetti`, `vaul` (drawer), `sonner` (toast) |
| Form & validasi | React Hook Form + Zod (skema Zod dipakai bersama client & server) |
| Data | Supabase: Postgres, Auth, Storage, RLS, pg_cron, pg_net. Client: `@supabase/ssr` |
| i18n | `next-intl`, locale `en` (fallback) dan `id` |
| PWA | Serwist (`@serwist/next`), dipasang sejak fase 00 |
| Chart | Recharts |
| Export | `@react-pdf/renderer`, `exceljs` |
| Push | Web Push (VAPID) + library `web-push` |
| Test | Vitest (unit), Playwright (e2e), pgTAP atau Vitest+2 user untuk tes RLS |
| Lint | ESLint, Prettier, `tsc --noEmit`, `supabase db lint` |
| Deploy | Vercel (**Pro** untuk produksi — Hobby tidak boleh komersial), Supabase Pro (region Singapore) |
| Package manager | pnpm |

## Struktur folder kode
```
app/[locale]/(marketing)/...     landing, legal
app/[locale]/(auth)/...          login, register, reset
app/[locale]/(app)/...           halaman setelah login (butuh workspace)
app/[locale]/admin/...           platform admin
app/api/...                      route handler (ocr, cron, export, push)
components/ui/                   shadcn primitives (jangan diubah sembarangan)
components/<domain>/             komponen per domain (dashboard, transactions, kpr, ...)
lib/supabase/                    client server/browser/admin + tenant resolver
lib/auth/                        guard: requireUser, requireMember, requireAdmin
lib/money/                       helper uang (lihat skill money-and-i18n)
lib/finance/                     rumus murni + test
lib/validation/                  skema Zod per domain
lib/achievements/                definisi badge & XP
server/actions/<domain>.ts       server actions
messages/{en,id}.json            terjemahan
supabase/migrations/             SATU-SATUNYA cara mengubah skema
supabase/tests/                  tes RLS
config/regional/{country}.ts     default per negara
config/tenants/{tenant}.ts       branding per tenant
```

## Konvensi
- Nama tabel/kolom: `snake_case`, tabel jamak (`transactions`). Enum: `snake_case`.
- Nama file komponen: `kebab-case.tsx`; komponen `PascalCase`.
- Semua uang: `amount_minor bigint` + `currency char(3)`. TIDAK ADA float untuk uang. Lihat skill `money-and-i18n`.
- Semua string UI lewat `next-intl`. Kunci terjemahan: `domain.halaman.elemen` (mis. `transactions.form.amountLabel`).
- Server action mengembalikan `Result<T>` = `{ ok: true, data } | { ok: false, error: { code, messageKey } }`. Jangan lempar error mentah DB ke client.
- Commit: Conventional Commits (`feat(transactions): ...`). Satu fase = satu branch `phase-XX-nama`.
- Tanggal: simpan `timestamptz` (UTC) atau `date`; hitung "bulan ini" pakai `profiles.timezone`.

## ATURAN MATI (jangan pernah dilanggar)
1. RLS aktif di SEMUA tabel `public`. Tabel baru tanpa RLS = PR ditolak.
2. `SUPABASE_SERVICE_ROLE_KEY` hanya di server, hanya di `lib/supabase/admin.ts`, hanya untuk cron/webhook/admin yang sudah dicek. Tidak pernah diimpor ke komponen client.
3. Auth di server SELALU `supabase.auth.getUser()` (memvalidasi ke server Auth), BUKAN `getSession()`.
4. Tidak ada yang boleh mengubah data keuangan milik orang lain — termasuk owner workspace. Lihat `specs/rbac.md`.
5. Mutasi keanggotaan (undang, terima, ubah role, keluarkan) HANYA lewat fungsi RPC, bukan insert/update langsung.
6. Data keuangan tidak pernah tampil di push notification lock screen (tanpa nominal) kecuali user menyalakan setting.
7. Hasil OCR = data tidak tepercaya: validasi Zod, wajib dikonfirmasi user, tidak pernah disimpan otomatis.
8. Bucket storage selalu privat; akses file lewat signed URL ≤ 60 detik.
9. Tidak ada secret di repo. `.env*` di `.gitignore`; contoh di `.env.example`.
10. Platform admin tidak bisa membaca data keuangan tanpa `support_grants` aktif.

## Peta skill (pakai sesuai pekerjaan)
| Pekerjaan | Skill |
|---|---|
| Fitur baru end-to-end | `feature-workflow` |
| Tabel, kolom, RLS, RPC, trigger | `supabase-db` |
| Server action / route handler | `secure-server-code` |
| Nominal uang, format angka/tanggal, teks UI | `money-and-i18n` |
| Halaman / komponen UI | `ui-components` |
| Upload foto, OCR | `ocr-upload` |
| Rumus keuangan | `finance-formulas` |
| Notifikasi, badge, streak, perayaan | `notifications-gamification` |
| Sebelum PR / akhir fase | `security-review` |

## Status singkat
- Fase saat ini: **01 — review**. Auth en/id dan tes lokal lulus. Uji perangkat di Vercel ditunda sampai deployment.
- Terakhir diperbarui: 2026-12-14.

## Gotchas (jebakan yang sudah ditemukan)
- View Postgres secara default mem-bypass RLS. Selalu buat dengan `with (security_invoker = true)`.
- `security definer` function wajib `set search_path = ''` dan memakai nama tabel lengkap (`public.x`).
- Update via supabase-js dengan `.select()` mengharuskan baris baru juga lolos policy SELECT — soft delete lewat RPC, bukan update langsung.
- Batas body request Vercel 4,5 MB → upload file langsung client → Supabase Storage, jangan lewat API route.
- iOS hanya menerima Web Push jika PWA sudah di-install ke Home Screen (iOS 16.4+).
- Vercel Cron di paket Hobby hanya harian → penjadwal pakai Supabase pg_cron + pg_net.
- Integrasi `@serwist/next` memakai Webpack. Uji instalasi dan fallback offline dengan build produksi karena mode dev tidak mendaftarkan service worker.
- Cloud dapat memblokir registry ECR Supabase. Bila perlu, pakai registry resmi Docker Hub dengan `SUPABASE_INTERNAL_IMAGE_REGISTRY=docker.io pnpm exec supabase start`. Jika disk Docker tidak cukup untuk seluruh stack, `pnpm exec supabase db start` cukup untuk tes skema dan pgTAP.
- Template email lokal di-mount ke Kong dan perlu dapat dibaca container. Bila Docker memakai proxy, pastikan GoTrue bisa mengakses host Kong dan loopback di jaringan internal. Verifikasi dengan alur email nyata di Mailpit karena pemeriksaan kesehatan container dapat membaca proxy secara berbeda.
- (tambahkan temuan baru di sini)
