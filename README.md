# Nabung Bareng

Fondasi aplikasi pribadi untuk merencanakan tabungan bersama. Fase 00 menyediakan
Next.js App Router, TypeScript strict, halaman awal, lint, format, dan CI.
Fase 01 menambahkan token Vow, font lokal Plus Jakarta Sans, serta pilihan tema.
Fase 02 menyediakan Bahasa Indonesia dan Inggris melalui `/id` dan `/en`.
Fase 03 menambahkan manifest PWA, ikon proyek dan fallback offline kedua bahasa.
Fase 04 menyediakan konfigurasi dan tooling koneksi Supabase.
Fase 05 menambahkan registrasi dan konfirmasi email en/id. Migration profil
sudah diterapkan ke hosted melalui MCP. Pendaftaran, email Gmail dan konfirmasi
hosted berhasil; status akun/profil diverifikasi tanpa membaca credential.
Fase 06 menyediakan login, refresh sesi server, halaman akun terlindungi dan
logout perangkat ini. Akun belum terverifikasi, profil hilang atau blocked ditolak.

## Menjalankan lokal

Gunakan **Node.js 24.22.3** sesuai `.node-version` dan **pnpm 11.25.0** sesuai
`packageManager` di `package.json`.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Jika unduhan pertama mengalami timeout, gunakan:

```sh
pnpm install --frozen-lockfile --fetch-timeout=300000 --network-concurrency=4
```

Buka [http://127.0.0.1:3000](http://127.0.0.1:3000). Server development dan server
produksi lokal hanya mendengarkan loopback secara default. URL `/` memilih bahasa
dari pilihan tersimpan atau bahasa browser, dengan English sebagai fallback.
Pilihan bahasa di header tersimpan dalam cookie perangkat selama satu tahun.

Halaman awal menyediakan pilihan **Terang**, **Gelap**, dan **Sistem**. Pilihan
tersimpan di browser pada perangkat ini dan tetap aktif setelah reload. Sistem
mengikuti pengaturan tema perangkat. Font dilayani dari file lokal bersama lisensi
OFL, tanpa mengambil font dari layanan eksternal.

Halaman awal dapat dibuka tanpa backend. Untuk pemeriksaan Supabase, salin
`.env.example` ke `.env`, isi tiga variabelnya, lalu jalankan `pnpm supabase:check`.
Gunakan project testing yang sudah dimiliki; tidak ada layanan berbayar tambahan.

Untuk mencoba login, buka /id/login atau /en/login dengan akun yang sudah
terverifikasi. Setelah masuk, halaman account menampilkan email dan tombol Keluar
atau Sign out. Reload tetap mempertahankan sesi; logout menghapus cookie sesi
perangkat ini dan menutup akses account. Sesi perangkat lain dan pilihan tema
tetap aktif. Cookie sesi HttpOnly; browser tidak menyimpan token di localStorage.

## Pemeriksaan

```sh
pnpm i18n:check
pnpm pwa:check
pnpm supabase:verify
pnpm auth:check
pnpm db:config:check
pnpm typecheck
pnpm lint
pnpm format:check
pnpm build
```

Untuk memperbaiki format kode, jalankan `pnpm format`. Dokumen `ai-context` dan
`AGENTS.md` dikecualikan dari formatter aplikasi agar instruksi proyek tetap
dikelola terpisah. Lockfile dan file hasil generate juga tidak diformat manual.

Untuk mencoba hasil build produksi lokal:

```sh
pnpm build
pnpm start
```

CI menjalankan instalasi dari lockfile, seluruh pemeriksaan di atas, dan audit
dependency produksi pada pull request serta push ke `main`. CI hanya memeriksa
kode; tidak melakukan deployment.

Checker terjemahan memiliki lima tes dengan test runner bawaan Node, termasuk
fixture kunci hilang yang harus keluar dengan kode gagal. `pnpm i18n:check`
memeriksa pesan aplikasi sekaligus menjalankan tes checker.

Verifikasi browser produksi mencakup en/id, light/dark pada 360/768/1280 px,
pilihan setelah reload dan pindah bahasa, keyboard, fokus, serta target sentuh.
Smoke HTTP mencakup deteksi bahasa, prioritas cookie/prefix dan 404. Bukti serta
batas pengujian dicatat di `ai-context/memory/progress.md`.

## Scope berikutnya

Roadmap dan aturan pengerjaan berada di [ai-context/README.md](ai-context/README.md).
Fase 00–06 selesai untuk penggunaan pribadi. Berikutnya fase 07: lupa dan
ganti kata sandi. Bukti pengujian dan catatan sebelum publikasi ada di
[progress](ai-context/memory/progress.md). Panduan Auth ada di
[supabase/AUTH-SETUP.md](supabase/AUTH-SETUP.md).
Runtime DB di komputer lokal memerlukan Docker; CI sudah menjalankan stack
Supabase lokal terisolasi tanpa credential hosted. Autentikasi dan
fitur keuangan dibangun pada fasenya; OCR/AI tetap di luar scope.

## Menambah terjemahan

Tambahkan kunci nested di `messages/en.json` (sumber utama) serta padanannya di
`messages/id.json`. Gunakan `getTranslations` pada server dan `useTranslations` pada
client. Nama parameter ICU dan tag rich text harus cocok, misalnya `{name}` atau
`<br></br>`; kategori plural boleh berbeda sesuai bahasa. Jalankan
`pnpm i18n:check` sebelum menyelesaikan perubahan.

## PWA dan uji offline

Build dan development memakai Webpack untuk integrasi Serwist. Service worker
hanya didaftarkan pada build produksi. Aset JS/CSS/font, ikon dan dua halaman
offline publik di-precache; HTML halaman aplikasi, API/auth, RSC dan respons data
tetap memakai jaringan. Tidak ada penyimpanan atau sinkronisasi data finansial
untuk pemakaian offline. pnpm pwa:check menjalankan empat tes batas cache.

1. Jalankan pnpm build lalu pnpm start dan buka /id atau /en. Localhost adalah
   secure context untuk uji desktop; penggunaan perangkat lain membutuhkan origin
   HTTPS tepercaya yang dapat diakses perangkat, bukan alamat loopback komputer.
2. Di DevTools Application, periksa manifest, ikon, worker activated dan scope /.
   Cache Storage hanya boleh memuat dua dokumen offline dan aset publik di atas.
3. Hentikan server lokal atau gunakan mode Offline pada DevTools, lalu navigasi
   penuh/reload ke path publik /id/... atau /en/... yang belum dibuka. Route
   auth, login dan account menggunakan jaringan tanpa fallback offline. Pada
   path publik harus muncul pesan
   koneksi terputus dalam bahasa yang sesuai; request data tidak mendapat cache.
4. Hidupkan server/koneksi dan tekan Coba lagi atau Try again. Homepage locale
   harus tampil kembali, dengan tema tetap tersimpan.
5. Untuk development gunakan origin/port berbeda dari produksi. Bila origin itu
   pernah memasang worker produksi, unregister dan hapus cache aplikasi melalui
   DevTools profil lokal tersebut sebelum menguji development. Menonaktifkan
   registrasi tidak menghapus worker lama milik browser secara otomatis.

Untuk instalasi Android, gunakan menu Install app atau Add to Home screen pada
browser yang mendukung. Untuk iOS Safari gunakan Share lalu Add to Home Screen
dan buka ikon dari Home Screen. Periksa tampil tanpa toolbar browser, ikon tidak
terpotong, offline dan retry. Nama menu bergantung versi browser/perangkat.
Lihat [panduan installability MDN](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Making_PWAs_installable).

Verifikasi PWA fase 03 memakai browser desktop dan server lokal; instalasi standalone
Android/iOS serta airplane mode pada perangkat fisik belum diuji. Tidak ada
deployment/tunnel publik yang dibuat untuk melakukan pengujian tersebut.

## Supabase

Konfigurasi, perintah lokal dan panduan cloud ada di
[supabase/README.md](supabase/README.md). Perintah db:*:local terikat ke stack lokal
dan menolak target/argumen cloud. Tidak ada migration aplikasi pada fase 04.

Koneksi API hosted sudah diuji dengan GET read-only tanpa mengambil baris atau
mengubah data. Checker menerima Auth health dan respons probe Data API yang
spesifik; ini bukan bukti hak SQL migration atau RLS fitur aplikasi. Env kosong
menghasilkan petunjuk konfigurasi dan exit gagal, tanpa fallback credential.

Docker belum tersedia pada komputer Windows ini. Pada fase 05, GitHub Actions
sudah menjalankan Supabase lokal nyata untuk reset, RLS, lint, tipe database dan
SMTP integration. Sebelum perubahan cloud, verifikasi target dan history hosted
melalui MCP yang memiliki tool migration aktif.
