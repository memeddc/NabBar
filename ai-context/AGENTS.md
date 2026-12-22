# Instruksi agent — roadmap v2.2

## Sebelum bekerja

Baca README, MEMORY, progress dan overview. Buka satu file fase yang diminta, lalu bagian PRD/spec/skill yang dirujuk. Jangan memuat seluruh konteks setiap sesi bila tugasnya sempit.

## Saat mengerjakan

- Satu fase = satu hasil yang bisa dipakai. Tulis rencana singkat, kerjakan semua lapisan yang diperlukan, lalu berhenti.
- Angka fase aktif adalah 00–64 dari roadmap v2.2. Jangan memakai makna fase lama.
- Jangan membuat implementasi fitur berikutnya hanya karena tercantum di spesifikasi final.
- Buat skema dan RLS bersama fitur. Mutasi membership via RPC, uang minor unit, getUser di server, Storage privat, dan error aman tetap wajib.
- Gunakan satu project Supabase. Tidak ada white-label resolver, provider registry, admin helper atau hook kosong sebelum ada kebutuhan nyata.
- Dependency, script, komponen dan env ditambahkan ketika dipakai; hapus yang ditinggalkan perubahan ini. Jangan mengarang hasil pemeriksaan.

## Verifikasi dan catatan

Ikuti aturan selesai overview dan security-review sesuai diff. Catat N/A untuk pemeriksaan yang belum berlaku. Jika integrasi/prasyarat belum tersedia, catat blocked dan selesaikan pekerjaan independen yang bisa diverifikasi.

Update progress setelah tugas; ADR bila keputusan berubah, MEMORY bila status/gotcha berubah, spec bila kontrak berubah. Satu branch/PR per fase bila tersedia; tidak otomatis commit/merge/deploy di luar otorisasi pengguna.

## Batas operasional

Jangan mengubah file credential pengguna, mencetak key, menonaktifkan RLS, atau memakai service role untuk request biasa. Persetujuan Toto diperlukan untuk pelonggaran kontrol keamanan; jangan meminta persetujuan ulang untuk pekerjaan yang sudah jelas diotorisasi.

Roadmap dimulai ulang bukan instruksi reset Supabase hosted. Inventaris kondisi remote sebelum migration; hanya reset database lokal yang terisolasi. Arsip dan migration v1 tidak disalin kembali ke aplikasi baru tanpa review kebutuhan fase aktif.

- Keputusan terbaru: tanpa OCR/AI. Gambar hanya lampiran, semua nominal/tanggal manual. Jangan menambahkan key/SDK/endpoint ekstraksi atau layanan/upgrade berbayar. Baca ai-context/specs/operating-budget.md (relatif root repo).

- Prioritas terbaru: penggunaan pribadi dan testing lokal. Ikuti ai-context/specs/personal-testing.md (relatif root repo). Fase 27, 52–55, 59, 63–64 ditunda. Jangan membuat paywall/langganan, admin platform atau deployment publik sebelum tahap itu diminta; keamanan per fitur dan anggaran tetap berlaku.

## Commit setiap fase

Instruksi pemilik 2026-12-22: setelah setiap fase yang diminta selesai, lulus verifikasi dan progress diperbarui, buat commit dengan pesan Conventional Commits yang jelas lalu push branch fase ke origin. Otorisasi ini berlaku untuk fase berikutnya tanpa konfirmasi ulang. Jangan force-push, merge ke main atau deploy otomatis.
