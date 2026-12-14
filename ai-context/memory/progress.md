# Progress

Status: `todo` · `in-progress` · `review` · `done` · `blocked`

| Fase | Nama | Status | Branch/PR | Catatan |
|---|---|---|---|---|
| 00 | Fondasi repo, tooling & PWA dasar | review | [#1](https://github.com/memeddc/NabBar/pull/1) | Penerimaan perangkat di preview Vercel masih tertunda |
| 01 | Auth, keamanan dasar, i18n, money | todo | | |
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
