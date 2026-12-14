# Fase 14 — Polish PWA, Aksesibilitas, Performa, Audit Keamanan, Rilis Produksi

## Tujuan
Dari "jalan" menjadi "siap dijual": cepat, bisa di-install, aksesibel, lolos audit keamanan, dan hidup di produksi.

## Baca dulu
PRD §8 · `specs/security.md` (seluruhnya) · skill `security-review`, `ui-components`.

## Tugas
**PWA**
1. (PWA dasar sudah ada sejak fase 00.) Lengkapi Serwist: runtime cache font/gambar statis, halaman offline final dengan maskot `sleepy`, update prompt "Versi baru tersedia"; verifikasi ulang data & API tetap network-only.
2. Manifest final: ikon desain final 192/512/maskable, screenshot untuk install UI, shortcuts "Setor" & "Snapshot", splash iOS.
3. Tombol/prompt install yang sopan (muncul setelah 2 kunjungan atau setelah setoran pertama).
4. Saat logout: hapus runtime cache.

**Kualitas**
5. Lighthouse mobile: Performance ≥ 90, Accessibility ≥ 95, Best Practices ≥ 95, PWA lulus — untuk landing, login, dashboard.
6. Audit a11y dengan axe (Playwright) di semua halaman utama → 0 pelanggaran serius.
7. Bundle: analisa, lazy-load chart, perayaan, export UI; JS awal dashboard < 200 KB gzip.

**Keamanan**
8. Jalankan `security-review` pada seluruh codebase (bukan hanya diff) + uji manual F di skill.
9. Tes penetrasi ringan: OWASP ZAP baseline scan ke staging; perbaiki temuan medium ke atas.
10. Verifikasi header di produksi (securityheaders.com target A).
11. Supabase produksi: PITR aktif, leaked password protection aktif, SMTP kustom (agar email tidak masuk spam & tidak kena limit), redirect URL hanya domain produksi, Security & Performance Advisor bersih.

**Legal & rilis**
12. Halaman kebijakan privasi & syarat layanan (en/id), tautan di footer & register (checkbox setuju).
13. Hapus akun & export data pribadi di Pengaturan (PRD AUTH-06).
14. Setup produksi: Vercel Pro, domain, env Production terpisah dari Preview, pg_cron & Vault di produksi, VAPID produksi.
15. Monitoring: error tracking tanpa PII (mis. Sentry dengan scrubbing), uptime check.
16. README final: setup, env, deploy, tambah tenant, runbook insiden singkat (rotasi key, cabut sesi).

## Acceptance criteria
- [ ] Skor Lighthouse tercapai (lampirkan screenshot di PR).
- [ ] 0 temuan high/critical dari audit & ZAP.
- [ ] Aplikasi bisa di-install di Android & iOS, offline menampilkan halaman offline (bukan error).
- [ ] Alur lengkap di produksi: daftar → undang pasangan → setor via foto → snapshot → dashboard → KPR → push diterima.
- [ ] `memory/progress.md` semua fase `done`.
