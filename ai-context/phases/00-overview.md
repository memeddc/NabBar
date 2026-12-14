# Peta Fase Development

Setiap fase menghasilkan sesuatu yang **bisa dijalankan dan diuji**, dibangun di atas fase sebelumnya. Bayangkan membangun rumah: fondasi (00–02) → struktur & kamar (03–07) → perabot pintar (08–12) → pengelola gedung (13) → finishing & serah terima (14).

| Fase | Nama | Hasil yang bisa dicoba | PRD |
|---|---|---|---|
| 00 | Fondasi repo, tooling & PWA dasar | `pnpm dev` jalan, CI hijau, design token terpasang, bisa di-install di HP | — |
| 01 | Auth, keamanan dasar, i18n, money | Daftar/login/verify en+id, header keamanan, `lib/money` teruji | AUTH, I18N |
| 02 | Skema DB inti + RLS + tes | `supabase db reset` + tes RLS hijau, seed demo | §database |
| 03 | Onboarding, workspace, RBAC, rekening, grup | Pasangan bisa bergabung, buat rekening & grup | WS, ACC, GRP |
| 04 | Transaksi & log | Catat setoran manual, riwayat, log aktivitas | TXN |
| 05 | Upload + OCR | Foto bukti → form terisi otomatis | OCR |
| 06 | Snapshot + rekonsiliasi | Upload saldo bulanan, lihat selisih | SNAP |
| 07 | Dashboard | Beranda lengkap dengan chart | DASH |
| 08 | KPR + DSS + harus-nabung | Bandingkan skenario, ranking SAW | KPR, CALC |
| 09 | Rencana pernikahan | Rencana + komponen biaya + timeline | PLAN |
| 10 | Budget bersama & split bill | Catat pengeluaran bersama, lunasi | EXP |
| 11 | Notifikasi & gamifikasi | Push, streak, badge, perayaan, rekap | NOTIF, GAME |
| 12 | Export laporan | PDF & Excel | RPT |
| 13 | Platform admin & paket | Dashboard admin, kuota, mode support | ADM, BILL |
| 14 | Polish & rilis | Lighthouse, a11y, audit keamanan, produksi | NFR |

Fase 09, 10, 12 boleh ditukar urutannya. Fase lain berurutan.

## Prompt standar untuk agent
```
Kerjakan ai-context/phases/phase-XX.md.
Baca dulu ai-context/memory/MEMORY.md dan file yang dirujuk di bagian "Baca dulu".
Ikuti skill feature-workflow. Tulis rencana singkat dulu, lalu kerjakan.
Berhenti setelah semua acceptance criteria terpenuhi, jalankan skill security-review, update memory/progress.md, lalu laporkan:
(1) apa yang selesai, (2) langkah uji manual, (3) yang belum/temuan.
```

## Definition of Done (berlaku untuk SEMUA fase)
- [ ] Semua acceptance criteria fase terpenuhi.
- [ ] `pnpm typecheck && pnpm lint && pnpm test && pnpm test:rls && pnpm i18n:check && pnpm build` lulus.
- [ ] Tidak ada string UI hardcode; en & id lengkap.
- [ ] UI dicek di 360 / 768 / 1280 px, light & dark.
- [ ] Checklist `security-review` ditulis di deskripsi PR tanpa ❌ di A–D.
- [ ] `specs/database.md` diperbarui bila skema berubah.
- [ ] `memory/progress.md` diperbarui (tabel + log sesi); keputusan baru di `decisions.md`; jebakan baru di Gotchas.
- [ ] Tidak ada pekerjaan di luar scope fase (kalau perlu, catat sebagai saran).

## Lingkungan
- Lokal: Supabase CLI (`supabase start`), `.env.local`.
- Preview (Vercel): project Supabase **staging** terpisah.
- Produksi: Supabase Pro (Singapore) + Vercel Pro; dibuat di fase 14.
