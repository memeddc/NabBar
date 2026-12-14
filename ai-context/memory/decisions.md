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
- **Keputusan:** semua pasangan di satu project Supabase, dipisah `workspace_id` + RLS. Kode disiapkan untuk tenant dedicated (white-label) lewat `lib/tenant`.
- **Alasan:** biaya rendah, update sekali untuk semua, tetap terbuka jalan ke B2B.
- **Konsekuensi:** bug RLS = kebocoran lintas pasangan → tes RLS lintas workspace wajib. Tidak boleh ada akses `process.env.NEXT_PUBLIC_SUPABASE_*` di luar `lib/tenant`.

## ADR-005 — OCR memakai model vision LLM, bukan Tesseract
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
