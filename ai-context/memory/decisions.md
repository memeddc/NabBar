# Architecture Decision Records (ADR)

Format setiap ADR: **Konteks** (masalahnya apa) → **Keputusan** → **Alasan** → **Konsekuensi**.
Keputusan baru ditambahkan di bawah dengan nomor berikutnya. Keputusan lama yang diganti diberi status `Digantikan oleh ADR-xxx`, jangan dihapus.

---

## ADR-001 — Next.js App Router + TypeScript strict
- **Keputusan:** Next.js App Router, RSC, server actions.
- **Alasan:** satu codebase untuk UI + backend ringan, deploy native di Vercel, server actions mengurangi API boilerplate.
- **Konsekuensi:** logika sensitif wajib di server (RSC/actions/route handlers), tidak di komponen client.

## ADR-002 — Supabase sebagai backend
- **Keputusan:** Supabase Postgres + Auth + Storage + RLS.
- **Alasan:** RLS memberi isolasi data di level database (bukan cuma di UI), Auth & Storage siap pakai, bisa self-host untuk klien white-label.
- **Konsekuensi:** keamanan bergantung pada kualitas RLS → tes RLS otomatis wajib di CI.

## ADR-003 — Uang disimpan sebagai minor unit + kode mata uang
- **Keputusan:** `amount_minor bigint` + `currency char(3)`.
- **Alasan:** float menyebabkan error pembulatan (0.1 + 0.2 ≠ 0.3); produk internasional butuh mata uang berbeda desimal (IDR 0, USD 2, JPY 0, BHD 3).
- **Konsekuensi:** semua konversi lewat `lib/money`. Satu workspace = satu `base_currency` (multi-currency per rekening masih backlog).

## ADR-004 — SaaS multi-tenant: 1 DB bersama, isolasi per workspace

Status: isolasi workspace tetap berlaku; resolver/dedicated white-label ditunda dan digantikan ADR-018.
- **Keputusan:** semua pasangan di satu project Supabase, dipisah `workspace_id` + RLS. Kode disiapkan untuk tenant dedicated (white-label) lewat `lib/tenant`.
- **Alasan:** biaya rendah, update sekali untuk semua, tetap terbuka jalan ke B2B.
- **Konsekuensi:** bug RLS = kebocoran lintas pasangan → tes RLS lintas workspace wajib. Tidak boleh ada akses `process.env.NEXT_PUBLIC_SUPABASE_*` di luar `lib/tenant`.

## ADR-005 — OCR memakai model vision LLM, bukan Tesseract

Status: DIBATALKAN sepenuhnya oleh ADR-020 atas instruksi pemilik. Teks di bawah hanya riwayat; jangan diimplementasikan.
- **Keputusan:** `/api/ocr` memanggil model vision (provider via env `OCR_PROVIDER`) dengan output JSON terstruktur.
- **Alasan:** screenshot m-banking punya font kecil dan format angka lokal; Tesseract sering salah baca titik/koma.
- **Konsekuensi:** ada biaya per gambar → rate limit + kuota per paket. Output tidak tepercaya → validasi + konfirmasi user.

## ADR-006 — i18n dengan next-intl, locale awal en + id
- **Alasan:** routing `/[locale]` native App Router, format ICU untuk plural.
- **Konsekuensi:** tidak ada string hardcode; CI mengecek kunci terjemahan yang hilang.

## ADR-007 — Penjadwalan dengan Supabase pg_cron + pg_net
- **Alasan:** Vercel Cron di Hobby hanya harian; reminder butuh tiap jam (menyesuaikan timezone user).
- **Konsekuensi:** endpoint `/api/cron/*` dilindungi `CRON_SECRET`.

## ADR-008 — PWA dengan Serwist
- **Alasan:** penerus next-pwa yang aktif dirawat, mendukung App Router.

## ADR-009 — Soft delete untuk data keuangan
- **Keputusan:** `transactions`, `balance_snapshots`, `shared_expenses` punya `deleted_at`, `deleted_by`. Penghapusan lewat RPC.
- **Alasan:** riwayat keuangan harus bisa diaudit; pasangan bisa melihat bahwa sesuatu dihapus dan oleh siapa.

## ADR-010 — Mutasi keanggotaan hanya lewat RPC
- **Alasan:** mencegah eskalasi role (partner mengubah dirinya jadi owner) dan memastikan minimal selalu ada 1 owner.

## ADR-011 — Platform admin tanpa akses default ke data keuangan
- **Keputusan:** admin hanya melihat agregat; akses data workspace butuh `support_grants` dari owner (maks 24 jam, read-only, tercatat).
- **Alasan:** kepercayaan user & kepatuhan privasi (UU PDP, GDPR).

## ADR-012 — Rate limit di Postgres
- **Keputusan:** fungsi `public.check_rate_limit(action, limit, window_seconds)` + tabel `private.rate_limits`.
- **Alasan:** tidak menambah layanan eksternal di awal. Bisa dipindah ke Redis (Upstash) bila trafik tinggi → ADR baru.

## ADR-013 — Gamifikasi memberi hadiah konsistensi, bukan besar nominal
- **Alasan:** pasangan dengan penghasilan berbeda tidak boleh merasa kalah; aplikasi tidak boleh mempermalukan user soal uang.
- **Konsekuensi:** XP & badge dari kebiasaan (rutin setor, tepat waktu, streak), tidak dari besar setoran. Tidak ada leaderboard antar-pasangan.

## ADR-014 — Token merek dari logo Vow
- **Konteks:** Logo Vow menetapkan indigo, coral, rose gold, dan off-white sebagai warna merek.
- **Keputusan:** Petakan palet logo ke token light/dark. Pakai varian yang lolos kontras untuk teks dan kontrol. Pertahankan warna semantik tersendiri untuk berhasil, peringatan, dan kesalahan.
- **Konsekuensi:** Perubahan palet diverifikasi lewat tes kontras. Tipografi Plus Jakarta Sans dan aturan layout tetap mengikuti design system.

## ADR-015 — App shell offline dengan Serwist dan Webpack
- **Konteks:** Build Serwist untuk Next.js perlu menyuntikkan inventaris aset ke service worker. Aplikasi juga perlu membuka halaman offline tanpa menyimpan respons privat.
- **Keputusan:** Gunakan Webpack untuk integrasi Serwist dan precache aset build serta dokumen publik `/offline`. Navigasi memakai jaringan dengan fallback ke halaman offline. Permintaan API dan data memakai jaringan.
- **Konsekuensi:** Service worker hanya aktif pada build produksi/preview. Pengecekan browser memverifikasi isi cache, aktivasi, dan perilaku saat koneksi diputus.

## ADR-016 — Sesi auth di server dan konfirmasi email lewat formulir
- **Konteks:** Sesi dan tautan auth perlu bekerja di en dan id tanpa memberi JavaScript browser akses ke token sesi.
- **Keputusan:** Supabase SSR menyimpan sesi dalam cookie HttpOnly, Secure, dan SameSite=Lax. Proxy menyegarkan sesi dan memberi nonce CSP per respons. Halaman konfirmasi dan reset menukar token email lewat POST dari origin aplikasi yang dikonfigurasi.
- **Konsekuensi:** Browser client hanya memakai konfigurasi publik tanpa sesi. Tautan email tidak dikonsumsi ketika halaman dibuka oleh pemindai tautan. Akses workspace dan admin tetap ditolak sampai skema dan kebijakan terkait tersedia.

## ADR-017 — Restart dan satu hasil per fase (2026-12-22)

- Konteks: pemilik menghapus kode aplikasi lama dan meminta prompt lebih kecil agar agent menyelesaikan fitur lebih baik dan kode tetap bersih.
- Keputusan: roadmap v2 fase 00–65 menggantikan urutan 00–14 v1. Seluruh status implementasi v2 todo; hasil v1 diarsipkan sebagai sejarah. Satu fase membangun satu hasil termasuk lapisan keamanan dan tesnya.
- Konsekuensi: spesifikasi akhir tetap kontrak, tetapi tabel/enum/RPC/job muncul bersama fitur pertama yang memakainya. Tidak ada migration fondasi yang membuat semua domain, reminder saat signup awal, atau subscription sebelum fitur paket. Aturan selesai mengikuti kemampuan repo yang sudah ada; tidak ada test/script kosong.
- Batas: restart kode/roadmap tidak berarti reset hosted DB, hapus credential atau menimpa migration terapan. Sesi perencanaan ini tidak menjalankan fase 00 atau migration cloud.

## ADR-018 — Satu deployment, dependency saat dipakai (2026-12-22)

- Menggantikan bagian kesiapan white-label langsung pada ADR-004 serta kewajiban memasang seluruh stack UI sejak fondasi.
- Keputusan: satu project Supabase dengan isolasi workspace dan satu branding Vow. Konfigurasi env terpusat di lib/supabase/config.ts, bukan resolver tenant. White-label tetap backlog.
- Konsekuensi: framework inti/keamanan tetap; RHF, Drawer, toast, motion, chart, admin client, test runner dan export library ditambahkan ketika ada consumer nyata. Form native sederhana boleh dipakai. Tidak ada folder placeholder, adapter generik, no-op hook atau menu segera hadir.

## ADR-019 — Kesiapan berbayar dan satu provider OCR (2026-12-22)

Status: bagian OCR dibatalkan ADR-020; bagian kesiapan paket produk tetap berlaku.

- Konteks: arah produk PWA berbayar tetap dipertahankan, tetapi integrasi biaya tidak perlu membebani fondasi.
- Keputusan: hak Free/Pro dan kuota hadir sebelum OCR/export. Checkout otomatis menunggu harga, pasar dan satu provider yang disetujui; admin dapat mengubah paket manual lewat jalur terotorisasi pada fasenya.
- OCR memakai satu provider vision yang dipilih saat implementasi. Interface/registry multi-provider dibuat hanya setelah ada kebutuhan kedua yang disetujui. Menggantikan kebutuhan provider selection berlapis sejak awal pada ADR-005.
- Konsekuensi: tidak mengarang harga, provider, credential, status pembayaran atau keberhasilan integrasi. Public/publishable key tidak dianggap credential SQL migration.

## ADR-020 — Gambar sebagai bukti, tanpa OCR dan tanpa biaya tambahan (2026-12-22)

- Instruksi pemilik: tidak menginginkan OCR/cost; cukup upload gambar bukti. Menggantikan ADR-005 dan bagian OCR ADR-019, serta pemetaan 66 fase pada ADR-017.
- Keputusan: nominal/tanggal/rekening/deskripsi manual. Gambar transfer/saldo/struk hanya lampiran privat; tidak ada OCR lokal/cloud, AI, API key/SDK/endpoint ekstraksi, confidence, hasil/metric/kuota pemrosesan atau toggle aktivasi.
- Roadmap v2.1 memiliki 65 fase 00–64. Bekas fase OCR transfer dihapus; bekas OCR saldo dan struk menjadi bukti gambar manual. Nomor 30 ke atas bergeser satu; gunakan overview/progress terbaru. Semua implementasi tetap todo mulai 00.
- Anggaran layanan tambahan 0: tidak membeli paket/resource atau mengaktifkan upgrade/per-call API. Quota storage/traffic harus dicek nyata dan dibatasi, bukan diasumsikan gratis tanpa batas. Jika kebutuhan/kontrol wajib tidak terpenuhi, catat blocked tanpa melemahkan keamanan.
- Scope bisnis Free/Pro tetap rencana monetisasi produk, terpisah dari belanja vendor. Tidak ada perubahan credential, pembelian layanan atau migration hosted pada sesi dokumen ini.

## ADR-021 — Penggunaan pribadi dan testing sebelum komersial (2026-12-22)

- Instruksi pemilik: pakai sendiri dan testing semua dahulu; kualitas siap dijual/deploy menyusul.
- Roadmap v2.2 mempertahankan nomor 00–64. Jalur personal 57 fase aktif; paket 27, admin 52–55, legal publik 59, audit produksi 63 dan deployment 64 ditunda. Ini menggantikan kewajiban billing terlebih dahulu pada ADR-019 untuk fitur pribadi.
- Fitur personal termasuk gambar bukti, KPR, rencana nikah, split bill, notifikasi/gamifikasi, laporan dan lifecycle data tidak memerlukan subscription, paywall, mode bypass, atau fake Pro. Guard workspace/role dan batas sumber daya tetap nyata.
- Lingkungan utama lokal; backend testing yang sudah diotorisasi boleh dipakai. Tidak ada provisioning berbayar atau deployment publik otomatis. Keterbatasan fasilitas vendor/perangkat dicatat jujur, sedangkan gate produksi diselesaikan ketika tahap itu diminta.
- Keamanan per fitur, tanpa OCR, data manual, clean code bertahap, credential privat dan anggaran tambahan 0 tetap berlaku. Implementasi berikutnya masih fase 00; sesi ini hanya mengubah konteks.

## ADR-022 — Fondasi v2 minimal dan instruksi agent tetap (2026-12-22)

- Keputusan: fase 00 hanya memasang Next/React/React DOM serta type/compiler/lint/format yang dipakai. Aplikasi root App Router tanpa src, tanpa CSS framework/data/backend/placeholder fitur. Node/pnpm dipin, dependency exact dan lockfile direproduksi.
- Turbopack bawaan Next digunakan sekarang, dengan root eksplisit pada cwd proyek; kebutuhan integrasi Serwist/webpack baru dievaluasi pada fase 03. Keputusan PWA v1 ADR-015 tidak memaksa memasang konfigurasi PWA sebelum fasenya.
- allowJs:false menstabilkan typegen dan format; agentRules:false serta agentUpgrade:false mencegah CLI menulis ulang instruksi milik proyek. Audit dependency tetap berjalan di CI, terpisah dari reminder upgrade agent.
- Server development/start default loopback; CI melakukan pemeriksaan saja. Tidak ada layanan berbayar, env credential, Supabase, migration atau deployment pada fase ini.

## ADR-023 — Tema dengan kontrol native dan font lokal (2026-12-22)

- Keputusan: fase 01 menggunakan Tailwind 4 dan next-themes untuk token Vow/light/dark/system. Halaman awal Server Component; ThemeProvider/ThemePicker menjadi batas client yang diperlukan. Preferensi tema non-sensitif disimpan per perangkat dengan key khusus aplikasi.
- Pilihan tema adalah radio native dalam fieldset, sehingga label, checked state dan keyboard tetap semantik. Tidak memasang Button/Card, paket ikon, motion atau katalog shadcn sebelum dibutuhkan.
- Plus Jakarta Sans variable dipakai lewat next/font/local, dengan aset dan lisensi OFL dari riwayat repo. Ini memenuhi tipografi tanpa request font eksternal saat build/runtime dan tanpa biaya layanan tambahan. Aset yang digunakan ulang tidak mengembalikan arsitektur aplikasi v1.
- Konsekuensi: token masa depan ditambahkan saat ada pemakai; teks halaman/picker dipindahkan ke next-intl pada fase 02. Sistem mengikuti preferensi perangkat, tetapi pilihan tema tidak disinkronkan antarakun/perangkat.

## ADR-024 — Routing dua bahasa, preferensi dan checker ICU (2026-12-22)

- Keputusan: next-intl mengelola prefix /en dan /id, deteksi browser serta cookie NABUNG_LOCALE (sameSite:lax, maxAge satu tahun). Urutan resolusi: URL → cookie → Accept-Language → English. Belum menyimpan profil karena fitur akun/profil belum dibuat. Tema memakai key fase 01 yang sama sehingga perpindahan bahasa tidak menghapus preferensi.
- Root layout berpindah ke [locale], divalidasi allowlist, dengan html lang dinamis. next/root-params yang tersedia pada Next 16.5.3 dipakai untuk request config; generateStaticParams menghasilkan dua homepage statis. Import messages eksplisit hanya en/id. Provider client hanya membawa namespace appearance yang dikonsumsi.
- Semua teks saat ini termasuk metadata dan 404 diterjemahkan. Catch-all localized memanggil notFound; globalNotFound menangani request di luar locale/matcher dengan fallback English. Ini melengkapi 404 bawaan yang sebelumnya belum diterjemahkan, bukan membuat fitur domain baru.
- pnpm i18n:check memvalidasi kesamaan key nested, bentuk leaf string, syntax ICU serta identitas/tipe parameter dan tag secara AST. Kategori plural tidak dipaksa sama lintas bahasa. Parser FormatJS dipakai sebagai dev dependency; fixture diuji Node bawaan termasuk exit code CLI dan kegagalan key hilang. CI menjalankannya sebelum pemeriksaan aplikasi.
- Konsekuensi: English menjadi sumber kunci/fallback locale, sedangkan terjemahan tidak lengkap menggagalkan CI. Helper uang/tanggal/regional menunggu consumer fitur, tanpa menambah konfigurasi negara atau data contoh sekarang. Native fallback install scripts transitive next-intl dinonaktifkan eksplisit; build Windows lokal terbukti memakai paket prebuilt.

## ADR-025 — PWA dengan precache publik dan fallback dua bahasa (2026-12-22)

- Melanjutkan evaluasi ADR-022: fase 03 memakai @serwist/next/serwist 9.6.0 dengan build dan development Webpack. CLI menjadi peer build versi ini. Integrasi dimatikan untuk development dan typegen/Turbopack; build resmi tetap Webpack. ESM package eksplisit mendukung tes helper TS dengan Node bawaan.
- Manifest memakai display standalone, start_url/scope/id root, ikon any 192/512, maskable 512 dan Apple 180; simbol dua lingkaran dibuat dari aset SVG proyek. Metadata Apple serta theme-color tersedia. Instalasi fisik Android/iOS dicatat belum diuji, bukan dianggap lulus.
- Hanya /en/offline, /id/offline, empat ikon dan aset JS/CSS/font build masuk precache. Allowlist dipakai pada transform manifest dan worker; tidak menggunakan defaultCache. Navigasi dokumen memakai NetworkOnly dengan fallback locale; API/auth/RSC/data/cross-origin tidak memiliki runtime cache. Ini memperjelas app shell pada ADR-015 sebagai aset publik dan halaman offline saja, bukan menyimpan HTML halaman pengguna.
- Form GET retry kembali ke homepage locale tanpa ketergantungan navigasi RSC. cacheOnNavigation dan reloadOnOnline dimatikan. Push, sinkronisasi serta prompt update tetap di luar fase ini. Header worker no-store; generated worker tidak disimpan di Git.
- Pin semver 7.8.5 milik @serwist/next ditimpa secara sempit ke 7.8.6 karena GHSA-rfgr-cjwv-66j6. Kedua audit serta build teruji bersih. Override dievaluasi lagi setelah upstream memperbaiki pin.
- Instruksi pemilik kini mengotorisasi commit/push per fase setelah verifikasi; root/ai-context AGENTS dan MEMORY merekam kebiasaan ini. Branch fitur tetap dipakai tanpa force-push, merge main atau deploy otomatis.

## ADR-026 — Tooling Supabase lokal terpisah dari probe hosted (2026-12-22)

- CLI 3.7.0 dipin sebagai dev dependency. Config JSON lokal minimal memakai project_id nabung-bareng-local, PostgreSQL 17, hanya public pada API, auto-expose false dan seed disabled. Layanan tanpa consumer dimatikan, tanpa konfigurasi AI/berbayar. Tidak membuat schema/migration/tipe aplikasi sebelum fase fitur terkait.
- Config server-only menerima NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY dan NEXT_PUBLIC_APP_URL; origin tervalidasi, HTTP hanya loopback dan key harus publishable. CLI checker memakai GET tanpa cookie/cache/redirect, timeout serta error yang tidak memuat credential/isi respons. Supabase JS/SSR/admin client belum diperlukan oleh pemeriksaan ini.
- Probe hosted memakai Auth health dan query nol baris pada nama tabel khusus. 404/PGRST205 yang spesifik diterima sebagai schema probe tidak ada; respons 401/403/404 generik tetap gagal. Ini menggantikan asumsi bahwa OpenAPI root dapat dibaca publishable key: layanan saat ini mensyaratkan secret key pada root tersebut. Tidak menaikkan privilege untuk pemeriksaan koneksi.
- db:*:local diikat ke cwd/workdir dan identitas lokal, menolak argumen tambahan, membersihkan target/credential environment serta memakai socket Docker lokal. Tidak ada mode cloud pada wrapper. Test/types menolak schema/tes kosong dan tidak menghasilkan placeholder. Script CLI tidak mencetak output mentah yang dapat memuat key.
- Eksekusi database lokal belum teruji karena Docker tidak tersedia dan native runtime tidak mendukung Windows. Itu tidak menghalangi validasi CLI/config serta probe API hosted, tetapi reset/RLS/lint/types menjadi bukti wajib saat schema pertama hadir. Cloud apply tidak dijalankan tanpa verifikasi akses SQL, project dan history; data hosted lama tidak direset.

## ADR-027 — Pengerjaan langsung di main atas instruksi pemilik (2026-12-22)

- Instruksi pemilik terbaru menggantikan workflow branch fase pada ADR-025/AGENTS: pekerjaan berikutnya langsung di main, dengan verifikasi, progress dan commit Conventional Commits yang rapi lalu push. Tidak membuat branch fase baru.
- Branch selesai dihapus setelah semua commit-nya sudah tergabung ke main dan origin/main terverifikasi. Fast-forward dipakai untuk membawa hasil fase 00–04 tanpa menulis ulang history; penghapusan lokal memakai -d, bukan -D.
- Security review, perlindungan credential/data, tanpa force-push dan tanpa deployment otomatis tetap berlaku. Gate workflow produksi ditinjau pada fase rilis; instruksi ini tidak memberi izin menonaktifkan kontrol auth/RLS atau reset hosted.

## ADR-028 — Registrasi dan konfirmasi email server-first (2026-12-23)

- Fase 05 memakai Supabase SSR hanya pada handler mutasi, cookie HttpOnly/SameSite=Lax dan Secure pada HTTPS. Browser tidak membuat client auth persisten. Signup dibatasi password 10–128, metadata locale en/id dan callback origin/path tetap.
- Template email mengirim token pada fragmen URL; halaman GET tidak memverifikasi. Pengguna menekan tombol, lalu handler POST menukar token dengan tipe email yang tetap. Tidak menerima redirect/type dari client. Token memakai format provider resmi dan tidak dicetak di log/payload JSON.
- Profiles minimal bersifat read-only bagi user: hanya profil sendiri bila email terverifikasi dan tidak blocked. Trigger signup/backfill idempoten serta fungsi private dengan search_path kosong; fitur profil lain belum ditambahkan.
- CSP nonce Auth memerlukan render per request. Root layout membaca nonce untuk script tema, sehingga route locale kini SSR; precache tetap hanya halaman offline publik dan aset build. Seluruh route Auth dikecualikan dari fallback offline.
- Tes layanan nyata memakai Supabase/Mailpit lokal di runner standar repo publik, tanpa credential hosted, deployment atau resource berbayar. Tipe DB hasil generate digunakan dan dibandingkan pada CI. Penerapan hosted tetap terpisah dari keberhasilan tes lokal dan menunggu tool MCP migration aktif.
