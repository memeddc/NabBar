# MEMORY — roadmap v2.2

## Status sekarang

- Diperbarui: 2026-12-23. Pemilik meminta pembangunan ulang dengan clean code dan fase lebih kecil.
- Roadmap aktif: **v2.2, 65 fase (00–64)**. Fase 00–06 **done untuk penggunaan pribadi**; berikutnya **07, todo**. Signup/email/konfirmasi hosted dan profil sudah terverifikasi. Fase 06 login/refresh/logout/guard akun lulus Chromium + Supabase lokal di CI; catatan produksi tetap terbuka.
- Pemeriksaan repo pada sesi reset: branch main, commit 5318999, hanya AGENTS.md dan ai-context; kode aplikasi lama sudah dihapus oleh perubahan pengguna.
- Implementasi fase 00 selesai di branch phase-00-foundation-v2. Empat pemeriksaan, audit dependency dan smoke development/produksi lulus lokal; belum ada workflow GitHub/deploy/migration cloud.
- Implementasi fase 01 selesai di branch phase-01-theme-v2: Tailwind 4, font Jakarta lokal, preferensi tema Terang/Gelap/Sistem. Pemeriksaan repo/audit dan enam kombinasi visual lulus; bukti serta batas perangkat di progress.
- Implementasi fase 02 selesai di branch phase-02-i18n-v2: /en dan /id, deteksi/pilihan bahasa, 18 kunci, checker ICU + lima tes di CI, 404 terjemahan. Pemeriksaan repo/audit, 13 smoke HTTP, dua bahasa/tiga lebar/dua tema serta persistensi lulus lokal.
- Implementasi fase 03 selesai di branch phase-03-pwa-v2: manifest/ikon/metadata, Serwist dengan cache publik saja, offline en/id dan recovery lulus browser produksi. Dev terisolasi tanpa worker/cache. Android/iOS fisik belum diuji.
- Implementasi fase 04 selesai di branch phase-04-supabase-v2: CLI/config lokal, guard perintah, server-only env, koneksi API hosted read-only dan 12 tes lulus. Docker belum tersedia; reset/RLS/lint DB/types nyata serta SQL cloud belum terverifikasi. Status fase 05 ada pada catatan terbaru di bawah.
- Hasil build/tes serta status fase 00–01 v1 hanya ada di [history-v1](history-v1.md); bukan bukti kondisi aplikasi baru.

## Produk dan batas scope

Nabung Bareng / Vow: PWA untuk pasangan yang menabung di rekening sendiri, menggabungkan pencatatan dan progres. Indonesia dulu, en/id dari fase 02. Arah bisnis tetap SaaS Free/Pro; automatic checkout menunggu harga/provider disepakati. Tidak memindahkan uang atau membaca API bank.

Satu project Supabase, banyak workspace berisolasi RLS. White-label/dedicated tenant adalah backlog, tanpa abstraction layer di aplikasi awal.

## Stack inti dan waktu pemasangan

| Teknologi | Kapan dipasang |
|---|---|
| Next.js App Router, React, TS strict, pnpm, lint/format | 00 |
| Tailwind, komponen shadcn yang dirender, next-themes, font | 01 |
| next-intl | 02 |
| Serwist | 03 |
| Supabase SSR/JS + CLI dan test database | 04, sesuai client yang benar-benar dipakai |
| Zod dan tooling auth/browser test | 05 saat ada validasi/alur uji |
| React Hook Form/resolver | Saat form yang membutuhkan state itu hadir; jangan dipasang bila form sederhana cukup |
| Vitest | Saat logika pertama membutuhkan unit test, paling lambat helper uang 08 |
| Recharts | 22 |
| web-push | 43 |
| motion, canvas-confetti | Saat animasi yang memakainya dibangun, 44/47 |
| Renderer PDF / exceljs | 50 / 51, server saja |

Jangan menebak versi dari dokumen lama. Saat instalasi, verifikasi kompatibilitas versi, kunci lockfile, dan gunakan dokumentasi resmi yang berlaku. ADR-017–021 menetapkan pembaruan ini; teknologi inti tidak diganti tanpa alasan/ADR.

## Konvensi

- Struktur dibuat sesuai pemakai: app/[locale], components per domain, lib per tanggung jawab, server/actions, messages/en.json dan id.json. Tidak ada direktori kosong untuk semua domain.
- Schema public terekspos API: semua tabelnya RLS. Schema private tidak terekspos.
- Uang: bigint minor unit + kode currency. Parsing string; jangan pakai float untuk saldo/setoran. Kalkulator mengikuti aturan pembulatan teruji.
- Nama DB snake_case, file komponen kebab-case, komponen PascalCase, TS strict. Result membawa code/messageKey tanpa pesan DB mentah.
- Locale en/id dan format Intl. Tanggal disimpan UTC/date; periode user dihitung dengan timezone yang tervalidasi.
- Pembacaan env terpusat di lib/supabase/config.ts ketika fase 04 hadir; publishable key untuk client publik, akses privileged hanya server yang benar-benar memerlukannya.
- Kerjakan fase langsung di main sesuai instruksi pemilik terbaru; status dan bukti di progress, bukan klaim dari sesi sebelumnya.

## Invariant yang berlaku sejak fitur ada

1. RLS + tes isolasi; user B tidak bisa mengakses workspace A melalui DB langsung.
2. Auth server memakai getUser; sesi HttpOnly/Secure/SameSite. User blocked ditolak server dan lapisan data.
3. Owner pun tidak bisa mengubah transaksi/rekening/snapshot milik partner.
4. Mutasi membership hanya RPC; minimal satu owner dan kuota terjaga pada request bersamaan.
5. Tidak ada secret di repo/client/log; service role tidak untuk akses request normal.
6. Bukti/avatar/export privat; signed URL baca maksimal 60 detik, file diperiksa dan EXIF dibuang.
7. Semua angka/tanggal manual; gambar hanya lampiran. OCR/AI dilarang di scope aktif; tanpa key/provider/SDK AI atau auto-upgrade berbayar.
8. Push tanpa nominal default; admin tanpa grant tidak dapat membaca data finansial.
9. Data finansial tidak di-cache service worker; hanya aset publik/offline fallback.
10. Reset roadmap tidak menghapus data cloud; migration yang sudah diterapkan tidak diedit ulang.

## Skill yang dipakai seperlunya

| Skill | Kapan |
|---|---|
| [feature-workflow](../skills/feature-workflow/SKILL.md) | Setiap fase implementasi |
| [supabase-db](../skills/supabase-db/SKILL.md) | Migration, RLS, RPC, trigger, Storage |
| [secure-server-code](../skills/secure-server-code/SKILL.md) | Auth, server action, handler, cron, export |
| [money-and-i18n](../skills/money-and-i18n/SKILL.md) | Nominal dan teks UI |
| [ui-components](../skills/ui-components/SKILL.md) | Halaman dan interaksi |
| [image-upload](../skills/image-upload/SKILL.md) | Upload gambar privat, tanpa pemrosesan isi |
| [finance-formulas](../skills/finance-formulas/SKILL.md) | Rumus yang dipakai fitur |
| [notifications-gamification](../skills/notifications-gamification/SKILL.md) | Notifikasi/perayaan saat fasenya tiba |
| [security-review](../skills/security-review/SKILL.md) | Review diff relevan dan audit rilis |

## Gotcha aktif

- Dokumen database menggambarkan target akhir. Tabel/enum/RPC dibuat bertahap sesuai tabel alokasi fase, bukan sekaligus.
- Profiles hadir saat signup; reminder_settings baru dibuat/backfill saat fitur pengingat. Subscription ditunda bersama fitur paket 27, bukan prasyarat fitur pribadi.
- RLS pada view memerlukan security_invoker; fungsi definer memakai search_path kosong, auth/role checks dan grant sempit.
- Soft delete lewat RPC; query mutasi .select() tetap harus memenuhi policy SELECT.
- Jangan mencampur cookie HttpOnly dengan browser auth persisten. Upload langsung dapat memakai token upload yang diterbitkan server setelah otorisasi; signed URL baca dibuat server.
- PWA/SW diperiksa pada build produksi. Perangkat/layanan yang tidak tersedia dicatat belum diuji.
- .env dengan publishable key tidak menyediakan hak SQL migration. Akses DB/CLI tepercaya diperiksa terpisah tanpa mencetak credential.
- Gotcha Docker/proxy versi lama ada di history; gunakan hanya jika benar-benar terulang pada lingkungan baru.

## Keputusan terbaru: tanpa OCR dan anggaran tambahan 0

Atas instruksi pemilik, gambar hanya bukti. Tidak ada ekstraksi otomatis atau pengisian nominal/tanggal dari gambar; OCR bukan fitur tertunda yang boleh diaktifkan kemudian. Roadmap sekarang v2.2: 65 fase 00–64; fase 28 bukti transfer, 29 screenshot saldo, 40 foto struk. Anggaran layanan tambahan 0: jangan menambah subscription/API berbayar atau auto-upgrade. Gunakan [aturan anggaran](../specs/operating-budget.md). Kuota storage/trafik/email/hosting harus diperiksa; jangan mengklaim sumber daya cloud pasti gratis tanpa batas.

## Prioritas terbaru — personal sebelum komersial

Roadmap v2.2: 6 fase personal done (00–05), 51 todo; 8 fase komersial/produksi deferred. Aktif: 00–26, 28–51, 56–58, 60–62. Ditunda: 27, 52–55, 59, 63–64. Seluruh fitur personal dapat diuji tanpa paywall, billing tables atau fake Pro. Admin/pembayaran/deployment baru dikerjakan setelah instruksi tahap berikutnya. Berikutnya 06; jangan mengimplementasikan semua fase sekaligus. Baca [scope personal](../specs/personal-testing.md). Data/izin/storage tetap aman; biaya tambahan 0 dan OCR tetap dilarang.

## Gotcha fondasi yang diverifikasi pada fase 00

- Next 16.5.3 menambahkan blok agent rules/upgrade ke AGENTS.md saat dev. agentRules:false dan experimental.agentUpgrade:false menjaga instruksi proyek; startup sesudahnya diuji tidak mengubah file.
- Tetapkan allowJs:false secara eksplisit. Jika tidak ada, next typegen menambahkan allowJs:true serta memformat ulang tsconfig sehingga format:check pertama dapat gagal. TypeScript aplikasi tetap strict.
- Folder Downloads induk memiliki lockfile lain. turbopack.root ditetapkan ke cwd proyek agar build tidak menganggap parent sebagai workspace aplikasi.
- ESLint 9.39.5 deprecated tetapi seri 10 belum memenuhi peer eslint-plugin-react/import yang dipakai eslint-config-next 16.5.3. TS dipin 6.0.3 karena peer compiler <6.1.0. Jangan memaksa major tanpa dukungan plugin; audit seluruh dependency pada sesi ini bersih.
- Registry lambat dapat membuat tarball Next/SWC timeout. Instalasi berhasil dengan --fetch-timeout=300000 --network-concurrency=4; frozen install berikutnya normal. Lockfile tetap menunjuk registry, tanpa dependency file lokal.

## Gotcha tema yang diverifikasi pada fase 01

- next-themes memakai class light/dark, default system, storageKey nabung-bareng-theme dan disableTransitionOnChange. suppressHydrationWarning hanya pada html yang kelasnya diperbarui script tema.
- Radio native menunggu snapshot client lewat useSyncExternalStore agar pilihan tersimpan tidak menyebabkan hydration mismatch. Subscribe tanpa event memang cukup untuk penanda hydration ini; state tema berasal dari useTheme. Jangan menampilkan selected state dari storage saat render server.
- Font Plus Jakarta Sans variable 200–800 tersedia lokal di app/fonts dengan OFL.txt. next/font/local menghindari dependency jaringan font saat build/runtime.
- Pilihan tema memiliki label klik penuh ≥44 px, navigasi panah native, ring fokus dan motion-reduce:transition-none. Tidak menambah Button/Card generik, motion atau shadcn tanpa consumer. Semua string awal telah dimigrasikan pada fase 02.

## Gotcha i18n yang diverifikasi pada fase 02

- Next 16.5.3 memakai proxy.ts dan next/root-params; request config memakai allowlist en/id serta import JSON eksplisit. Root layout berada di app/[locale], html lang mengikuti locale, generateStaticParams menjaga dua homepage statis. Jangan mengembalikan root layout dengan lang tetap id.
- Prefix URL mengalahkan cookie NABUNG_LOCALE, lalu deteksi Accept-Language, fallback en. Cookie preferensi satu tahun/sameSite:lax; theme storageKey tetap nabung-bareng-theme. Pilihan profil baru diintegrasikan saat profil tersedia, tanpa DB atau akun palsu sekarang.
- Seluruh teks app/metadata/theme/nav/404 ada di messages/en.json dan id.json. Teks merek tetap sama; nama bahasa ditulis dalam bahasanya sendiri. Namespace appearance saja dikirim ke client.
- pnpm i18n:check mengecek 18 kunci/syntax/parameter ICU dan menjalankan lima tes checker dengan Node bawaan. Missing/extra key, parameter dan tag tidak cocok atau JSON/ICU tidak valid menggagalkan CI. Kategori plural boleh berbeda sesuai locale.
- Tailwind untuk aria-current=page memakai aria-[current=page]:..., bukan aria-current-page yang tidak menghasilkan style. Sorotan aktif dan fokus sudah diuji browser.
- Global 404 diaktifkan melalui experimental.globalNotFound untuk route di luar locale/matcher, fallback English; unknown route localized memakai catch-all+notFound. app/fonts/font.ts dibagi oleh kedua root yang benar-benar merender font.
- Transitive next-intl membawa @swc/core/@parcel/watcher. pnpm-workspace.yaml allowBuilds:false untuk keduanya; optional fallback install script tidak dibutuhkan oleh build teruji dengan native prebuilt. Jangan mengaktifkan seluruh lifecycle scripts agar instalasi lewat.

## Gotcha PWA yang diverifikasi pada fase 03

- Build/dev kini Webpack untuk @serwist/next 9.6.0. outputFileTracingRoot memakai cwd; catatan Turbopack fase 00 hanya riwayat konfigurasi sebelumnya. Typegen mengaktifkan env TURBOPACK, sehingga integrasi dimatikan juga ketika flag itu ada; build produksi resmi tetap pnpm build --webpack lewat script.
- Cache hanya dua halaman offline publik, ikon yang disebut eksplisit dan aset build JS/CSS/font. lib/pwa/cache-policy.ts digunakan build dan worker, diuji empat tes Node; jangan memakai defaultCache atau memasukkan HTML/RSC/API/auth ke precache. Worker generated tidak di-commit.
- Offline fallback memilih /id untuk prefix /id, selain itu English; form retry melakukan navigasi dokumen penuh ke homepage locale agar bekerja tanpa fetch RSC. Reload otomatis saat online dinonaktifkan; pengguna menekan coba lagi. Prompt update/sync/push menunggu fase masing-masing.
- Dev tidak melakukan registrasi. Jika memakai origin yang sebelumnya menjalankan produksi, hapus registrasi/cache lewat DevTools untuk profil lokal itu atau gunakan port berbeda. Jangan menganggap disable registrasi otomatis menghapus worker lama yang sudah terpasang.
- Override @serwist/next>semver:7.8.6 menutup GHSA-rfgr-cjwv-66j6 pada pin upstream 7.8.5. Frozen install/build/audit bersih setelah override; pertahankan sampai upstream aman.
- Browser: worker activated, 36 precache entry, hanya dua dokumen offline. Server mati memicu fallback kedua bahasa, data probe tetap gagal jaringan dan tidak ditambah ke cache; retry pulih sesudah server hidup. Responsif 12 kombinasi lulus. Instalasi Android/iOS dan airplane mode fisik belum diuji.

## Kebiasaan Git yang diminta pemilik

Instruksi pemilik terbaru: kerjakan langsung di main, tanpa branch fase baru. Setelah verifikasi dan update progress, buat commit Conventional Commits yang jelas lalu push origin/main. Hapus branch pekerjaan yang sudah selesai hanya setelah seluruh commit-nya tersimpan di main dan main terverifikasi sudah dipush. Jangan force-push, menghapus commit yang belum tersimpan, atau deploy otomatis.

Remote terverifikasi origin = github.com/memeddc/NabBar. Baseline konteks/fase 00–02
di-commit sebagai 8e69281; hasil fase berikutnya menggunakan commit terpisah setelah
verifikasi. Gunakan pesan yang menjelaskan hasil, tanpa memasukkan env/generated
worker, credential, helper pengujian sementara atau data pribadi.

## Gotcha Supabase yang diverifikasi pada fase 04

- CLI dipin 3.7.0. Format lokal supabase/config.json didukung CLI dan tervalidasi; v3 memakai --remote untuk hosted dan lokal sebagai default. Wrapper db:*:local tidak meneruskan argumen, memakai cwd/workdir repo serta Docker socket lokal; jangan menggantinya dengan command yang menerima URL/flag arbitrary.
- Config server-only di lib/supabase/config.ts hanya membaca tiga env pada .env.example. Nama env pengguna disesuaikan ke NEXT_PUBLIC_SUPABASE_URL/PUBLISHABLE_KEY dengan izin eksplisit pemilik, APP_URL lokal ditambahkan; credential lain tidak diubah/digunakan. Jangan mencetak env atau menambahkan secret key ke client.
- pnpm supabase:check menjalankan GET Auth health serta probe Data API select=id&limit=0. Root OpenAPI /rest/v1/ hanya menerima secret key pada layanan saat ini; jangan menggunakannya untuk menguji publishable key. Probe tabel yang tidak dibuat secara sengaja menghasilkan 404/PGRST205, bukan error koneksi. 401/403/404 lain harus gagal. Tidak membaca data atau mengklaim schema hosted kosong.
- CI menjalankan supabase:verify (12 tes) dan db:config:check, tanpa memerlukan Docker/credential. Koneksi nyata diuji secara terpisah. Supabase JS/SSR/client auth/admin belum dibuat sebelum ada consumer fitur.
- Docker tidak tersedia pada Windows pengujian; native runtime CLI tidak mendukung Windows. Start/reset DB/lint DB/pgTAP/types belum diuji nyata. Tidak ada migration aplikasi/seed/SQL test/database.types.ts di repo v2; script test/types menolak hasil kosong. Runtime DB dan tes schema harus siap sebelum fitur schema fase 05.
- Koneksi API tidak memberi akses migration. Database hosted lama tetap ada; verifikasi project, hak SQL dan migration history sebelum mengubah schema. Tidak melakukan link/config push/db push/reset cloud pada fase 04. Panduan operasi ada di supabase/README.md dari root repo.

## Hasil fase 05 — 2026-12-23

Fase 05 done pada scope pribadi. Pemilik menerima email Gmail (folder spam); MCP membuktikan 1 akun email terverifikasi dan 1 profil locale id, tanpa profil hilang/duplikat atau blocked. Autoconfirm=false tetap aktif. Migration hosted canonical 20261223024825 identik dengan SQL lokal. CI 51238084188 sukses pada kode 2e2a88c: reset/migration, 16 pgTAP, lint/types, SMTP en/id dan regresi signup/Origin/form POST. Jangan mengulang migration, meminta password/token, atau mereset akun nyata.

Catatan produksi: deliverability Gmail/spam ditunda atas instruksi pemilik. Advisor auth_leaked_password_protection disabled adalah fasilitas Pro ke atas; catat dan selesaikan gate sebelum publikasi sesuai security.md §7. Tidak membeli paket, menambah provider/biaya atau mengklaim advisor security sepenuhnya bersih. Berikutnya fase 06 masih todo; fase ini tidak membuat login/logout atau workspace.

## Gotcha signup lokal — 2026-12-23

localhost dan 127.0.0.1 adalah origin berbeda. Layout Auth mengarahkan alias loopback yang sesuai ke APP_URL sebelum form diisi; POST tetap memerlukan Origin kanonis. NextURL menormalkan loopback, sehingga HTTP Host dipakai hanya untuk navigasi lokal, dan redirect dilakukan di layout agar Location absolut tidak dijadikan relatif oleh proxy. Jangan melonggarkan CSRF untuk menyelesaikan alias. Pesan requestRejected terpisah dari validasi password; form native POST agar tidak mengirim password lewat GET sebelum hydration. Uji Gmail hosted sudah berhasil pada fase 05; deliverability dicatat untuk rilis publik.

## Fase 06 — sesi server, 2026-12-23

- Login di /en/login atau /id/login; halaman account memvalidasi getUser dan profil/RLS di proxy serta requireUser. Profil hilang/blocked dan user belum terverifikasi ditolak. Error login generik.
- Cookie HttpOnly/SameSite=Lax, Secure pada HTTPS; tidak ada Supabase browser client/session di localStorage. Refresh proxy diteruskan ke request RSC dan response browser. Client RSC hanya membaca cookie; semua route aplikasi terlindungi berikutnya harus ikut jalur refresh/no-store di proxy.
- Logout scope local mencabut refresh session perangkat ini dan menghapus cookie. Navigasi dokumen penuh membuang state router; pageshow persisted memuat ulang dokumen private. Tema dan precache publik tetap. Tidak ada runtime private cache/push subscription saat ini. Access token Supabase yang disalin berlaku sampai JWT kedaluwarsa; jangan mengklaim pencabutan instan seluruh token/perangkat.
- [CI fase 06](https://github.com/memeddc/NabBar/actions/runs/51275993501) lulus checks + auth-integration: 28 tes Node, 16 pgTAP, lint/types DB nyata, email en/id Mailpit, Chromium login/logout, JWT expired lalu rotasi refresh, HttpOnly, cookie invalid, blocked/missing-profile dan isolasi perangkat. En/light 1280 dan id/dark 360 diuji. Playwright dev dependency hanya untuk CI.
- JWT 120 detik hanya di stack lokal; hosted tidak diubah atau di-reset. CUA/browser pengguna tidak tersedia sesi ini; UI akun hosted dengan password pengguna dan Android/iOS fisik belum diuji. Gmail spam dan warning leaked-password protection vendor tetap backlog sebelum publikasi.
- Repo langsung main sesuai pemilik; belum mengerjakan fase 07 atau deployment publik.
