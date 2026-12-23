# Progress — roadmap v2.2

Direset 2026-12-22 atas permintaan pemilik. **Fase 00–06 selesai untuk pengujian pribadi. Berikutnya: 07.** 7 fase personal done, 50 todo; 8 fase komersial/produksi deferred.
Implementasi fase 00–04 diverifikasi pada 2026-12-22; fase 05–06 pada 2026-12-23. Status fase 07–64 mengikuti tabel di bawah. Riwayat implementasi terdahulu ada di [history-v1](history-v1.md).

Status: deferred = ditunda di luar scope pribadi; todo = belum mulai; in-progress = sedang dikerjakan; review = implementasi tersedia dan menunggu review/bukti yang disebut; done = kriteria dan review selesai; blocked = prasyarat menghalangi. Jangan menandai semua fase done saat rilis dengan scope lebih kecil.

| Fase | Nama | Status | Branch/PR | Bukti / catatan |
|---|---|---|---|---|
| 00 | [Repo minimal yang bisa dijalankan](../phases/phase-00.md) | done | phase-00-foundation-v2 | Frozen install, typecheck, lint, format, build, audit dan smoke HTTP lokal lulus |
| 01 | [Tampilan dasar dan tema](../phases/phase-01.md) | done | phase-01-theme-v2 | Pemeriksaan repo + audit bersih; light/dark pada 360/768/1280, persistensi, keyboard dan kontras lulus |
| 02 | [Bahasa Indonesia dan Inggris](../phases/phase-02.md) | done | phase-02-i18n-v2 | 18 kunci + 5 tes checker; pemeriksaan repo/audit, 13 smoke HTTP, en/id × light/dark × tiga lebar dan tema persisten lulus |
| 03 | [PWA yang bisa dipasang](../phases/phase-03.md) | done | phase-03-pwa-v2 | Manifest/SW produksi, cache publik, fallback en/id, recovery dan dev tanpa worker lulus; Android/iOS fisik belum tersedia |
| 04 | [Koneksi Supabase dan tooling database](../phases/phase-04.md) | done | phase-04-supabase-v2 | API hosted read-only lulus, config CLI valid, 12 tes guard/env + pemeriksaan repo lulus; runtime DB lokal belum diuji karena Docker tidak tersedia |
| 05 | [Daftar akun dan verifikasi email](../phases/phase-05.md) | done | main | Signup/email Gmail hosted diterima; MCP membuktikan 1 akun terkonfirmasi dan 1 profil id tanpa duplikat/hilang. CI migration/RLS/SMTP en-id serta regresi Origin lulus; catatan spam dan fasilitas vendor Pro disimpan untuk rilis publik |
| 06 | [Login, sesi, dan logout](../phases/phase-06.md) | done | main | [CI](https://github.com/memeddc/NabBar/actions/runs/51275993501) checks + integrasi Supabase lokal/Chromium lulus: login en/id, cookie HttpOnly, refresh JWT expired, logout, invalid session, profil blocked/hilang dan RLS. Smoke localhost lulus; hosted tidak di-reset |
| 07 | [Lupa dan ganti password](../phases/phase-07.md) | todo | — | — |
| 08 | [Pengaturan profil](../phases/phase-08.md) | todo | — | — |
| 09 | [Avatar privat](../phases/phase-09.md) | todo | — | — |
| 10 | [Membuat workspace pasangan](../phases/phase-10.md) | todo | — | — |
| 11 | [Navigasi aplikasi dan workspace aktif](../phases/phase-11.md) | todo | — | — |
| 12 | [Mengundang dan bergabung dengan pasangan](../phases/phase-12.md) | todo | — | — |
| 13 | [Mengelola anggota](../phases/phase-13.md) | todo | — | — |
| 14 | [Rekening milik anggota](../phases/phase-14.md) | todo | — | — |
| 15 | [Tujuan tabungan](../phases/phase-15.md) | todo | — | — |
| 16 | [Mencatat setoran dan penarikan](../phases/phase-16.md) | todo | — | — |
| 17 | [Mengubah dan menghapus transaksi sendiri](../phases/phase-17.md) | todo | — | — |
| 18 | [Riwayat dan filter transaksi](../phases/phase-18.md) | todo | — | — |
| 19 | [Memindahkan tabungan antar tujuan](../phases/phase-19.md) | todo | — | — |
| 20 | [Halaman log aktivitas](../phases/phase-20.md) | todo | — | — |
| 21 | [Dashboard ringkas](../phases/phase-21.md) | todo | — | — |
| 22 | [Tren dan filter dashboard](../phases/phase-22.md) | todo | — | — |
| 23 | [Snapshot saldo manual bulanan](../phases/phase-23.md) | todo | — | — |
| 24 | [Rekonsiliasi saldo](../phases/phase-24.md) | todo | — | — |
| 25 | [Mencatat koreksi rekonsiliasi](../phases/phase-25.md) | todo | — | — |
| 26 | [Kalkulator kebutuhan menabung](../phases/phase-26.md) | todo | — | — |
| 27 | [Paket Free/Pro dan kuota server](../phases/phase-27.md) | deferred | — | — |
| 28 | [Bukti transaksi privat](../phases/phase-28.md) | todo | — | — |
| 29 | [Bukti gambar snapshot saldo](../phases/phase-29.md) | todo | — | — |
| 30 | [Kalkulator KPR](../phases/phase-30.md) | todo | — | — |
| 31 | [Menyimpan skenario KPR](../phases/phase-31.md) | todo | — | — |
| 32 | [Membandingkan dan menunda KPR](../phases/phase-32.md) | todo | — | — |
| 33 | [Ranking skenario dengan SAW](../phases/phase-33.md) | todo | — | — |
| 34 | [Membuat rencana pernikahan](../phases/phase-34.md) | todo | — | — |
| 35 | [Biaya dan timeline pernikahan](../phases/phase-35.md) | todo | — | — |
| 36 | [Pengeluaran bersama dan pembagian rata](../phases/phase-36.md) | todo | — | — |
| 37 | [Split persentase dan nominal pasti](../phases/phase-37.md) | todo | — | — |
| 38 | [Saldo utang dan pelunasan](../phases/phase-38.md) | todo | — | — |
| 39 | [Budget pengeluaran bersama](../phases/phase-39.md) | todo | — | — |
| 40 | [Lampiran foto struk](../phases/phase-40.md) | todo | — | — |
| 41 | [Pusat notifikasi dalam aplikasi](../phases/phase-41.md) | todo | — | — |
| 42 | [Pengingat sesuai jadwal pengguna](../phases/phase-42.md) | todo | — | — |
| 43 | [Web Push PWA](../phases/phase-43.md) | todo | — | — |
| 44 | [Maskot Koko dan Kiki](../phases/phase-44.md) | todo | — | — |
| 45 | [Streak menabung](../phases/phase-45.md) | todo | — | — |
| 46 | [High five pasangan](../phases/phase-46.md) | todo | — | — |
| 47 | [Milestone tujuan dan perayaan](../phases/phase-47.md) | todo | — | — |
| 48 | [Badge dan level pasangan](../phases/phase-48.md) | todo | — | — |
| 49 | [Rekap bulanan](../phases/phase-49.md) | todo | — | — |
| 50 | [Laporan PDF](../phases/phase-50.md) | todo | — | — |
| 51 | [Laporan Excel](../phases/phase-51.md) | todo | — | — |
| 52 | [MFA untuk akses admin](../phases/phase-52.md) | deferred | — | — |
| 53 | [Statistik platform admin](../phases/phase-53.md) | deferred | — | — |
| 54 | [Pengelolaan akun dan paket oleh admin](../phases/phase-54.md) | deferred | — | — |
| 55 | [Izin support sementara](../phases/phase-55.md) | deferred | — | — |
| 56 | [Export data pribadi](../phases/phase-56.md) | todo | — | — |
| 57 | [Menghapus akun](../phases/phase-57.md) | todo | — | — |
| 58 | [Menghapus workspace](../phases/phase-58.md) | todo | — | — |
| 59 | [Privasi dan ketentuan layanan](../phases/phase-59.md) | deferred | — | — |
| 60 | [PWA update dan pengalaman instalasi](../phases/phase-60.md) | todo | — | — |
| 61 | [Audit aksesibilitas](../phases/phase-61.md) | todo | — | — |
| 62 | [Audit performa](../phases/phase-62.md) | todo | — | — |
| 63 | [Audit keamanan sebelum rilis](../phases/phase-63.md) | deferred | — | — |
| 64 | [Rilis produksi terkontrol](../phases/phase-64.md) | deferred | — | — |

## Log sesi

### 2026-12-23 — Fase 05 selesai untuk penggunaan pribadi

- Pemilik melaporkan pendaftaran berhasil dan email diterima di folder spam. Sesuai instruksi terbaru, perbaikan deliverability dicatat untuk nanti; pengiriman email tidak dianggap gagal hanya karena klasifikasi spam.
- MCP setelah alur nyata: auth_users=1, confirmed_accounts=1, unconfirmed_accounts=0, profiles=1, missing_profiles=0, blocked_profiles=0; locale profil id. Tidak membaca atau mencetak email, ID, password, cookie atau token pengguna. Profil dibuat tepat sekali dan email terverifikasi; tidak membuat fixture atau mereset data hosted.
- Auth API publik tetap HTTP 200, email provider aktif, signup terbuka dan autoconfirm=false. Konfirmasi email tetap wajib. URL callback/template/SMTP disimpan oleh pemilik; hasil alur hosted dibuktikan laporan penerimaan email dan status akun/profil, bukan klaim pembacaan konfigurasi admin oleh MCP.
- Bukti en/id dan kegagalan berisiko tetap berlaku: CI 51238084188 pada kode 2e2a88c sukses pada checks dan auth-integration. Reset/migration lokal nyata, 16 pgTAP, lint/types, SMTP Mailpit en/id, scanner GET, confirm POST, replay token, cookie HttpOnly, invalid input, Origin asing/alias, markup form native POST serta CSP nonce lulus. Suite Node berjumlah 26 tes (auth 5, i18n 5, PWA 4, Supabase config/guard 12); 45 kunci pesan cocok. Build/lint/typecheck/format dan smoke produksi lulus. Tidak mengklaim email hosted kedua bahasa sudah diuji dari dua akun nyata; locale Inggris dibuktikan lewat SMTP lokal CI.
- Migration hosted canonical 20261223024825 tetap dipertahankan. RLS/grant/trigger dan anon denial telah diverifikasi; akun belum verifikasi/blocked ditolak oleh RLS dan pengujian lokal. Tidak menambah client privileged, login/logout, workspace atau fitur fase 06.
- Advisor terbaru: performance/health complete tanpa temuan; security memiliki satu warning auth_leaked_password_protection disabled. Dokumentasi vendor menyatakan fitur ini Pro ke atas: https://supabase.com/docs/guides/auth/password-security#password-strength-and-leaked-password-protection. Sesuai security.md §7 dan personal-testing.md, dicatat sebagai gap sebelum rilis publik; tidak mengaktifkan biaya, tidak mengklaim proteksi vendor aktif dan tidak menonaktifkan kontrol auth/RLS lainnya.
- Catatan sebelum publikasi: evaluasi deliverability SMTP Gmail/folder spam, proteksi password bocor vendor serta gate produksi terkait. Penggunaan pribadi tetap anggaran tambahan 0; tidak ada deployment publik.
- Status fase 05 menjadi done pada jalur personal. Berikutnya fase 06 (login, refresh sesi dan logout) tetap todo. Berhenti pada hasil fase 05.

+
+### 2026-12-23 — Perbaikan signup dari alamat localhost
+
+- Pemilik membuka localhost:3000 sementara NEXT_PUBLIC_APP_URL adalah 127.0.0.1:3000. Probe aman mereproduksi 403 dari Origin localhost dan 400 validasi dari origin kanonis. Keduanya sebelumnya memakai code invalid, sehingga penolakan Origin keliru ditampilkan sebagai kesalahan email/password; bukan bukti password pengguna terlalu pendek.
+- Layout Auth sekarang mengarahkan alias loopback dengan port/protokol yang sama ke origin aplikasi sebelum formulir diisi. Proxy meneruskan URL internal yang ditimpa server dan HTTP Host mempertahankan host aktual karena NextURL menormalkan loopback. Redirect berada di layout server, sehingga Location absolut tidak diubah framework menjadi redirect relatif berulang. Tidak menambah allowed origin, mengubah .env atau memakai trustHostHeader.
+- Penolakan Origin/content-type signup/confirm memakai requestRejected dengan pesan en/id tersendiri. Pemeriksaan Origin POST tetap persis terhadap appUrl; localhost alias dan situs asing tetap ditolak 403.
+- Form memiliki method=post dan action API eksplisit. Jika JavaScript belum aktif, browser tidak memakai GET untuk mengirim kata sandi ke URL; request form native tetap ditolak oleh guard content-type JSON dan tidak membuat akun. Lampiran HTML pengguna hanya diperiksa untuk diagnosis dan tidak disimpan ke repo.
+- Verifikasi development nyata: GET localhost/id/signup = 307 dengan Location absolut 127.0.0.1:3000/id/signup; GET kanonis = 200/no-store. Markup form POST tersedia. Origin asing/alias ditolak, input invalid pada origin kanonis tetap 400. Server dev proyek diverifikasi lalu direstart untuk memuat perubahan; proyek/proses lain tidak disentuh.
+- Unit auth kini 5 tes, i18n 5 tes dengan 45 kunci; typecheck/lint/format lulus. CI integration ditambah kasus redirect absolut/no loop, form POST sebelum hydration dan error Origin yang tidak menyebut password, selain alur email lokal/RLS yang sudah ada. CI perbaikan 2e2a88c lulus pada run 51238084188 (checks dan auth-integration): https://github.com/memeddc/NabBar/actions/runs/51238084188. Build produksi dan smoke HTTP redirect/nonce/fallback POST juga lulus lokal; tidak mengklaim pengiriman Gmail hosted berhasil.
+- Status fase 05 tetap review: pemeriksaan terakhir hosted masih 0 akun/profil. Pemilik perlu membuka ulang halaman signup kanonis dan mencoba alur email/konfirmasi; jangan meminta password/token di chat. Fase 06 tidak dikerjakan.
+
+
+### 2026-12-23 — Pemeriksaan setelah pemilik menyimpan Auth dan SMTP
+
+- Pemilik menyatakan seluruh pengaturan sudah disimpan, termasuk SMTP Gmail dan template. Ini laporan pemilik; nilai SMTP/URL/template tidak dibaca kembali oleh agen karena MCP tidak menyediakan pengaturan Auth dan akses browser tidak tersedia.
+- MCP: history signup_profiles 20261223024825 tetap sesuai, advisor security/performance/health complete tanpa temuan, tabel public tanpa RLS = 0. Saat pemeriksaan: akun Auth 0, profil 0 dan profil hilang 0. Tidak membuat akun/fixture atau mengirim email otomatis ke alamat yang belum ditentukan.
+- Auth settings publik HTTP 200: email aktif, signup tidak dinonaktifkan, autoconfirm=false. Localhost /id/signup dan /en/signup HTTP 200 dengan no-store, CSP nonce dan field email/password. Input invalid ditolak 400, Origin asing 403, GET API confirm 405.
+- CI terbaru pada commit 1ce8f49 selesai success: run 51232654270 (checks serta auth-integration). Migration dari nol, 16 pgTAP, lint/types dan SMTP lokal en/id tetap lulus. Tidak mengklaim tes SMTP Mailpit sebagai bukti pengiriman Gmail hosted.
+- Uji terakhir diminta kepada pemilik: daftar dari localhost, periksa email masuk, lalu tekan Konfirmasi email pada halaman aplikasi. Jangan meminta password atau tautan/token melalui chat. Fase 05 tetap review sampai hasil uji dan status akun/profil hosted dapat diverifikasi; tidak melanjutkan fase 06.
+

### 2026-12-23 — Migration fase 05 diterapkan melalui MCP Supabase

- Target MCP project_ref cocok dengan URL .env; history migration dan tabel aplikasi kosong sebelum apply, akun Auth 0. Tool metadata URL membutuhkan projects:read, tetapi akses database yang sudah diizinkan berfungsi; tidak meminta scope tambahan atau mengulang OAuth.
- apply_migration(name=signup_profiles) berhasil. History hosted mencatat versi 20261223024825. Nama file lokal disamakan ke versi hosted, tanpa mengubah byte SQL; checksum SQL ternormalisasi sama dengan statements pada history. Jangan menjalankan kembali versi lama 20261222090000 atau menambahkan duplikat.
- Verifikasi hosted: tabel public tanpa RLS = 0. profiles hanya memiliki policy SELECT sendiri untuk authenticated, email terverifikasi dan tidak blocked. Anon tidak memiliki SELECT/INSERT/UPDATE/DELETE; authenticated hanya SELECT. Trigger auth signup dan timestamp profil tersedia. Fungsi trigger tidak dapat dipanggil anon/authenticated; hanya helper konfirmasi memiliki EXECUTE authenticated dan search_path kosong.
- Advisor setelah apply: security, performance dan health complete tanpa temuan. Type generation hosted berhasil dan bentuk Row profiles sesuai tipe dari CI yang dipakai client. Akun/profil tetap 0; tidak ada fixture, seed, reset atau penghapusan data hosted.
- API publik: Auth settings HTTP 200, email provider aktif, signup tidak dinonaktifkan dan emailAutoconfirm=false. GET profiles anonim menghasilkan HTTP 401/42501. Tidak mencetak key, credential atau respons data pengguna.
- Verifikasi DB/email lokal nyata tetap didukung CI 51228489186: 16 pgTAP, lint/types dan SMTP en/id. Rename timestamp tidak mengubah schema; CI berikut memvalidasi ulang file canonical yang sama.
- Sisa fase 05 adalah konfigurasi Auth hosted: Site URL 127.0.0.1:3000, dua callback exact en/id, minimum password 10 dan template confirmation.html. Status terakhir Dashboard menunjukkan localhost:3000 tanpa redirect allowlist; belum ada bukti pengaturan tersebut disimpan. Kontrol native/browser tidak tersedia pada host agen ini, dan MCP tidak mengekspos pengaturan Auth/template. Tidak mencoba bypass lewat SQL atau credential internal.
- Status tetap review, bukan done. Panduan pengguna ada di supabase/AUTH-SETUP.md. Setelah pengaturan Dashboard selesai, verifikasi konfigurasi/alur hosted dan tutup fase 05; jangan melanjutkan fase 06 otomatis.


### 2026-12-23 — Fase 05: verifikasi selesai, hosted menunggu koneksi tulis aktif

- Commit implementasi: 93067ff; perbaikan interoperabilitas token dan tipe query: 7c6cc6c. CI run 51228489186 selesai success pada kedua job checks dan auth-integration: https://github.com/memeddc/NabBar/actions/runs/51228489186.
- Supabase lokal nyata pada runner Linux: start, reset tanpa seed, 16 pgTAP, lint DB, generate types dan diff tipe hasil generate lulus. database.types.ts berasal dari output CLI pada DB hasil migration dan digunakan createServerClient<Database>; bukan tipe placeholder.
- SMTP Mailpit nyata en/id lulus: signup API → email sesuai locale → GET scanner tidak memverifikasi → POST konfirmasi → cookie HttpOnly/SameSite=Lax → akses profil sendiri. Replay token, user belum konfirmasi, mass assignment dan Origin asing ditolak. Tes ini HTTP/SMTP integration; tidak mengklaim seluruh alur formulir diuji browser otomatis.
- Token mengikuti format resmi Supabase, termasuk prefix PKCE. CI juga memeriksa nonce CSP sama dengan atribut script HTML, no-store/no-referrer, tidak ada token/password dalam payload JSON dan user tidak dapat mengubah is_blocked. Suite lokal: 3 auth + 5 i18n + 4 PWA + 12 guard/config; 44 kunci pesan cocok. Audit produksi bersih; typecheck/lint/format/build lulus.
- Browser produksi: empat route auth × en/id × light/dark × 360/768/1280 = 48 pemeriksaan layout tanpa overflow. Input/submit 48 px, link status minimal 44 px; keyboard memindahkan fokus dengan ring terlihat. Empat screenshot signup diperiksa. Batas input diperjelas; pengukuran DOM pada dev terakhir menghasilkan kontras batas minimal 7.12:1 dan teks/petunjuk minimal 7.63:1. Tidak mengklaim tes perangkat fisik atau emulasi preferensi OS.
- MCP hosted berhasil diinventaris: project sesuai .env, schema aplikasi/migration/akun kosong, issues security/performance/health complete tanpa temuan, tidak ada error/fatal/panic pada log 24 jam yang diperiksa. Inventory ini dilakukan sebelum perubahan schema; tidak membuktikan migration hosted sudah diterapkan.
- Pemilik secara eksplisit mengizinkan akses tulis MCP untuk fase 05. Konfigurasi global menunjuk project .env, tanpa read_only, dengan feature groups database/development/debugging/docs. Login terakhir berhasil dengan OAuth hanya database:read,database:write. Toolset sesi Desktop masih belum menyediakan apply_migration; jangan memakai execute_sql sebagai jalur DDL pengganti.
- Dashboard Auth hanya dibaca karena MCP tidak mengekspos konfigurasi Auth: Site URL masih http://localhost:3000 dan Redirect URLs kosong. Belum menyimpan perubahan Auth/template, menjalankan signup hosted, migration, seed, reset atau deployment cloud. Pengaturan wajib ada di supabase/AUTH-SETUP.md.
- Status review, bukan done: muat ulang koneksi MCP pada host agen (atau lanjutkan dari agen VS Code yang memakai MCP aktif), verifikasi target/history, apply migration fase 05 melalui tool resmi, pasang/cek Auth localhost + template dan periksa kembali RLS/advisors. Izin database write sudah diberikan; jangan meminta ulang izin yang sama.
- Review keamanan: PASS pada kontrol kode/DB lokal (RLS, verified/blocked, Origin, validasi strict, cookie, CSP, token replay, PWA network-only, secret scan dan dependency); penerapan/config hosted PENDING. Workspace, Storage, keuangan, admin dan billing N/A karena tidak dibangun pada fase ini. Tidak menambah layanan berbayar.


### 2026-12-23 — Fase 05: implementasi dan verifikasi berjalan

- MCP sudah berfungsi pada target .env. Tabel public/private aplikasi, fungsi aplikasi, migration dan akun Auth kosong; issues security/performance/health complete tanpa temuan. Log error/fatal/panic 24 jam kosong. Publishable key aktif tersedia. Tidak mengubah data hosted.
- Tersedia form en/id, API signup dan konfirmasi POST, token dalam fragmen URL, cookie HttpOnly, Origin/Zod/body limit, CSP nonce auth/no-store/no-referrer, serta migration profiles dengan RLS dan backfill idempoten. Hanya SELECT profil sendiri untuk user terverifikasi dan tidak blocked.
- Local check lulus: auth:check 3 tes, i18n:check 5 tes/44 kunci, pwa:check 4 tes, supabase:verify 12 tes, config CLI valid, typecheck, lint, format, build dan audit produksi tanpa vulnerability.
- Job CI auth-integration baru menguji reset/migration, 16 pgTAP, lint/types dan email SMTP nyata en/id dengan build produksi. Hasil belum tersedia saat commit implementasi ini; jangan menandai selesai.
- Hosted tetap read-only: apply_migration tidak tersedia. Konfigurasi Auth/template hosted belum diperiksa/diubah; instruksi tepat ada di supabase/AUTH-SETUP.md. Implementasi fase 06 tidak dibuat.


### 2026-12-22 — Pemulihan target dan login MCP Supabase

- Pemeriksaan aman membuktikan project_ref MCP berbeda dari URL Supabase di .env. Login target lama menampilkan akun tidak memiliki akses ke organisasi tujuan. Tidak mencetak credential atau mengubah .env.
- Menyamakan target MCP global supabase dengan project yang telah ditentukan .env melalui codex mcp add; hostname resmi, feature flags dan read_only=true dipertahankan. CLI resmi menyelesaikan OAuth dengan Successfully logged in.
- Setelah login, resources/list sesi agen masih gagal startup dengan pesan refresh OAuth lama; tool Supabase belum tersedia. Perlu memuat ulang koneksi/sesi Codex. Belum membaca schema/history/konfigurasi Auth melalui MCP, belum menjalankan migration atau mengubah data hosted.
- pnpm supabase:check kembali lulus: Auth health dan probe Data API GET tanpa mengambil baris. Ini pemeriksaan konektivitas API dari komputer lokal, bukan bukti inventory SQL, keamanan RLS atau alur registrasi lengkap.
- Localhost /id merespons HTTP 200. Browser menampilkan judul Nabung Bareng dan halaman awal Indonesia. Server development yang sudah berjalan di port 3000 dipertahankan; tidak mengklaim alur registrasi atau query tabel aplikasi telah tersedia.
- Fase 05 tetap blocked; kode auth, migration profiles dan tes email/RLS belum dibuat. Workflow main serta penghapusan branch selesai sudah dipush pada commit 1cb5127.


### 2026-12-22 — Awal fase 05: workflow main dan prasyarat MCP

- Instruksi pemilik menggantikan workflow branch fase: mulai sekarang langsung di main, commit/push setelah verifikasi; hapus branch selesai setelah commit tersimpan di main/remote. Tidak force-push atau menghapus commit unik.
- Repo awal bersih. Fetch membuktikan main ancestor dari phase-04-supabase-v2; fast-forward main ke e5fcc40 dan push berhasil. CI baseline pada commit itu selesai success (run 51223128699). Branch lokal docs/roadmap-v2, phase-00-foundation-v2, phase-01-theme-v2, phase-02-i18n-v2, phase-03-pwa-v2 dan phase-04-supabase-v2 dihapus memakai git branch -d setelah tergabung; remote phase-03/04 dihapus setelah origin/main terverifikasi.
- Pemilik mengarahkan penggunaan MCP Supabase untuk inventory hosted dan koneksi localhost. Pemeriksaan config Codex menunjukkan server supabase enabled, streamable_http, OAuth; tidak mencetak token/credential. Percobaan akses MCP gagal saat startup: OAuth token refresh gagal dan respons server tidak dapat diparse. Tidak ada query schema, migration, pengubahan Auth atau data hosted melalui MCP yang berhasil pada sesi ini.
- Fase 05 blocked pada prasyarat MCP; belum membuat kode registrasi/migration, belum menguji email/RLS atau mengklaim fase selesai. Koneksi API baca fase 04 tetap bukti terdahulu dan tidak dianggap pengganti MCP yang diminta sekarang.
- Docker tidak tersedia dan WSL belum terpasang pada komputer ini. Alternatif runner GitHub Actions standar untuk tes Supabase lokal telah diperiksa: repo publik dan workflow baseline berhasil. Belum menambah job DB atau provisioning layanan, serta tidak menggunakan credential hosted di CI.
- Dokumen workflow Git, MEMORY dan status progress diselaraskan dengan instruksi pemilik. Verifikasi perubahan dokumentasi: ancestry/remote commit, penghapusan branch merged, diff whitespace dan tautan konteks. Langkah berikutnya memulihkan OAuth MCP lalu inventory target, sebelum implementasi fase 05.

### 2026-12-22 — Fase 04 v2.2 selesai

- Branch: phase-04-supabase-v2; commit/push setelah verifikasi sesuai instruksi pemilik. Selesai fase ini saja; tidak merge/deploy, membuat tabel/enum/bucket/job, seed, reset hosted atau menerapkan migration cloud. Fase 05 belum dimulai.
- Selesai: Supabase CLI 3.7.0 dipin sebagai dev dependency, konfigurasi lokal minimal supabase/config.json, script start/stop/reset/test/lint/types lokal, dokumentasi akses cloud, server-only config dan checker API baca saja. server-only 0.0.1 dipakai langsung untuk guard modul server. Tidak memasang Supabase JS/SSR atau client admin karena belum ada request auth/data aplikasi yang memerlukannya.
- Env: .env.example hanya berisi tiga variabel yang benar-benar dibaca: NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY dan NEXT_PUBLIC_APP_URL. Pada awal sesi belum ada file env; pemilik kemudian mengisi env dengan nama SUPABASE_URL/PUBLISHABLE_KEY. Setelah izin eksplisit pemilik, agent hanya menyesuaikan dua nama itu dan menambahkan APP_URL lokal. Nilai credential tidak dicetak atau masuk Git; variabel lain tidak digunakan/dikirim checker.
- Validasi menolak env kosong, URL non-origin/credential/query/path, HTTP non-loopback, secret key, service-role/legacy JWT. Error menyebut nama variabel/petunjuk setup, tanpa nilai/stack respons mentah. Checker tidak mengikuti redirect, memakai GET, timeout 10 detik, no-store dan tanpa cookie. Tidak ada fallback credential atau koneksi sukses palsu.
- Koneksi hosted nyata lulus dengan publishable key dari env: GET /auth/v1/health = 200 (GoTrue); GET /rest/v1/__phase04_connection_probe__?select=id&limit=0 = 404/PGRST205 yang berarti tabel probe tidak ditemukan. Tidak membuat tabel probe dan tidak mengambil baris pengguna. Root OpenAPI /rest/v1/ sempat memberi 401 karena memang membutuhkan secret key; checker diperbaiki mengikuti panduan Supabase untuk probe publishable, tanpa beralih ke key privileged. Hanya PGRST205 yang diterima sebagai 404 yang diharapkan; 401/403/404 lain tetap gagal.
- Probe tersebut membuktikan API project pada URL env dapat dijangkau dengan key yang dipakai; bukan bukti schema hosted kosong, akses ke tabel aplikasi, RLS, kredensial SQL migration atau kesamaan isi DB hosted dengan repo. Schema/migration v1 hosted tidak diinventaris atau diubah pada fase tanpa migration ini. Akses SQL/history harus diverifikasi sebelum fase yang benar-benar memigrasikan schema.
- CLI lokal memakai project_id nabung-bareng-local, port API 54321/DB 54322, Postgres 17, hanya schema public dan auto_expose_new_tables:false. Seed, Studio/AI, SMTP, Storage, Realtime, Analytics dan Edge Runtime dimatikan sesuai pemakai saat ini. supabase config validate melaporkan valid/complete, errors=[] dan warnings=[] tanpa menghubungi cloud.
- Wrapper lokal menolak semua argumen tambahan/target --remote, --linked, --db-url, --stack, --workdir dan --yes. Workdir/cwd diikat ke root repo; environment Supabase/PG/DB URL/approval/CLI override dibuang, Docker dipaksa ke socket lokal dan experimental stack dimatikan. Reset selalu tanpa seed. Tidak menyediakan script apply/reset cloud. Test/types gagal jelas saat belum ada migration, bukan menghasilkan tes hijau/tipe kosong; generated types baru ditulis atomik setelah CLI benar-benar sukses.
- pnpm supabase:verify: 12 tes Node bawaan lulus, meliputi env kosong/invalid, larangan key privileged, origin aman, probe GET dan detail error yang disembunyikan, penolakan false positive HTTP, pembatas argumen CLI, socket/env lokal dan identitas config. Tes CLI env kosong secara nyata exit 1. Mock hanya dipakai untuk kasus gagal di suite; koneksi hosted diuji terpisah dan benar-benar lulus.
- Verifikasi lulus: pnpm install --frozen-lockfile; pnpm db:config:check; pnpm supabase:verify; pnpm supabase:check (nyata); pnpm typecheck; pnpm lint (0 warning); pnpm format:check; pnpm build; pnpm i18n:check (21 kunci + 5 tes); pnpm pwa:check (4 tes); audit produksi dan semua dependency tanpa known vulnerabilities. CI ditambah supabase:verify dan db:config:check tanpa credential cloud/Docker. GitHub Actions belum diklaim dijalankan pada branch fitur.
- Smoke aplikasi produksi lokal 127.0.0.1:3107: /en dan /id 200 dengan html lang/konten sesuai; manifest 200 dan standalone. Server uji dihentikan. Tidak mengubah UI atau kebijakan cache SW; pemeriksaan visual ulang N/A pada perubahan tooling/server ini. Pemindaian 30 file client build menemukan nol nilai credential privat dari env.
- Batas runtime lokal: Docker tidak ditemukan/aktif di Windows pengujian; pnpm db:start:local berhenti dengan petunjuk Docker dan exit 1 sebelum menjalankan Supabase/cloud. Native runtime CLI belum mendukung Windows. Start/reset DB, lint database, pgTAP/RLS dan type generation nyata belum dijalankan. Belum ada schema aplikasi di repo v2, jadi tidak membuat migration/SQL test/tipe placeholder untuk memenuhi checklist. Bukti eksekusi DB menjadi wajib saat schema pertama dibuat; Docker adalah prasyarat lingkungan yang belum terpenuhi.
- Review security: PASS untuk server-only, publishable-only/GET/no-store/no redirect, penyamaran error, guard target reset, ignore env/state CLI, audit dependency dan scan nilai privat pada client. SQL/RLS/grant per tabel/Storage/auth user/lifecycle: N/A karena tidak ada schema/fitur itu pada fase ini; schema cloud lama tidak dianggap aman hanya dari probe koneksi. Penerapan cloud tetap diblokir sampai hak SQL dan target/history diverifikasi.
- Dokumentasi: README aplikasi + supabase/README.md, MEMORY dan ADR-026 diperbarui. Langkah berikutnya fase 05 atas instruksi baru, dengan prasyarat runtime DB/akses migration ditangani sebelum perubahan schema.

### 2026-12-22 — Fase 03 v2.2 selesai

- Branch: phase-03-pwa-v2. Pemilik mengotorisasi commit dan push ke GitHub setelah setiap fase. Baseline konteks + fase 00–02 yang sebelumnya belum di-commit disimpan terpisah sebagai 8e69281 (chore: checkpoint personal roadmap and phases 00-02); perubahan fase ini memakai commit feat(pwa): add manifest and offline navigation fallback. Tidak melakukan merge/deploy/migration atau lanjut fase 04.
- Hasil: manifest id/scope/start_url root, display standalone, ikon PNG proyek 192/512, maskable 512 dan Apple 180 dengan sumber SVG simbol dua lingkaran. Tidak mengambil aset pihak ketiga atau layanan berbayar. Metadata nama aplikasi, Apple title/status bar/touch icon, mobile-web-app-capable dan theme-color tersedia pada en/id.
- Serwist 9.6.0: @serwist/next untuk integrasi build, serwist untuk worker yang dibundel, @serwist/cli sebagai peer build yang diwajibkan versi ini. Build/dev memakai Webpack; typegen/Turbopack dan development menonaktifkan integrasi. Package ESM eksplisit untuk menjalankan tes TS dengan Node 24. Tidak memasang runner tes baru.
- Precache dibatasi dua dokumen publik /en/offline dan /id/offline, empat PNG serta JS/CSS/font immutable di /_next/static. Allowlist dipakai saat transform build dan saat worker membaca manifest. Route normal memakai NetworkOnly; fallback hanya navigasi dokumen same-origin di luar /api dan /auth. Fetch API/auth/data/RSC/cross-origin tidak disimpan; tidak memakai defaultCache, runtime cache atau cacheOnNavigation.
- Halaman offline en/id menerangkan koneksi terputus dan menyediakan form GET coba lagi ke homepage locale. Preferensi tema tetap dipakai. Tidak ada sinkronisasi/mutasi offline, push, background sync atau prompt update. Worker generated diabaikan Git/lint/format dan endpoint sw.js memakai no-store serta scope root.
- Dependency review: semver 7.8.5 yang dipin @serwist/next terkena GHSA-rfgr-cjwv-66j6 (moderate). Override sempit @serwist/next>semver ke 7.8.6 menghapus temuan; kedua audit selanjutnya bersih. Jangan menghapus override sebelum dependency upstream memakai versi aman. Tidak ada lifecycle script baru yang diizinkan.
- Pemeriksaan lokal lulus: frozen install, typecheck, lint 0 warning, format:check, build Webpack, i18n:check (21 kunci + 5 tes), pwa:check (4 tes kebijakan cache), audit produksi dan semua dependency tanpa known vulnerabilities. CI ditambah pwa:check; hasil GitHub Actions belum diklaim karena yang dikirim adalah branch fitur, tanpa PR/merge main.
- Smoke HTTP produksi: 8 kelompok pemeriksaan lulus untuk manifest application/manifest+json, display/scope/start_url/id, signature/ukuran/MIME empat PNG, JavaScript worker/no-store/scope, metadata dan dokumen offline kedua locale. Uji HTTP tidak dianggap bukti worker aktif; browser diuji terpisah.
- Browser produksi 127.0.0.1:3107: registrasi /sw.js scope / berstatus activated dan mengontrol tab. Cache berisi 36 entry, hanya HTML /id/offline dan /en/offline; sisanya aset statis/font/ikon. Setelah probe JSON sintetis 200, RSC 200 serta endpoint API/auth 404, entry tetap 36 dan tidak ada path data/halaman aplikasi di cache. Endpoint API/auth belum memiliki backend; tes ini bukan klaim auth/integrasi Supabase lulus.
- Server produksi benar-benar dihentikan: navigasi ke path baru /id/connection-test dan /en/connection-test menampilkan fallback lokal dalam bahasa yang sesuai, dengan CSS/font dan tema gelap tetap berfungsi. Keempat probe JSON/RSC/API/auth gagal melalui jaringan, bukan mendapat respons offline tersimpan; cache tetap 36 dengan hanya dua dokumen offline. Setelah server hidup, tombol Try again kembali ke /en dan probe jaringan kembali merespons, cache tidak bertambah. Ini uji origin tidak terjangkau, bukan emulasi airplane mode perangkat fisik.
- UI offline diperiksa visual pada 12 kombinasi en/id × light/dark × 360/768/1280, dengan lebar aktual diverifikasi dari DOM. Tidak ada overflow; tombol 44 px tinggi, fokus keyboard terlihat. Token kontras yang sudah diverifikasi tetap dipakai, tanpa animasi baru; CSS reduced-motion tetap tersedia. Console sebelum simulasi kegagalan jaringan tanpa error/warning. Error fetch saat origin mati memang bagian uji.
- Development diuji pada salinan source terisolasi dengan dependency yang sama di 127.0.0.1:3108, karena server pengguna port 3000 sedang aktif dan tidak dihentikan. Log Serwist is disabled; browser setelah homepage terhidrasi menunjukkan controller null, registrasi [] dan cache []. Server uji produksi/development dihentikan; helper HTML/JSON sementara di public dihapus sebelum commit.
- Batas perangkat: Android/iOS fisik tidak tersedia, sehingga instalasi/launch standalone dan airplane mode pada perangkat tersebut belum diuji. Panduan install dan pemeriksaan lanjutan ada di README. Manifest valid dan worker aktif bukan klaim kelulusan Lighthouse/performa atau kesiapan deployment publik.
- Review security: PASS untuk precache allowlist, network-only data, tanpa secret/env di diff, dependency terpakai/audit bersih dan helper pengujian tidak dikirim. RLS/Storage/auth user/keuangan/admin/push/logout: N/A karena belum ada fiturnya; kontrol tersebut tetap wajib pada fase terkait. Tidak ada reset cloud atau biaya tambahan.
- ADR-025 mencatat batas cache/build/offline; instruksi auto commit/push disimpan di AGENTS dan MEMORY. Berhenti pada fase 03; fase 04 belum dimulai.

### 2026-12-22 — Fase 02 v2.2 selesai

- Branch: phase-02-i18n-v2. Selesai fase ini saja; perubahan fase 00–01/konteks sebelumnya dipertahankan. Tidak ada commit/push, PR, deployment atau migration Supabase.
- Selesai: next-intl 4.17.4, routing /en dan /id, deteksi browser dan pilihan bahasa publik. Teks homepage, judul/deskripsi metadata, picker tema, label navigasi dan 404 berpindah ke messages/en.json serta id.json (18 kunci per locale). Nama merek tetap Nabung Bareng. English adalah fallback locale saat bahasa browser tidak didukung; tidak menutupi kunci hilang karena CI menolaknya.
- Prioritas bahasa: prefix URL → cookie NABUNG_LOCALE → Accept-Language → en. Cookie hanya preferensi bahasa, sameSite:lax, umur satu tahun. Persistensi ke profil belum berlaku karena akun/profil belum ada. Tidak menambah helper uang/tanggal atau konfigurasi banyak negara tanpa pemakai.
- Server-first: layout/page/switcher terjemahan di server; client hanya menerima namespace appearance yang dipakai picker. Type augmentation membatasi locale serta kunci pesan. Locale divalidasi sebelum pemilihan dua import JSON yang eksplisit. next/root-params dipakai sesuai Next 16.5.3; /en dan /id tetap statis dari generateStaticParams.
- 404: route catch-all memanggil notFound untuk locale yang dikenal; global-not-found memberi fallback en pada request di luar matcher/locale. globalNotFound diaktifkan karena root layout berada di [locale]. Komponen konten 404/font dipakai bersama kedua jalur itu, bukan placeholder fitur baru.
- i18n:check dijalankan di CI dan lokal: key nested harus identik, leaf wajib string nonkosong, syntax ICU diparse dan nama/jenis argumen termasuk tag serta argumen di dalam plural/select dibandingkan. Parser @formatjs/icu-messageformat-parser 3.5.23 dev-only digunakan langsung oleh checker. Kategori plural boleh berbeda per locale. Lima tes Node bawaan membuktikan fixture valid lulus, key hilang/lebih, parameter berganti/hilang/tipe berbeda, ICU rusak, struktur tidak valid serta JSON rusak ditolak. Tes CLI secara nyata memeriksa exit 1 ketika key hilang dan exit 0 untuk fixture valid; tidak memasang test runner baru.
- Verifikasi lulus: pnpm install --frozen-lockfile; pnpm i18n:check (18 kunci, 5 tes); pnpm typecheck; pnpm lint (0 warning); pnpm format:check; pnpm build; pnpm audit --prod --audit-level=high dan pnpm audit --audit-level=high (keduanya tidak ada known vulnerabilities). Workflow GitHub tersedia tetapi belum dijalankan karena tidak ada push/PR.
- Instalasi awal mendeteksi optional install scripts transitive @swc/core dan @parcel/watcher dari next-intl. pnpm-workspace.yaml secara eksplisit menolak kedua script; build memakai package native prebuilt yang tersedia. Frozen install berikutnya lulus tanpa ignored-build failure. Tidak mengaktifkan message extraction/watch atau script install yang tidak dipakai; verifikasi lingkungan Windows lokal, Linux CI belum dijalankan.
- Smoke HTTP produksi di 127.0.0.1:3107: 13 pemeriksaan lulus, termasuk root redirect id-ID/en-US/unsupported fr, cookie mengalahkan header, cookie invalid diabaikan, prefix eksplisit mengalahkan cookie, kedua locale 200 dengan html lang/metadata benar dan cookie diperbarui, 404 localized serta path di luar matcher tetap 404. X-Powered-By tidak ada.
- Browser homepage: 12 kombinasi en/id × light/dark × 360/768/1280 px diperiksa visual, semuanya scrollWidth=clientWidth. Link bahasa minimum sekitar 68.6 × 44 px; label tema ≥87.46 × 96 px pada mobile. Sorotan locale aktif memakai aria-[current=page] dan aria-current=page; bukan mengandalkan warna saja.
- Tema gelap tetap setelah klik/keyboard switch locale dan reload. Tema terang tetap sesudah switch+reload. Sistem tetap terpilih sesudah switch+reload dan resolved dark sama dengan preferensi perangkat. Membuka / setelah memilih id kembali ke /id. Tab menampilkan ring fokus pada link bahasa, panah tetap mengganti radio tema. Console browser tidak mencatat error/warning atau hydration mismatch.
- Halaman 404 localized: 12 kombinasi locale/tema/lebar diperiksa geometri, screenshot mobile kedua tema/locale diperiksa visual; semua tanpa overflow dan link kembali ≥44 px, kembali ke homepage locale yang benar. Token kontras fase 01 tetap dipakai; link aktif primary/primary-soft ≥7.29:1, link biasa muted/surface ≥7.63:1. CSS reduced-motion build masih transition-property:none; font lokal loaded. Tidak mengeklaim emulasi preferensi OS, pengujian OS live atau perangkat fisik.
- Review keamanan: PASS — locale allowlist dan import eksplisit; output teks/rich text lewat next-intl tanpa HTML mentah; cookie/localStorage hanya preferensi non-sensitif; tidak mengubah/membaca credential, mengirim data privat atau menambah layanan berbayar. Dependency baru memiliki pemakai dan audit bersih. Database/RLS/Storage/auth/financial input/SW/admin/push: N/A, belum ada fiturnya.
- Keputusan: ADR-024 mencatat routing/deteksi/cookie, root params, 404 dan checker ICU. Batas: penyimpanan profil menunggu fitur profil; uang/tanggal mengikuti fase saat pertama dipakai. Berhenti di fase 02; fase 03 belum dimulai.

### 2026-12-22 — Fase 01 v2.2 selesai

- Branch: phase-01-theme-v2. Perubahan fase 00/konteks sebelumnya dipertahankan. Tidak ada commit/push, PR, deployment atau migration.
- Selesai: satu halaman awal bertoken Vow, Plus Jakarta Sans lokal, Tailwind 4, tema Terang/Gelap/Sistem dan preferensi per perangkat melalui next-themes. Homepage tetap Server Component; provider/picker saja client. Radio native dengan fieldset, legend, deskripsi, checked state dan label penuh; tidak perlu Button/Card/shadcn atau katalog komponen.
- Dependency baru yang dipakai: next-themes 0.4.6 (runtime), tailwindcss dan @tailwindcss/postcss 4.3.5 (build). Versi exact, lockfile diperbarui. Tidak memasang motion, ikon library, backend atau test runner tanpa consumer.
- Aset font variable 200–800 diambil dari riwayat repo, bukan scaffolding aplikasi lama. File TTF dan lisensi OFL disertakan; next/font/local melayani font dari aplikasi. Browser membuktikan font Jakarta loaded. Tidak ada unduhan font saat build dari Google.
- Verifikasi repo lulus: pnpm install --frozen-lockfile; pnpm typecheck; pnpm lint (0 warning); pnpm format:check; pnpm build. pnpm audit --prod --audit-level=high dan pnpm audit --audit-level=high melaporkan tidak ada known vulnerabilities. Workflow GitHub belum dijalankan karena tidak ada push/PR.
- Browser pada build produksi 127.0.0.1:3107: enam kombinasi light/dark × 360/768/1280 px diperiksa visual. scrollWidth sama dengan clientWidth di semua kombinasi, teks/kontrol tidak terpotong. Target label terkecil sekitar 87.46 × 96 px, melebihi 44 × 44 px.
- Terang dan Gelap tetap terpilih setelah reload; tombol panah memindahkan radio dan tema; fokus label terlihat memakai primary. Sistem terpilih dan resolved dark sesuai prefers-color-scheme perangkat pengujian. Console tidak mencatat error/warning termasuk hydration.
- Kontras dihitung dengan rumus luminansi WCAG dari token yang juga dibaca pada DOM: delapan pasangan teks/latar per tema (teks utama, sekunder, pilihan tema, label merek, aksen, fokus); minimum 6.28:1, seluruh teks ≥4.5:1. Border dekoratif bukan indikator pilihan tunggal; radio checked native tetap terlihat.
- Reduced motion: stylesheet build diperiksa memiliki @media (prefers-reduced-motion: reduce) dengan transition-property:none pada pilihan tema; pergantian tema memakai disableTransitionOnChange. Tidak mengeklaim pengujian emulasi preferensi OS atau pergantian OS secara live; perangkat iOS/Android fisik belum diuji.
- Review keamanan: PASS — localStorage hanya menyimpan preferensi tema nabung-bareng-theme; tidak menyimpan token, sesi atau data finansial. Tidak menambah HTML mentah, script pihak ketiga, credential/env atau request backend. Dependency terpakai dan kedua audit bersih. Database/RLS/Storage/auth/privileged/admin/SW/push: N/A, belum ada consumer fase ini.
- Kebersihan: dua komponen client yang langsung dirender, tidak ada AppShell, maskot, dashboard, data dummy, menu belum jadi, abstraksi generik atau layanan berbayar. Snapshot hydration pada radio hanya membedakan server/client, bukan subscription fitur masa depan.
- Keputusan: ADR-023 menjelaskan font lokal dan kontrol native. Langkah berikutnya fase 02 hanya atas instruksi baru; berhenti pada fase 01.

### 2026-12-22 — Fase 00 v2.2 selesai

- Branch: phase-00-foundation-v2. Tidak melakukan commit/push, PR, deploy atau migration; perubahan konteks sebelumnya dipertahankan.
- Selesai: Next.js App Router + TypeScript strict, halaman awal statis tanpa demo data, ESLint/Prettier, ignore/generated-file rules, lockfile, README setup dan CI empat pemeriksaan + audit produksi. Server lokal default hanya 127.0.0.1.
- Runtime/tooling yang diuji: Node 24.22.3, pnpm 11.25.0, Next 16.5.3, React/React DOM 19.3.1, TS 6.0.3, ESLint 9.39.5, Prettier 3.10.3. Runtime hanya 3 dependency; tooling hanya compiler/type/lint/format yang dipakai.
- Verifikasi lulus: pnpm install --frozen-lockfile; pnpm typecheck; pnpm lint (0 warning); pnpm format:check; pnpm build; pnpm audit --prod --audit-level=high; pnpm audit --audit-level=high. Kedua audit melaporkan tidak ada known vulnerabilities.
- Smoke produksi pada 127.0.0.1:3107: GET / = 200, title/h1/lang=id benar, X-Powered-By tidak ada, route asing = 404. Smoke development pada 3108: GET / = 200. Kedua server uji dihentikan sesudah verifikasi.
- Startup Next.js diverifikasi tidak mengubah AGENTS.md setelah agentRules/agentUpgrade dimatikan. allowJs:false mencegah typegen mengubah konfigurasi/format; root Turbopack eksplisit menghindari lockfile folder induk.
- CI menggunakan action yang dipin SHA dan Node dari .node-version. File workflow tersedia dan perintahnya lulus lokal; workflow GitHub belum dijalankan karena tidak ada push/PR pada sesi ini.
- Batas: tidak ada unit test karena belum ada logika bisnis. Uji perangkat/tema/aksesibilitas visual menyeluruh belum menjadi klaim fase ini; tampilan/tema adalah fase 01. Supabase, auth, i18n, PWA, OCR, billing dan migration tidak dikerjakan.

Review security pada perubahan fase ini:

| Kontrol | Hasil | Bukti |
|---|---|---|
| Dependency dan versi | PASS | Runtime 3 dependency, versi exact + lockfile; audit produksi dan seluruh dependency bersih |
| Secret/generated files | PASS | Tidak membuat env/credential; git check-ignore memverifikasi .env, .env.local, .env.production, node_modules, .next, next-env dan tsbuildinfo |
| Mutasi/data finansial/RLS/Storage | N/A | Belum ada backend, user input atau database pada fase 00 |
| Browser/static content | PASS | Halaman Server Component sederhana, tanpa HTML mentah, script pihak ketiga, data pribadi atau service worker |
| CI/operasional | PASS | contents:read, action SHA tetap, frozen lockfile, tanpa credential persistence atau deployment |
| Lifecycle/privileged/admin/push | N/A | Tidak ada consumer atau fasilitas tersebut |

- Langkah berikutnya: fase 01 hanya atas instruksi baru. Berhenti pada hasil fase 00.


### 2026-12-22 — Prioritas penggunaan pribadi (v2.2)

- Pemilik ingin memakai sendiri dan menguji seluruh fitur pribadi sebelum komersialisasi/deployment.
- Menandai 27, 52–55, 59, 63–64 deferred; 57 fase personal tetap todo, berikutnya 00. Nomor fase tidak berubah.
- Memutus dependency billing/admin dari upload, skenario KPR, rencana nikah, shared expense, PDF/Excel, export pribadi dan pengujian PWA.
- Tidak ada paywall atau fake Pro. Auth/RLS/ownership/private Storage, pengujian data, tanpa OCR dan anggaran 0 tetap berlaku.
- Sesi ini hanya menyelaraskan dokumen; belum menjalankan fase 00, membeli layanan atau melakukan deployment.
- Verifikasi struktur, link, status dan dependency jalur personal dicatat pada pemeriksaan dokumen.

### 2026-12-22 — Upload manual tanpa OCR (roadmap v2.1)

- Atas instruksi pemilik, OCR/AI dihapus dari scope aktif; gambar hanya lampiran dan semua angka/tanggal manual.
- Menghapus fase ekstraksi, mengganti alur screenshot/struk dengan upload biasa, menomori ulang menjadi 65 fase 00–64. Fase berikutnya tetap 00, todo.
- Membersihkan kolom/enum/source/kuota/metrik OCR dari target schema/PRD, menambahkan skill image-upload serta aturan anggaran tambahan 0.
- ADR-020 membatalkan keputusan OCR lama. Riwayat tetap ditandai sebagai sejarah, bukan instruksi aktif.
- Sesi ini hanya mengubah dokumen; tidak membuat panggilan AI, resource berbayar atau migration hosted.
- Verifikasi: 65 fase, 65 status todo, seluruh prasyarat/tautan lokal valid; tidak ada skill OCR atau fase 65 tersisa. Pemeriksaan difokuskan dokumen, karena aplikasi belum dibangun. Log reset berikut memakai roadmap v2 lama yang sudah digantikan.

### 2026-12-22 — Reset konteks dan roadmap v2

- Membaca seluruh 36 file ai-context v1: PRD, 5 spesifikasi, 15 prompt fase + overview, 9 skill, README/AGENTS dan 3 memory.
- Mengganti 15 fase besar dengan 66 fase kecil. Fase membuat skema/izin/server/UI/tes hanya untuk hasilnya sendiri.
- Menyelaraskan aturan selesai, workflow, pembacaan env, pemasangan dependency, serta pembagian tabel/bucket/helper per fitur.
- Menjaga target PWA Free/Pro; provider pembayaran/harga dan white-label tetap keputusan lanjutan, bukan dependency fondasi.
- Mengarsipkan status v1 dan menambahkan ADR reset. Belum membuat aplikasi, menjalankan tes aplikasi, atau menerapkan migration hosted pada sesi ini.
- Verifikasi dokumen: 90 file Markdown, 66 prompt fase (140–196 kata, rata-rata 165), 66 baris todo dan 671 tautan lokal valid; tidak ada dependency hilang/maju. git diff --check lulus. Belum ada aplikasi untuk diuji.

### 2026-12-23 — Fase 06, implementasi dan verifikasi lokal

- Implementasi langsung di main: POST login/logout dengan Origin dan Zod strict, guard getUser + profil/RLS, halaman akun en/id, refresh @supabase/ssr di proxy yang meneruskan cookie ke RSC dan browser. Tidak ada migration baru.
- Cookie HttpOnly/SameSite=Lax dan Secure pada HTTPS; API/akun no-store + nonce CSP. Logout mencabut refresh session perangkat ini, menghapus cookie dan memakai navigasi dokumen penuh untuk membuang state router; tema dan precache publik dipertahankan. Belum ada cache runtime privat atau push untuk dibersihkan.
- Lokal lulus: typecheck, lint, format, build produksi, audit produksi tanpa temuan, 28 tes Node (auth 7, i18n 5, PWA 4, Supabase/guard 12), 56 kunci bahasa dan config CLI valid.
- Tes integrasi Supabase/Docker dan Chromium dijalankan di CI: signup/email nyata Mailpit, login UI, JWT benar-benar kedaluwarsa, refresh/rotasi cookie, logout, isolasi perangkat, profil blocked/hilang dan RLS. JWT 120 detik hanya config stack lokal; hosted tidak diubah. Bukti CI masih menunggu, fase belum dinyatakan selesai.
- Playwright 1.66.1 dipasang hanya sebagai dev dependency yang langsung dipakai job auth-integration. Browser diunduh hanya ke runner CI. CUA/browser komputer tidak tersedia pada sesi ini; tidak mengklaim pengujian UI hosted/perangkat fisik.
- Hosted tidak di-reset, akun pengguna tidak diubah. Spam Gmail dan fasilitas leaked-password protection vendor yang membutuhkan paket tetap gap rilis yang sudah dicatat fase 05.
- Security review sementara: validasi/Origin, fail-closed guard, cookie/cache, dependency dan secret diperiksa lokal. Bukti layanan/RLS/browser menunggu CI; Storage/workspace/admin/MFA/push N/A karena belum ada. Fase 07 belum dikerjakan.

### 2026-12-23 — Fase 06, regresi fixture browser

- CI [run 39](https://github.com/memeddc/NabBar/actions/runs/51273571711): job checks lulus. Job integrasi melewati DB lokal/migration, 16 pgTAP, lint, types dan build; login UI mencapai akun, lalu tes gagal karena fixture mengisi key tema “theme” padahal aplikasi memakai “nabung-bareng-theme”. Ini kegagalan fixture, bukan bukti seluruh integrasi lulus.
- Memperbaiki key fixture, menunggu class tema sebelum memeriksa, dan mencakup en/light desktop serta id/dark mobile. Menambah penolakan cookie invalid dan pemeriksaan Cache Storage tanpa respons akun/auth.
- Smoke development HTTP localhost en/id lulus: form POST/autocomplete, nonce setiap script, no-store, redirect alias login/akun, akses akun anonim, penolakan API GET/Origin/redirect override. Hosted MCP: profiles 1, blocked 0, confirmed 1, tabel publik tanpa RLS 0. Advisor tetap melaporkan satu warning leaked-password protection vendor; tidak ada perubahan paket atau credential.
- Integrasi penuh menunggu pengulangan CI. Fase 06 tetap in-progress.

### 2026-12-23 — Fase 06, koreksi pemeriksaan cache browser

- CI [run 40](https://github.com/memeddc/NabBar/actions/runs/51274249707): checks dan tahap DB/build lulus; login, tema serta cookie browser melewati pemeriksaan. Tes cache gagal karena regex terlalu luas ikut mencocokkan chunk JS statis pada /_next/static/.../account/page-....js. Aset statis publik ini memang termasuk precache yang diizinkan; hasil gagal tersebut belum membuktikan halaman akun disimpan.
- Mengganti pencocokan substring dengan allowlist public precache pada pathname setiap entri Cache Storage. Ini tetap menolak HTML account dan API/auth, sekaligus mengizinkan chunk JS publik. Kebijakan cache aplikasi tidak dilonggarkan.
- Audit seluruh dependency termasuk dev tooling lulus tanpa temuan. Integrasi penuh tetap menunggu CI; fase 06 belum done.

### 2026-12-23 — Fase 06, fixture status profil lokal

- CI [run 41](https://github.com/memeddc/NabBar/actions/runs/51274988610): checks lulus. Integrasi membuktikan login UI, cache publik, JWT benar-benar expired lalu refresh/rotasi tersimpan di browser/RSC, logout, pencabutan refresh perangkat ini, tema tetap dan sesi perangkat lain tetap aktif.
- Tes berikutnya gagal saat setup fixture blocked menggunakan service_role melalui Data API: role itu tidak memiliki grant UPDATE pada profiles. Tidak menambah grant, mengubah migration terapan atau membuat bypass aplikasi demi fixture.
- Setup blocked/unblock/missing fixture dialihkan ke psql pada container dan socket Postgres lokal tetap. Guard config/URL/DOCKER_HOST diwarisi dari tooling lokal; ID harus UUID dan termasuk akun yang dibuat proses tes ini. SQL hanya tiga operasi tetap, tepat satu profil; keluaran mentah/credential tidak dicetak. Client admin Auth hanya dipakai untuk menghapus akun fixture lokal di akhir.
- Menjalankan kasus en (termasuk blocked/missing) lebih dulu; tes expiry 120 detik pada kasus id setelahnya agar kegagalan setup diketahui sebelum menunggu token. Status akhir tetap menunggu semua tes CI lulus; hosted tidak diubah.

### 2026-12-23 — Fase 06 selesai untuk pengujian pribadi

- Hasil: login en/id dan halaman akun minimal dengan logout. requireUser dan proxy memvalidasi getUser, verifikasi email serta profil lewat RLS; profil missing/blocked dan query error ditolak. Tidak ada dashboard kosong, MFA/admin guard palsu atau fitur fase 07.
- [CI terverifikasi](https://github.com/memeddc/NabBar/actions/runs/51275993501): checks dan auth-integration success. Frozen install, typecheck, lint, format, build produksi, audit produksi, 28 tes Node, 56 kunci i18n, config CLI, migration/reset lokal, 16 pgTAP, lint DB dan generate/diff types nyata lulus. Audit seluruh dependency termasuk Playwright juga bersih secara lokal.
- Chromium + Supabase lokal nyata: form login (termasuk salah password), akun terkonfirmasi bertahan setelah reload, menunggu JWT expired kemudian membuktikan expiry baru/rotasi refresh dan cookie browser tersimpan, HttpOnly tak terbaca document.cookie, tanpa auth localStorage, tidak ada cache akun/API di Cache Storage. En/light desktop 1280 dan id/dark mobile 360 tanpa overflow atau runtime error.
- Logout melalui UI membersihkan cookie, mencabut refresh session perangkat ini, membuang state router dengan navigasi penuh, mempertahankan tema, dan menutup akses akun; sesi perangkat lain tetap aktif. Token access yang sudah disalin mengikuti masa berlaku JWT Supabase, bukan dicabut instan saat logout.
- Kegagalan: cookie invalid dan akun anonim ditolak server; login unknown/unverified/salah password/blocked/missing profile memakai kode generik yang sama. Existing session blocked/missing ditolak dan dikeluarkan; query Data API dengan akun blocked tidak mendapatkan profil. GET mutation, Origin asing/alias dan mass assignment/redirect override ditolak.
- Security review PASS untuk scope: Origin + Zod strict, getUser + RLS fail-closed, secure cookie policy, nonce CSP/no-store pada auth/akun/API, token tidak masuk payload/bundle/log, scanner confirmation GET tetap aman, rate limit Supabase Auth dipertahankan. Staged secret scan dan diff whitespace lulus. Tidak ada privileged client aplikasi; admin test hanya menerima stack loopback terisolasi dan membersihkan fixture.
- Security N/A: workspace/ownership finansial, Storage, admin/MFA, push dan pembayaran belum hadir. Tidak ada cache runtime privat/push yang perlu dihapus; cache publik dan preferensi tetap dipertahankan. Tidak menambah resource/vendor berbayar.
- Hosted read-only: API sehat; MCP profiles 1, blocked 0, confirmed users 1, tabel publik tanpa RLS 0. Tidak ada migration fase ini, perubahan credential, user fixture atau reset hosted. JWT 120 detik hanya config lokal untuk tes expiry.
- Batas bukti: browser komputer/CUA tidak tersedia, sehingga tidak mengklaim login UI hosted dengan password pengguna atau perangkat Android/iOS fisik. SMTP Gmail spam serta satu warning advisor leaked-password protection vendor tetap gap rilis yang sudah disetujui untuk dicatat, tanpa upgrade paket. Belum siap publikasi produksi.
- Progress/README/MEMORY dan checklist fase diperbarui. Berikutnya 07 masih todo dan tidak dikerjakan otomatis; semua pekerjaan tetap langsung main.

## Format entri berikutnya

~~~text
### YYYY-MM-DD — Fase XX
- Selesai: hasil yang bisa dicoba + file/kontrak utama.
- Bukti: perintah, jumlah tes relevan, hasil, dan lingkungan.
- Belum/blocked: alasan spesifik dan pekerjaan yang menunggu.
- Kebersihan: dependency/file/abstraksi yang benar-benar dipakai; sisa yang diketahui.
- Perubahan kontrak/keputusan: referensi spec/ADR bila ada.
- Langkah berikutnya: hanya rekomendasi; jangan otomatis melanjutkan fase lain.
~~~
