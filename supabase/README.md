# Supabase lokal dan cloud

Fase 04 menyiapkan tooling dan memeriksa koneksi. Fase 05 kini menyediakan
migration profiles, SQL test, tipe database dan client Auth sesuai
fitur yang pertama memakainya. CLI dipin ke 3.7.0 melalui pnpm.

## Konfigurasi aplikasi

Salin `.env.example` dari root proyek ke `.env`, lalu isi tiga variabel di dalamnya.
URL Supabase dan publishable key harus berasal dari project yang sama. Gunakan
key `sb_publishable_`, bukan secret key, service role atau legacy JWT. APP_URL
adalah origin aplikasi, misalnya `http://127.0.0.1:3000`.

Jalankan dari root proyek:

```sh
pnpm supabase:check
```

Checker memuat hanya tiga variabel yang dipakai: environment proses lebih dahulu,
lalu `.env.<mode>.local`, `.env.local` (kecuali mode test), `.env.<mode>`, dan `.env`.
Gunakan nilai literal UTF-8; interpolasi antarvariabel tidak disediakan oleh checker.
URL harus berupa origin HTTPS, atau HTTP loopback untuk pengujian lokal.

Konfigurasi server ada di `lib/supabase/config.ts` dengan guard `server-only`.
Checker membaca `/auth/v1/health` dan menjalankan GET dengan `select=id&limit=0`
pada nama tabel probe khusus. `404/PGRST205` berarti tabel probe tidak ditemukan
dan merupakan hasil yang diharapkan; hasil nol baris juga diterima bila nama itu
kebetulan ada. Respons 401/403 atau 404 biasa tetap menggagalkan checker.

Tidak ada baris pengguna dibaca/diubah, isi respons/key tidak dicetak, dan tidak ada
client privileged. OpenAPI root `/rest/v1/` tidak dipakai karena pada layanan saat
ini endpoint itu mensyaratkan secret key. Pemeriksaan API ini bukan bukti akses SQL
migration atau izin/RLS fitur aplikasi.

## Tooling lokal

Config lokal memakai format JSON yang didukung CLI: `supabase/config.json`.
Project ID tetap `nabung-bareng-local`, DB port 54322, API port 54321, Postgres 17,
seed disabled, dan schema API hanya `public`. Tabel baru tidak otomatis mendapat
grant Data API; RLS dan grant eksplisit dibuat bersama migration fitur terkait.
Auth/API/DB tersedia untuk koneksi. Fase 05 mengaktifkan SMTP lokal untuk tes
email; Studio, Storage, Realtime, Analytics dan Edge Runtime tetap dimatikan.

| Perintah               | Kegunaan                                                    |
| ---------------------- | ----------------------------------------------------------- |
| `pnpm db:config:check` | Memvalidasi file config, tanpa Docker atau akses cloud      |
| `pnpm db:start:local`  | Memulai stack Docker lokal khusus proyek ini                |
| `pnpm db:stop:local`   | Menghentikan stack lokal tanpa flag penghapusan volume      |
| `pnpm db:reset:local`  | Membangun ulang DB lokal dari migration, tanpa seed         |
| `pnpm db:lint:local`   | Lint schema public; warning/error menghasilkan gagal        |
| `pnpm db:test:local`   | Menjalankan tes SQL/pgTAP/RLS nyata yang tersedia           |
| `pnpm db:types:local`  | Menghasilkan `lib/supabase/database.types.ts` secara atomik |
| `pnpm supabase:verify` | Tes validasi env, probe dan pembatas perintah lokal         |

Script lokal menolak semua argumen tambahan, termasuk `--remote`, `--linked`,
`--db-url`, `--stack`, `--workdir`, atau `--yes`. Cwd/workdir diikat ke root repo,
credential/target database dari environment dibuang, dan Docker diarahkan ke
socket lokal standar. Jangan menambahkan argumen penerusan ke wrapper ini.
CLI v3 menargetkan lokal secara default; script tidak menyediakan mode remote.

Docker Desktop lokal harus tersedia dan aktif di Windows. Native runtime Supabase
belum mendukung Windows. Script berhenti sebelum menjalankan CLI bila Docker
tidak tersedia. Tidak ada Docker yang dipasang atau daemon/VM yang dikonfigurasi
otomatis oleh proyek. Untuk local key, gunakan keluaran `supabase status` pada
terminal pribadi; jangan membagikan output yang memuat credential.

Reset bersifat destruktif hanya untuk DB lokal khusus proyek ini. Test/types
menolak eksekusi bila migration aplikasi belum ada; test juga membutuhkan file SQL
test. Tidak membuat tes yang selalu hijau atau tipe schema kosong. Setelah schema
fitur pertama tersedia, jalankan reset → test → lint → types dan review hasilnya.
Output mentah CLI tidak diteruskan oleh wrapper karena dapat memuat credential;
pesan gagal menjelaskan operasi dan prasyarat yang harus diperiksa.

## Akses cloud terpisah

1. `supabase:check` memakai project pada env untuk operasi baca API saja. Tidak
   melakukan login, link, migration, config push, seed atau reset pada cloud.
2. Untuk pekerjaan migration pada fase fitur berikutnya, verifikasi project ref
   terhadap Dashboard dan URL aplikasi. Siapkan hak CLI/SQL yang sesuai melalui
   login/prompt privat. Publishable key dan secret API key bukan connection string
   Postgres dan bukan bukti hak migration.
3. Inventaris schema serta migration history hosted sebelum perubahan. Database
   lama tetap ada meskipun roadmap direset. Jangan menyalin migration v1 otomatis
   atau memperbaiki history tanpa review target dan kondisi sebenarnya.
4. Review migration fitur, tes di lokal, dan dry-run pending migration sebelum
   apply cloud dalam otorisasi fase terkait. Proyek tidak menyediakan script
   cloud apply/reset. Tidak melakukan reset hosted, provisioning berbayar atau
   penambahan resource vendor pada fase ini.

Pada verifikasi fase 04, koneksi API hosted berhasil. Docker tidak tersedia pada
komputer pengujian sehingga start/reset/lint DB/pgTAP/type generation lokal belum
teruji. Tidak ada schema aplikasi yang perlu dimigrasikan pada fase ini.

Referensi: [Supabase CLI](https://supabase.com/docs/guides/local-development/cli/getting-started),
[API keys](https://supabase.com/docs/guides/getting-started/api-keys),
[runtime lokal](https://supabase.com/docs/guides/local-development/docker-and-native-runtimes),
[PGRST205](https://docs.postgrest.org/en/stable/references/errors.html#group-2-schema-cache).

## Hasil fase 05

Migration profiles, 16 pgTAP, lint/types dan alur SMTP en/id nyata sudah lulus di
GitHub Actions pada stack Supabase lokal terisolasi. Migration signup_profiles
20261223024825 sudah diterapkan dan diverifikasi di hosted melalui MCP. Pengaturan
Pengaturan Auth/SMTP disimpan oleh pemilik; email Gmail diterima dan MCP
memverifikasi akun terkonfirmasi serta profil yang dibuat tepat sekali. Fase 05
selesai untuk pengujian pribadi; catatan deliverability dan fasilitas vendor
produksi ada di AUTH-SETUP.md.
Lihat [AUTH-SETUP.md](AUTH-SETUP.md) dan progress sebelum mencoba signup hosted.
