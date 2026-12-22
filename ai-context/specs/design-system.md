# Design System

## 0. Cara memakai spesifikasi pada roadmap v2.2

Dokumen ini adalah kontrak produk akhir, bukan instruksi membangun semua bagian sekarang. Alokasi dan urutan aktif ada di [overview](../phases/00-overview.md). Buat hanya bagian yang langsung dipakai fitur berjalan; kontrol keamanan untuk bagian itu harus lengkap sejak awal. Jangan membuat stub, helper, tabel atau UI masa depan supaya dokumen tampak sudah terimplementasi.


## 1. Konsep: "Calm money, warm moments"
Uang itu topik yang bikin tegang. Jadi tampilan dasar **tenang dan netral** (seperti buku catatan bersih), sedangkan momen pencapaian **hangat dan meriah** (confetti, maskot, warna amber).
Bayangkan kafe minimalis: dinding krem, meja kayu, semuanya kalem — lalu barista berteriak riang saat pesananmu jadi. Tenang 95% waktu, meriah di 5% momen yang tepat.

Prinsip:
1. **Angka adalah pahlawan.** Nominal besar, jelas, angka tabular (digit sejajar), jarang ada hiasan di sekitarnya.
2. **Satu aksi utama per layar.** Contoh: di Beranda, tombol utama adalah "+ Setor".
3. **Bingkai "kita", bukan "aku vs kamu".** Kontribusi ditampilkan berdampingan dan setara, tanpa peringkat.
4. **Tidak menghakimi.** Tidak ada merah besar karena "kurang menabung". Merah hanya untuk error & aksi destruktif.
5. **Cepat dicatat.** Form muncul sebagai bottom sheet, field minimum, isian manual dan lampiran gambar opsional.

## 2. Warna (token CSS variable, dipakai lewat Tailwind)
Palet logo Vow: Deep Indigo `#28265E`, Coral `#FF6B55`, Rose Gold `#FFA089`, dan Warm Off-White `#F8F7F4`. Indigo dan off-white menjadi dasar UI. Warna turunan coral dan rose gold dipakai untuk perayaan dan warna anggota. Gunakan varian token untuk teks agar kontras tetap memadai.

| Token | Light | Dark | Pakai untuk |
|---|---|---|---|
| `--background` | `#F8F7F4` | `#141222` | latar halaman |
| `--surface` | `#FFFFFF` | `#211E32` | kartu, sheet |
| `--surface-muted` | `#F0EDE8` | `#2D293E` | latar input, chip |
| `--border` | `#E3DED8` | `#3C384D` | garis |
| `--text` | `#1C1930` | `#F8F7F4` | teks utama |
| `--text-muted` | `#57534E` | `#BAB4C6` | teks sekunder (kontras ≥ 4.5:1) |
| `--primary` | `#28265E` | `#C2BDF3` | tombol utama, progress, link |
| `--primary-foreground` | `#FFFFFF` | `#141222` | teks di atas primary |
| `--primary-soft` | `#EEEDF8` | `#322D50` | latar highlight lembut |
| `--celebrate` | `#9F442F` | `#FFA089` | streak, badge, confetti — JARANG dipakai |
| `--danger` | `#B42318` | `#FF817D` | error, hapus |
| `--warning` | `#9A470B` | `#FDB022` | DTI waspada, budget 80% |
| `--success` | `#27604A` | `#8BD4AE` | status berhasil |
| `--person-a` | `#54518A` | `#B4AEE7` | anggota pertama di chart |
| `--person-b` | `#A4493A` | `#FFA089` | anggota kedua di chart |

Warna grup tujuan (pilihan user, semua muted): `#2F5D50`, `#5B6B8C`, `#B5694B`, `#7A6A9E`, `#A07D2E`, `#3F7A8C`, `#8C5B6B`, `#6B7A3F`.
Warna anggota sengaja tidak biru/pink supaya tidak terikat stereotip gender.
Semua pasangan teks/latar wajib lolos WCAG AA (cek dengan alat kontras saat menambah token).

## 3. Tipografi
- Font: **Plus Jakarta Sans** (lewat `next/font`, subset latin + latin-ext). Fallback: `system-ui`. Untuk locale non-Latin nanti: Noto Sans (subset terkait).
- Angka uang: `font-variant-numeric: tabular-nums` (kelas `tabular-nums`) supaya digit tidak "bergoyang" saat angka berubah.
- Skala: `display 36/40 semibold` (total tabungan) · `h1 24/32` · `h2 20/28` · `h3 16/24 semibold` · `body 15/22` · `small 13/18` · `caption 12/16`.
- Ukuran input minimal 16 px (mencegah auto-zoom di iOS).

## 4. Spasi, radius, bayangan
- Grid 4 px. Padding kartu 16 (mobile) / 20 (desktop). Jarak antarseksi 24.
- Radius: kartu 16, input/tombol 12, chip 999.
- Bayangan sangat halus: `0 1px 2px rgb(0 0 0 / .04), 0 1px 1px rgb(0 0 0 / .03)`. Dark mode: tanpa bayangan, pakai border.

## 5. Layout responsif
| Breakpoint | Navigasi | Konten |
|---|---|---|
| < 640 px (HP) | Bottom nav 5 item: Beranda · Riwayat · **[+] Setor** (tombol tengah menonjol) · Tujuan · Lainnya | 1 kolom, form di bottom sheet (vaul) |
| 640–1023 px | Bottom nav | 2 kolom kartu di dashboard |
| ≥ 1024 px | Sidebar kiri (ikon + label), tombol "+ Setor" di atas sidebar | max-width 1200, grid 12 kolom, form di dialog |

- Safe area iOS: `padding-bottom: env(safe-area-inset-bottom)` di bottom nav.
- Header: nama workspace + avatar pasangan + lonceng notifikasi + ikon mata (sembunyikan nominal).

## 6. Komponen & pola
- Basis shadcn/ui: Button, Card, Input, Select, Tabs, Dialog, Drawer (vaul), Progress, Skeleton, Badge, Avatar, Tooltip, Sonner toast, Slider (bobot SAW), Calendar.
- **AmountText**: satu-satunya cara menampilkan uang; otomatis format locale, tabular-nums, menghormati mode sembunyi (`•••••`).
- **AmountInput**: input sesuai locale, keyboard numerik (`inputMode="decimal"`), preview format.
- **GoalCard**: ikon + nama + progress bar + "Rp X dari Rp Y" + estimasi tanggal.
- **EmptyState**: maskot + kalimat hangat + 1 tombol aksi.
- **ConfirmDialog**: untuk aksi destruktif; hapus workspace butuh ketik nama.
- Loading: skeleton (bukan spinner) untuk konten; spinner kecil hanya di tombol.
- Optimistic update untuk tambah transaksi, rollback + toast bila gagal.
- Toast: sukses singkat ("Tersimpan ✓"), error dengan saran tindakan.

## 7. Motion
- Library `motion`. Durasi 150–250 ms untuk UI biasa, easing `easeOut`.
- Angka total "menghitung naik" (count-up) saat berubah, maks 600 ms.
- Progress bar beranimasi mengisi saat pertama terlihat.
- Perayaan (confetti, maskot melompat) hanya di momen gamifikasi; komponennya di-lazy-load.
- `prefers-reduced-motion: reduce` → semua animasi diganti fade sederhana atau tanpa animasi.
- Haptic `navigator.vibrate(30)` di Android saat simpan & perayaan (tidak ada di iOS, cukup diabaikan).

## 8. Nada bahasa (copywriting)
- id: pakai "kamu" dan "kalian", santai, hangat, singkat. en: casual, friendly, contractions.
- Rayakan usaha, bukan nominal: "Setoran ke-12 bulan ini!" lebih baik daripada "Kamu nabung paling banyak!"
- Kesalahan: jelaskan apa yang terjadi + langkah berikutnya. Contoh: "Fotonya kurang jelas, coba ambil ulang dengan cahaya lebih terang — atau isi manual."
- Hindari: menyalahkan ("Kamu boros!"), jargon finansial tanpa penjelasan, tanda seru berlebihan di layar biasa.
- Emoji: boleh di notifikasi & perayaan, maksimal 1–2; tidak di label form atau tombol.

## 9. Aksesibilitas
- Fokus terlihat (ring `--primary` 2 px offset 2).
- Semua ikon tanpa teks punya `aria-label`.
- Chart punya ringkasan teks (`<figcaption>` atau tabel tersembunyi untuk pembaca layar).
- Warna tidak pernah satu-satunya pembawa makna (status DTI = warna + ikon + teks).
- Target sentuh ≥ 44×44 px.

## 10. Implementasi minimal v2.2

Fase 01 menerapkan token/tema, 02 terjemahan, 11 navigasi untuk halaman yang sudah ada. Komponen hanya ditambahkan ketika dirender. Halaman awal boleh sederhana; jangan membuat seluruh katalog shadcn atau menu belum berfungsi. Form sederhana dapat berupa halaman/form native; Drawer/RHF/ResponsiveModal hanya ditambahkan bila interaksi membutuhkan, bukan syarat semua form. Navigasi berkembang bersama fitur. Optimistic update hanya bila ownership/rollback jelas; hasil server yang benar lebih penting daripada animasi. Gunakan teks/ikon sederhana untuk empty state sampai maskot 44 hadir. Motion/konfeti tidak dipasang sebelum konsumen animasi/perayaan.
