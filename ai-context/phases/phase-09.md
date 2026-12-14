# Fase 09 — Rencana Pernikahan

## Tujuan
Pasangan merencanakan biaya pernikahan komponen demi komponen dan tahu berapa yang harus ditabung tiap bulan sampai hari H.

## Baca dulu
PRD §7.11 PLAN · skill `finance-formulas` §6 · `specs/database.md` event_plans.

## Tugas
1. Migration `event_plans`, `event_plan_items` + RLS (owner/partner tulis, semua anggota baca) + log.
2. Template komponen per locale di `config/plan-templates/wedding.{en,id}.ts` (nama, kategori, urutan).
3. Buat rencana: nama, tanggal acara, pilih komponen dari template (centang), kontribusi lain; otomatis membuat atau menautkan grup tabungan.
4. Halaman rencana: ringkasan (estimasi, aktual, dibayar, sisa kebutuhan, setoran/bulan sampai hari H, hitung mundur hari), daftar komponen per kategori dengan status chip (todo/booked/paid), edit inline nominal, vendor, jatuh tempo.
5. Timeline jatuh tempo (urut tanggal, tanda lewat jatuh tempo).
6. Arsitektur generik: `type` rencana + template terdaftar di satu registry agar tipe lain mudah ditambah.

## Acceptance criteria
- [ ] Membuat rencana dari template id menghasilkan komponen bahasa Indonesia; en menghasilkan versi Inggris.
- [ ] Setoran/bulan berubah saat estimasi atau kontribusi lain diubah.
- [ ] Grup tertaut menampilkan target = sisa kebutuhan.
- [ ] Test unit perhitungan ringkasan.
