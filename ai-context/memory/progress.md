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
