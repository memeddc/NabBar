# Nabung Bareng

Fondasi aplikasi pribadi untuk merencanakan tabungan bersama. Fase 00 menyediakan
Next.js App Router, TypeScript strict, halaman awal, lint, format, dan CI.
Fase 01 menambahkan token Vow, font lokal Plus Jakarta Sans, serta pilihan tema.
Fase 02 menyediakan Bahasa Indonesia dan Inggris melalui `/id` dan `/en`.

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

Fase ini belum memerlukan file `.env`, koneksi database, akun layanan, atau biaya
tambahan.

## Pemeriksaan

```sh
pnpm i18n:check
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
Fase 00–02 selesai. Berikutnya fase 03 untuk PWA. Supabase, autentikasi, dan fitur
keuangan dikerjakan pada fase masing-masing; OCR/AI tetap di luar scope.

## Menambah terjemahan

Tambahkan kunci nested di `messages/en.json` (sumber utama) serta padanannya di
`messages/id.json`. Gunakan `getTranslations` pada server dan `useTranslations` pada
client. Nama parameter ICU dan tag rich text harus cocok, misalnya `{name}` atau
`<br></br>`; kategori plural boleh berbeda sesuai bahasa. Jalankan
`pnpm i18n:check` sebelum menyelesaikan perubahan.
