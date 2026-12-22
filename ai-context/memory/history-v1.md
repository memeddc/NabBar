# Riwayat v1 — bukan progres aktif

Diarsipkan 2026-12-22 saat pemilik meminta pembangunan ulang. Nomor fase pada bagian di bawah mengacu roadmap v1. Kode lama sudah dihapus pada commit 5318999; catatan keberhasilan ini tidak mengesahkan implementasi v2.

Implementasi terdahulu terdapat pada riwayat Git, antara lain e1e3c79 (main lama), PR #1 untuk fondasi dan PR #8 untuk auth. Draft migration yang dibuat di workspace sementara pada sesi terhenti tidak pernah menjadi schema aplikasi baru dan tidak diterapkan ke Supabase oleh agent.

# Progress

Status: `todo` · `in-progress` · `review` · `done` · `blocked`

| Fase | Nama | Status | Branch/PR | Catatan |
|---|---|---|---|---|
| 00 | Fondasi repo, tooling & PWA dasar | review | [#1](https://github.com/memeddc/NabBar/pull/1) | PR sudah di-merge; uji perangkat ditunda sampai deploy Vercel |
| 01 | Auth, keamanan dasar, i18n, money | review | `phase-01-auth` | Alur auth en/id dan pemeriksaan lokal lulus |
| 02 | Skema database inti + RLS + tes | todo | | |
| 03 | Onboarding, workspace, RBAC, rekening, grup | todo | | |
| 04 | Transaksi manual, riwayat, log aktivitas | todo | | |
| 05 | Upload bukti + OCR autofill | todo | | |
| 06 | Snapshot saldo + rekonsiliasi | todo | | |
| 07 | Dashboard | todo | | |
| 08 | Kalkulator KPR + DSS (SAW) + harus-nabung | todo | | |
| 09 | Rencana pernikahan | todo | | |
| 10 | Budget bersama & split bill | todo | | |
| 11 | Notifikasi (in-app + push) & gamifikasi | todo | | |
| 12 | Export laporan PDF/Excel | todo | | |
| 13 | Platform admin, paket & kuota, mode support | todo | | |
| 14 | Polish PWA, a11y, performa, audit keamanan, deploy produksi | todo | | |

---

## Log sesi

### 2026-12-14 — Perbaikan instalasi pnpm
- Selesai: samakan deklarasi Supabase CLI di `package.json` dengan versi 3.6.0 di lockfile setelah merge Dependabot. Instalasi `pnpm install --frozen-lockfile` lulus.

### 2026-12-14 — Fase 01
- Selesai: routing en/id, registrasi email, verifikasi, login, logout, reset, guard dengan sesi server, header keamanan, dan helper uang berbasis bigint. Guard workspace/admin menolak akses sampai skema tersedia.
- Verifikasi: 46 tes unit, 9 tes Chromium, 3 pemeriksaan pgTAP, lint skema, typecheck, ESLint, i18n (55 kunci), build, dan audit produksi lulus. Alur auth lengkap berjalan di kedua bahasa dengan GoTrue dan Mailpit lokal. Tes browser juga memeriksa cookie sesi, CSP, dan layout auth 360/768/1280 px dalam kedua tema.
- Belum: review PR. Kontak keamanan resmi, konfigurasi auth hosted, dan pengujian perangkat pada Vercel menunggu tahap deployment sesuai arahan pemilik.
- Keputusan/temuan: lihat ADR-016 dan Gotchas untuk cookie server, verifikasi melalui POST, dan proxy internal Supabase.

### 2026-12-14 — Fase 00
- Selesai: scaffold Next.js, tooling, Supabase lokal, CI, Dependabot, token warna Vow, dan PWA. Build produksi, TypeScript, ESLint, 28 tes kontras/sinkronisasi warna, kesetaraan 17 kunci terjemahan, dan 4 tes Chromium lulus. Chromium memeriksa layout 360/768/1280 px dalam kedua tema, manifest, aktivasi service worker, dan fallback offline tanpa cache API. Chromium melaporkan manifest valid dan tanpa error instalasi. Tes pgTAP (3), lint skema, pembuatan tipe database, audit dependensi produksi, dan Gitleaks juga lulus.
- Belum: Instalasi standalone dan uji mode pesawat di preview Vercel pada Android Chrome dan iOS Safari. Repository belum memiliki deployment Vercel atau proteksi branch main. Kontak publik security.txt belum ditetapkan.
- Keputusan/temuan: lihat ADR-014 dan ADR-015 untuk pemetaan warna dan strategi offline.
- Langkah berikutnya: verifikasi kriteria penerimaan Fase 00 yang tersisa.
Tambahkan entri di ATAS (terbaru di atas). Format:

```
### YYYY-MM-DD — Fase XX
- Selesai: ...
- Belum: ...
- Keputusan/temuan: ... (juga catat di decisions.md / Gotchas bila perlu)
- Langkah berikutnya: ...
```


## Catatan lingkungan lama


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
