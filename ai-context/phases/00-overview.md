# roadmap v2.2 — satu hasil per fase

Mulai ulang pada 2026-12-22. **65 fase, 00–64**. Nomor fase v1 sudah tidak berlaku.
Fase personal dimulai dari todo; persiapan komersial berstatus deferred; keberhasilan build/tes lama bukan bukti untuk kode baru.

## Cara bekerja

- Satu fase menyelesaikan satu kemampuan, beserta migration, izin, server, UI, dan tes yang memang dibutuhkannya. Fase teknis awal adalah pengecualian yang dinyatakan jelas.
- Ikuti nomor pada jalur aktif personal; lewati fase berstatus ditunda. Kolom prasyarat menentukan dependency nyata; jangan mengerjakan dependency yang belum selesai diam-diam dalam fase lain.
- Baca README, MEMORY, file fase, lalu hanya bagian PRD/spec/skill yang dirujuk. Spesifikasi adalah kontrak akhir, bukan daftar yang harus dibangun sekaligus.
- Ikuti instruksi pemilik terbaru: langsung di main, commit/push setelah verifikasi dan update progress. Jangan force-push, deploy atau mengubah akses di luar otorisasi yang berlaku.
- Jangan menghapus data hosted atau migration yang sudah diterapkan karena roadmap dimulai ulang. Cek kondisi target terlebih dahulu; hanya reset database lokal yang jelas terisolasi.

## Prompt yang cukup dipakai

~~~text
Kerjakan ai-context/phases/phase-00.md.
Ikuti ai-context/README.md. Selesaikan fase ini saja, verifikasi, lalu update progress.
~~~

Ganti angka 00 dengan fase yang dipilih. Tidak perlu menyalin seluruh PRD atau checklist ke chat.

## Peta fase

| Fase | Satu hasil | Prasyarat langsung | Jalur sekarang |
|---|---|---|---|
| 00 | [Repo minimal yang bisa dijalankan](phase-00.md) | — | Personal |
| 01 | [Tampilan dasar dan tema](phase-01.md) | 00 | Personal |
| 02 | [Bahasa Indonesia dan Inggris](phase-02.md) | 01 | Personal |
| 03 | [PWA yang bisa dipasang](phase-03.md) | 02 | Personal |
| 04 | [Koneksi Supabase dan tooling database](phase-04.md) | 03 | Personal |
| 05 | [Daftar akun dan verifikasi email](phase-05.md) | 04 | Personal |
| 06 | [Login, sesi, dan logout](phase-06.md) | 05 | Personal |
| 07 | [Lupa dan ganti password](phase-07.md) | 06 | Personal |
| 08 | [Pengaturan profil](phase-08.md) | 07 | Personal |
| 09 | [Avatar privat](phase-09.md) | 08 | Personal |
| 10 | [Membuat workspace pasangan](phase-10.md) | 08 | Personal |
| 11 | [Navigasi aplikasi dan workspace aktif](phase-11.md) | 10 | Personal |
| 12 | [Mengundang dan bergabung dengan pasangan](phase-12.md) | 11, 09 | Personal |
| 13 | [Mengelola anggota](phase-13.md) | 12 | Personal |
| 14 | [Rekening milik anggota](phase-14.md) | 13 | Personal |
| 15 | [Tujuan tabungan](phase-15.md) | 14 | Personal |
| 16 | [Mencatat setoran dan penarikan](phase-16.md) | 15 | Personal |
| 17 | [Mengubah dan menghapus transaksi sendiri](phase-17.md) | 16 | Personal |
| 18 | [Riwayat dan filter transaksi](phase-18.md) | 17 | Personal |
| 19 | [Memindahkan tabungan antar tujuan](phase-19.md) | 18 | Personal |
| 20 | [Halaman log aktivitas](phase-20.md) | 19 | Personal |
| 21 | [Dashboard ringkas](phase-21.md) | 20 | Personal |
| 22 | [Tren dan filter dashboard](phase-22.md) | 21 | Personal |
| 23 | [Snapshot saldo manual bulanan](phase-23.md) | 22 | Personal |
| 24 | [Rekonsiliasi saldo](phase-24.md) | 23 | Personal |
| 25 | [Mencatat koreksi rekonsiliasi](phase-25.md) | 24 | Personal |
| 26 | [Kalkulator kebutuhan menabung](phase-26.md) | 25 | Personal |
| 27 | [Paket Free/Pro dan kuota server](phase-27.md) | 26 | Ditunda |
| 28 | [Bukti transaksi privat](phase-28.md) | 26, 09 | Personal |
| 29 | [Bukti gambar snapshot saldo](phase-29.md) | 28, 23 | Personal |
| 30 | [Kalkulator KPR](phase-30.md) | 26 | Personal |
| 31 | [Menyimpan skenario KPR](phase-31.md) | 30 | Personal |
| 32 | [Membandingkan dan menunda KPR](phase-32.md) | 31 | Personal |
| 33 | [Ranking skenario dengan SAW](phase-33.md) | 32 | Personal |
| 34 | [Membuat rencana pernikahan](phase-34.md) | 26 | Personal |
| 35 | [Biaya dan timeline pernikahan](phase-35.md) | 34, 26 | Personal |
| 36 | [Pengeluaran bersama dan pembagian rata](phase-36.md) | 26 | Personal |
| 37 | [Split persentase dan nominal pasti](phase-37.md) | 36 | Personal |
| 38 | [Saldo utang dan pelunasan](phase-38.md) | 37 | Personal |
| 39 | [Budget pengeluaran bersama](phase-39.md) | 38 | Personal |
| 40 | [Lampiran foto struk](phase-40.md) | 39, 28 | Personal |
| 41 | [Pusat notifikasi dalam aplikasi](phase-41.md) | 40 | Personal |
| 42 | [Pengingat sesuai jadwal pengguna](phase-42.md) | 41 | Personal |
| 43 | [Web Push PWA](phase-43.md) | 42, 03 | Personal |
| 44 | [Maskot Koko dan Kiki](phase-44.md) | 43 | Personal |
| 45 | [Streak menabung](phase-45.md) | 44 | Personal |
| 46 | [High five pasangan](phase-46.md) | 45 | Personal |
| 47 | [Milestone tujuan dan perayaan](phase-47.md) | 46 | Personal |
| 48 | [Badge dan level pasangan](phase-48.md) | 47 | Personal |
| 49 | [Rekap bulanan](phase-49.md) | 48 | Personal |
| 50 | [Laporan PDF](phase-50.md) | 49 | Personal |
| 51 | [Laporan Excel](phase-51.md) | 50 | Personal |
| 52 | [MFA untuk akses admin](phase-52.md) | 51 | Ditunda |
| 53 | [Statistik platform admin](phase-53.md) | 52, 27 | Ditunda |
| 54 | [Pengelolaan akun dan paket oleh admin](phase-54.md) | 53 | Ditunda |
| 55 | [Izin support sementara](phase-55.md) | 54 | Ditunda |
| 56 | [Export data pribadi](phase-56.md) | 51 | Personal |
| 57 | [Menghapus akun](phase-57.md) | 56 | Personal |
| 58 | [Menghapus workspace](phase-58.md) | 57 | Personal |
| 59 | [Privasi dan ketentuan layanan](phase-59.md) | 56, 57, 58 | Ditunda |
| 60 | [PWA update dan pengalaman instalasi](phase-60.md) | 03, 51 | Personal |
| 61 | [Audit aksesibilitas](phase-61.md) | 60 | Personal |
| 62 | [Audit performa](phase-62.md) | 61 | Personal |
| 63 | [Audit keamanan sebelum rilis](phase-63.md) | 62 | Ditunda |
| 64 | [Rilis produksi terkontrol](phase-64.md) | 59, 60, 61, 62, 63 | Ditunda |

## Milestone produk

| Rentang | Tujuan |
|---|---|
| 00–04 | Fondasi minimal, dua bahasa, PWA, koneksi backend |
| 05–13 | Akun, pasangan, workspace dan izin |
| 14–26 | Tabungan manual, dashboard, verifikasi saldo, kalkulator tujuan; cukup untuk uji pribadi terbatas |
| 28–29 | Bukti gambar untuk penggunaan pribadi; fase paket 27 ditunda |
| 30–40 | KPR, rencana nikah, pengeluaran bersama |
| 41–49 | Notifikasi, push dan kebiasaan menabung |
| 50–51, 56–58 | Laporan dan lifecycle data pribadi; admin 52–55 ditunda |
| 60–62 | Kualitas PWA/a11y/performa untuk pengujian pribadi |
| 27, 52–55, 59, 63–64 | Persiapan komersial/produksi, ditunda |

Ini urutan pembangunan, bukan kewajiban menunggu semua fitur lanjutan untuk mencoba aplikasi secara pribadi. Scope rilis yang lebih kecil harus ditetapkan pemilik; gate keamanan/privasi/produksi tetap berlaku untuk fitur yang dirilis. Jangan menandai fase yang ditunda sebagai done.

## Aturan selesai

1. Hasil fase bisa dicoba dan seluruh kriteria fase terbukti. Integrasi yang belum bisa diuji dicatat blocked/review beserta sebab, bukan dianggap selesai.
2. Selama kode sudah ada: typecheck, lint, format:check, build, serta suite tes yang tersedia tetap lulus. Tambah tes hanya untuk perilaku/risiko yang nyata.
3. Jika mengubah database: migration dari nol di lokal, RLS lintas workspace/anggota, lint DB dan generate types. Tidak ada tabel public tanpa RLS atau grant berlebihan, bahkan sementara.
4. Jika mengubah UI: cek halaman terdampak di 360/768/1280, light/dark, fokus, label, reduced motion; sejak 02 en/id dan i18n:check wajib. Sebelum 02, teks awal dipindahkan seluruhnya pada fase 02.
5. Jika mengubah layanan: uji alur nyata pada lingkungan aman dan kegagalan relevan. Mock layanan eksternal yang diperlukan di CI; jangan memakai data pengguna nyata sebagai fixture.
6. Review bagian security-review yang relevan pada diff. Bagian belum berlaku ditulis N/A dengan alasan, bukan membuat fitur agar semua kotak terisi.
7. Bersihkan file, import, dependency dan env yang tidak dipakai oleh implementasi saat ini. Dilarang no-op hooks, adapter generik, menu segera hadir, data dummy produksi, dan folder placeholder.
8. Update progress dengan bukti perintah/hasil dan keterbatasan; update MEMORY/ADR/spec bila ada perubahan yang benar-benar relevan. Berhenti setelah fase ini, tanpa otomatis lanjut.

## Pemeriksaan mengikuti kemampuan repo

| Mulai | Pemeriksaan tambahan |
|---|---|
| 00 | typecheck, lint, format:check, build, CI dasar |
| 01 | Pemeriksaan visual halaman yang berubah |
| 02 | i18n:check |
| 03 | Browser produksi untuk manifest/SW/offline |
| 04 | Tooling database lokal disiapkan; RLS/lint/types dijalankan bila ada schema aplikasi |
| 05 | Auth E2E lokal + RLS setiap migration |
| 08 | Unit logika uang; test runner ditambahkan ketika ada tes bermakna pertama |
| 12+ | Uji concurrent untuk invariant kuota/owner/satu kali pakai yang disentuh |

Suite auth boleh memiliki runner E2E lebih awal. Jangan menambahkan script kosong, tes selalu lulus, atau kewajiban menjalankan script yang belum ada.

## Berbayar nanti

Fase 27 membangun hak Free/Pro dan kuota; fase 54 memungkinkan pengubahan paket manual oleh admin yang terotorisasi. Itu **belum pembayaran otomatis**. Checkout, harga final, provider, webhook, refund dan cancellation menunggu keputusan produk tersendiri; lihat [pekerjaan lanjutan](../future/payments.md). White-label juga tetap di backlog.

## Batas biaya dan lampiran

OCR/AI dikeluarkan dari scope aktif, bukan dijadwalkan ulang. Fase 28 = bukti transaksi, 29 = screenshot saldo, 40 = foto struk. Semua nominal/tanggal diisi manual; gambar hanya lampiran privat. Tidak ada endpoint ekstraksi, key AI, metrik/kuota OCR atau tombol auto-fill. Agent wajib mengikuti [anggaran operasi](../specs/operating-budget.md), tanpa menambah langganan/upgrade berbayar otomatis. Nomor fase 30 ke atas bergeser satu dari roadmap sebelum penghapusan OCR; gunakan nama dan nomor pada tabel ini.

## Prioritas aktif: pakai sendiri dan uji fitur

Target sekarang penggunaan pribadi dari komputer/perangkat sendiri, bukan menjual atau deployment publik. Nomor 00–64 tetap agar referensi stabil; **57 fase personal aktif, 8 fase komersial/produksi ditunda**. Mulai 00 dan berhenti tiap fase. Semua fitur personal dapat dicoba tanpa membeli paket aplikasi, tanpa tabel langganan, dan tanpa membuat fake Pro/entitlement bypass. PDF/Excel, KPR dan rencana nikah tidak menunggu fase 27.

Gunakan [scope dan daftar pengujian personal](../specs/personal-testing.md). Status deferred tidak berarti done. Gate legal/paket/admin/produksi tetap disimpan untuk instruksi komersialisasi berikutnya; jangan menjalankannya otomatis. Pemeriksaan keamanan per fitur tetap berlaku sekarang, sedangkan fasilitas atau audit khusus produksi bukan prasyarat tes lokal.
