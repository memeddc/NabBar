---
name: ui-components
description: Cara membangun halaman dan komponen UI Nabung Bareng sesuai design system — netral, responsif, aksesibel, dengan state loading/empty/error. Pakai setiap kali membuat atau mengubah UI.
---

# UI Components

Sumber aturan visual: `ai-context/specs/design-system.md`. Skill ini adalah cara kerjanya.

## Langkah
1. **Cek komponen yang sudah ada** di `components/ui` (shadcn) dan `components/<domain>` sebelum membuat yang baru.
2. **Server dulu.** Halaman = React Server Component yang mengambil data; bagian interaktif dipisah ke komponen `'use client'` sekecil mungkin.
3. **Token, bukan warna mentah.** Pakai kelas Tailwind yang dipetakan ke CSS variable (`bg-surface`, `text-muted`, `bg-primary`). Dilarang `#hex` atau `text-green-600` langsung di komponen.
4. **Uang selalu `<AmountText>`, input uang selalu `<AmountInput>`.**
5. **Teks selalu `t('...')`** — en + id ditambahkan bersamaan.
6. **Empat state wajib** untuk setiap data: loading (Skeleton bentuknya mirip konten), empty (`<EmptyState mascot="..." />` + 1 aksi), error (pesan + tombol coba lagi), sukses.
7. **Form:** React Hook Form + skema Zod yang sama dengan server. Mobile → `Drawer` (bottom sheet); desktop ≥1024 → `Dialog`. Gunakan komponen `ResponsiveModal` yang memilih otomatis. Tombol submit menampilkan spinner kecil dan disabled saat proses.
8. **Mutasi:** panggil server action, tampilkan toast sukses/error, optimistic update bila aman.
9. **Izin:** `const can = usePermissions(workspace)`; sembunyikan aksi yang tidak boleh (`can('transaction.create')`). Ini kenyamanan, keamanan tetap di server.

## Layout
- `app/[locale]/(app)/layout.tsx`: `AppShell` = header + konten + `BottomNav` (< 1024) / `Sidebar` (≥ 1024).
- Konten: `max-w-[1200px] mx-auto px-4 md:px-6`, jarak antarseksi `space-y-6`.
- Dashboard desktop: `grid grid-cols-12 gap-4` (kartu total `col-span-12 lg:col-span-8`, streak/badge `lg:col-span-4`).
- Daftar panjang: virtualisasi bila > 200 item atau infinite scroll dengan cursor (`txn_date`, `id`).

## Pola khusus
- **Total di header dashboard:** angka `display`, count-up animasi, ikon mata untuk sembunyikan.
- **Kartu grup:** klik membuka detail grup (riwayat grup + kalkulator harus-nabung).
- **Tombol + Setor:** membuka sheet dengan dua pilihan besar: "Foto bukti" (default) dan "Isi manual".
- **Chart (Recharts):** warna dari token (`--person-a`, `--person-b`, warna grup), tooltip memakai `AmountText`, sertakan ringkasan teks untuk pembaca layar.
- **Tabel di mobile** berubah menjadi daftar kartu.

## Checklist sebelum selesai
- [ ] 360 px tidak ada scroll horizontal; 768 & 1280 px rapi.
- [ ] Light & dark mode benar.
- [ ] Navigasi keyboard lengkap, fokus terlihat, ikon punya `aria-label`.
- [ ] Kontras teks AA.
- [ ] `prefers-reduced-motion` dihormati.
- [ ] Teks en & id muat (teks Indonesia biasanya ±20% lebih panjang — cek tombol tidak terpotong).
- [ ] Tidak ada string hardcode, tidak ada warna mentah.
