# Fase 05 — konfigurasi Auth

Migration fase ini: `migrations/20261223024825_signup_profiles.sql`.
Hanya tabel profiles, trigger signup, backfill idempoten dan izin profil sendiri.
Tidak reset hosted, tidak membuat data demo di cloud.

Migration sudah diterapkan melalui MCP pada 2026-12-23. History hosted dan nama
file lokal sama: 20261223024825. RLS, grant, trigger dan advisor sudah diverifikasi;
tidak perlu menerapkan ulang migration ini. Pemilik sudah menyimpan pengaturan
Auth/SMTP dan menerima email melalui Gmail. MCP memverifikasi 1 akun email
terkonfirmasi dan 1 profil locale id tanpa profil hilang/duplikat. Fase 05 selesai
untuk testing pribadi. Langkah di bawah menjadi panduan konfigurasi ulang, bukan
daftar pekerjaan yang masih tertunda.

## Localhost dengan project hosted

Gunakan project yang sama dengan `.env`. Sebelum mencoba signup:

1. Migration fase 05 sudah diterapkan dan diverifikasi melalui MCP `apply_migration`.
   MCP dalam mode read-only tidak menyediakan tool tersebut; jangan menyamarkan DDL
   sebagai query baca atau memakai secret key untuk melewati pembatasan.
2. Auth URL configuration: Site URL `http://127.0.0.1:3000` dan hanya dua callback:
   `http://127.0.0.1:3000/en/confirm` serta `http://127.0.0.1:3000/id/confirm`.
3. Aktifkan email signup dan Confirm email, minimum password 10 karakter.
4. Salin subject dan isi `templates/confirmation.html` ke template Confirm signup
   pada Dashboard. Subject: `Nabung Bareng — Confirm email / Konfirmasi email`.
   Template memilih en/id dari metadata dan memakai fragmen token_hash; jangan
   menggantinya dengan ConfirmationURL yang langsung mengonsumsi token lewat GET.
5. Buka `http://127.0.0.1:3000/id/signup` atau `/en/signup`. Halaman Auth
   pada alias `localhost:3000` diarahkan ke origin APP_URL sebelum form diisi.
   Origin POST tetap harus sama persis dengan APP_URL. Email dikirim oleh Supabase
   hosted. SMTP bawaan memiliki pembatasan penerima/laju; jangan membeli SMTP atau
   menaikkan paket otomatis bila pengiriman ditolak.

MCP saat ini tidak mengekspos pengaturan Auth/template. Periksa melalui Dashboard
setelah inventory database melalui MCP; jangan mengklaim konfigurasi lokal sudah
diterapkan ke hosted hanya karena config.json berubah.

## Pengujian terisolasi

GitHub Actions job auth-integration memakai Docker pada runner standar repo publik,
Supabase lokal, SMTP Mailpit dan build produksi. Tidak memakai secrets hosted,
tidak melakukan deployment dan tidak membuat branch database berbayar.

Dengan Docker lokal: jalankan db:start:local, db:reset:local, db:test:local,
db:lint:local, db:types:local, build, `pnpm exec playwright install --with-deps chromium`, lalu
`node scripts/auth-integration.mjs`. Chromium dipakai di runner CI/Linux; browser
komputer pengguna tidak dijadikan fixture.
Port 3000 harus kosong untuk runner tes; script hanya menerima stack 127.0.0.1:54321.
Migration dan SQL fixtures direset/diuji hanya di stack tersebut.

Cookie sesi HttpOnly, SameSite=Lax, Secure pada HTTPS. HTTP loopback untuk pengujian
tidak memakai Secure agar cookie dapat dipakai browser; produksi wajib HTTPS.
Fase 06 menambahkan /en/login dan /id/login serta halaman account terlindungi.
Proxy dan requireUser memvalidasi getUser serta profil/RLS. Cookie yang di-refresh
diteruskan ke Server Component dan browser sebelum response dirender. Logout
mencabut refresh session perangkat ini dan membuang state router lewat navigasi
penuh. Access token yang sudah disalin mengikuti masa berlaku JWT Supabase;
logout bukan pencabutan instan seluruh access token atau sesi perangkat lain.
Config lokal memakai JWT 120 detik untuk membuktikan refresh setelah kedaluwarsa;
ini tidak mengubah pengaturan hosted.
Halaman confirmed adalah pesan publik, bukan bukti autentikasi untuk akses data.
RLS profil hanya mengizinkan user terverifikasi, tidak diblokir dan membaca dirinya.
Semua mutasi profil ditolak; pengeditan profil baru hadir pada fase 08.

Leaked-password protection vendor, SMTP produksi dan gate produksi lain harus
diverifikasi sebelum publikasi; jangan mengklaim tersedia atau mengaktifkan biaya.

## Catatan sebelum publikasi

Email Gmail pada uji hosted diterima di spam; perbaikannya ditunda atas instruksi
pemilik. Advisor melaporkan leaked-password protection vendor belum aktif. Fitur
ini tersedia pada Pro ke atas menurut [dokumentasi Supabase](https://supabase.com/docs/guides/auth/password-security#password-strength-and-leaked-password-protection).
Sesuai scope pribadi/security.md §7, catat sebagai gap rilis tanpa mengaktifkan
paket berbayar. Ini tidak mengurangi kewajiban konfirmasi email, RLS, Origin,
cookie aman atau validasi aplikasi. Jangan mengklaim siap produksi.
