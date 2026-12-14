# Fase 07 — Dashboard

## Tujuan
Beranda yang menjawab "kita sudah sampai mana?" dalam 5 detik.

## Baca dulu
PRD §7.8 DASH · `specs/design-system.md` §1, §6–7 · skill `ui-components`, `finance-formulas` §7.

## Tugas
1. RPC `get_dashboard_summary(ws, from, to)` — satu round trip: total terverifikasi, total tercatat, kontribusi per anggota, progres per grup (+ rata 3 bulan), tren 12 bulan, rekening belum snapshot bulan ini. View pendukung pakai `security_invoker`.
2. Layout mobile (urutan): Kartu total (display, count-up, dua angka berdampingan: "Terverifikasi" & "Tercatat", info ⓘ menjelaskan bedanya) → banner pengingat snapshot bila ada yang belum → progres grup (kartu horizontal scroll) → kontribusi (donut, warna person-a/person-b, label "kontribusi kalian") → tren (area chart) → aktivitas terakhir.
3. Desktop: grid 12 kolom sesuai skill `ui-components`.
4. Mode sembunyikan nominal (ikon mata, simpan di localStorage) berlaku untuk semua `AmountText`.
5. Filter periode (bulan ini, 3/6/12 bulan, custom), anggota, grup.
6. Skeleton untuk tiap kartu; empty state dashboard baru dengan langkah "mulai dari sini".
7. Ruang untuk kartu streak/level/badge (placeholder, diisi fase 11).

## Di luar scope
Gamifikasi (11).

## Acceptance criteria
- [ ] Dashboard memuat dengan 1 query utama (cek Network/log); LCP < 2,5 dtk di throttling "Fast 4G".
- [ ] Angka dashboard sama dengan perhitungan manual dari seed (tulis tes integrasi RPC).
- [ ] Chart punya ringkasan teks untuk pembaca layar.
- [ ] Tampilan rapi di 360 / 768 / 1280 px, light & dark.
