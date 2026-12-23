---
name: feature-workflow
description: Selesaikan satu fase kecil Nabung Bareng secara utuh, dengan kode minimal dan bukti yang relevan.
---

# Workflow satu fase

1. Baca MEMORY, progress, overview, file fase, dan bagian PRD/spec yang dirujuk. Periksa repo aktual serta dependency fase; jangan memakai status v1.
2. Tulis rencana singkat: hasil, lapisan/file yang berubah, cara membuktikan. Jangan mengubah rencana menjadi daftar fitur tambahan.
3. Kerjakan lapisan yang dibutuhkan: migration/RLS/constraint → validasi/logika → server → UI. Fase tanpa database tidak perlu migration; fase tanpa UI tidak perlu komponen.
4. Tambahkan hanya dependency/enum/helper/env yang langsung dipakai. Tidak ada placeholder, hook kosong, provider registry atau service abstraction untuk nanti.
5. Uji alur utama dan kegagalan berisiko. Jika ada migration: reset hanya lokal terisolasi, tes RLS, lint, generate types. Jika integrasi terhalang credential/alat, catat blocked tanpa mengarang sukses.
6. Jalankan pemeriksaan repo yang sudah tersedia menurut overview. Review security sesuai diff; N/A untuk fitur yang belum hadir. Bersihkan import, file dan dependency yang ditinggalkan perubahan ini.
7. Update progress dengan perintah/hasil/keterbatasan. Perbarui spec/ADR/MEMORY hanya bila kontrak/keputusan/gotcha berubah. Laporkan hasil dan cara coba, lalu berhenti.

Workflow Git mengikuti instruksi pemilik terbaru: langsung di main, commit/push sesudah verifikasi, tanpa membuat branch fase baru. Scope tambahan dicatat untuk fase lain, tidak diimplementasikan otomatis. Keamanan fitur saat ini tidak boleh ditunda sebagai penyederhanaan.

Untuk scope saat ini, ikuti personal-testing.md. Lewati fase deferred dan jangan membuat dependency billing/admin agar fitur personal dapat diuji. Tidak ada entitlement bypass atau fake Pro; fitur pribadi memakai guard keanggotaan biasa.
