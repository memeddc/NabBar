# Spesifikasi Keamanan

## 0. Cara memakai spesifikasi pada roadmap v2.2

Dokumen ini adalah kontrak produk akhir, bukan instruksi membangun semua bagian sekarang. Alokasi dan urutan aktif ada di [overview](../phases/00-overview.md). Buat hanya bagian yang langsung dipakai fitur berjalan; kontrol keamanan untuk bagian itu harus lengkap sejak awal. Jangan membuat stub, helper, tabel atau UI masa depan supaya dokumen tampak sudah terimplementasi.


> Aplikasi ini menyimpan data keuangan pasangan. Anggap setiap request bisa berasal dari penyerang yang sudah login.
> Setiap kontrol di bawah bertanda **[WAJIB]** harus ada sebelum produksi. Checklist review: skill `security-review`.

## 1. Threat model — apa yang kita lindungi dari siapa
| # | Ancaman | Contoh konkret | Kontrol utama |
|---|---|---|---|
| T1 | Akses lintas workspace (IDOR) | User B mengganti `workspace_id` di request untuk membaca transaksi pasangan A | RLS + `requireMember` + tes lintas workspace |
| T2 | Pasangan mengubah data pasangannya | Partner mengedit nominal setoran owner | Policy "hanya milik sendiri" + trigger kolom pemilik |
| T3 | Eskalasi role | Partner membuat dirinya owner lewat update `workspace_members` | Tidak ada policy update langsung; hanya RPC |
| T4 | Tebak kode undangan | Brute force kode 6 digit | Kode 128-bit, disimpan hash, sekali pakai, 7 hari, rate limit `accept_invite` |
| T5 | Pengambilalihan akun | Password bocor dari situs lain | Verifikasi email, password ≥ 10 + leaked-password protection, MFA opsional (wajib admin), rate limit login (Supabase Auth) |
| T6 | XSS | Catatan transaksi berisi `<script>` | React escaping, larang `dangerouslySetInnerHTML`, CSP nonce |
| T7 | CSRF | Situs lain memicu server action | Server actions memeriksa Origin (bawaan Next); route handler POST cek `Origin`/`Host`; cookie `SameSite=Lax` |
| T8 | Upload berbahaya | File .html disamarkan jadi .jpg, gambar 50 MB | Bucket `allowed_mime_types` + `file_size_limit`, re-encode di client, path terkunci per user |
| T9 | Storage/trafik disalahgunakan | Upload berulang sampai kuota habis | Auth, path owner, batas ukuran/laju/jumlah/byte storage, reservasi atomik dan cleanup |
| T10 | Bukti gambar menyesatkan | Gambar tidak sesuai angka yang diisi | Input manual, konfirmasi pengguna, log perubahan; gambar tidak diperlakukan sebagai kebenaran bank |
| T11 | Kebocoran secret | Service role key ter-commit atau terkirim ke client | `.gitignore`, gitleaks di CI, `server-only` import guard, env tanpa prefix `NEXT_PUBLIC_` |
| T12 | Admin terlalu berkuasa | Admin iseng melihat saldo user | ADR-011: agregat saja; support grant 24 jam, read-only, tercatat |
| T13 | Data terlihat orang lain | Notifikasi lock screen "Setor Rp 5 jt", HP dipinjam teman | Push tanpa nominal default, tombol sembunyikan nominal, auto-logout opsional |
| T14 | Endpoint cron/webhook dipanggil publik | Orang memanggil `/api/cron/reminders` untuk spam | `Authorization: Bearer CRON_SECRET` dibandingkan dengan `timingSafeEqual` |
| T15 | Supply chain | Paket npm berbahaya | Lockfile, `pnpm audit` di CI, Dependabot, minim dependensi |
| T16 | Mass assignment | Client mengirim `{ user_id: 'orang-lain' }` | Zod `.strict()`, pilih field eksplisit, trigger isi kolom pemilik |
| T17 | Kebocoran via view/fungsi | View mem-bypass RLS | `security_invoker = true`; fungsi definer cek `auth.uid()` |

## 2. Kontrol per lapisan

### Database [WAJIB]
- RLS `enable` di semua tabel public; default tanpa policy = tolak semua.
- Policy dipisah per operasi (select/insert/update/delete), `to authenticated`, tidak pernah `to anon` untuk data aplikasi.
- `security definer` → `set search_path = ''`, nama tabel lengkap, cek `auth.uid() is not null`, cek role di dalam.
- `revoke all on all functions in schema public from public, anon;` lalu grant spesifik.
- Schema `private` tidak terekspos di Data API.
- Trigger pemilik & kolom immutable (lihat `database.md` §5).
- `supabase db lint` dan Supabase Security Advisor bersih.
- Backup/restore aktif dan teruji di produksi. Jangan membeli fasilitas berbayar secara otomatis; jika kontrol wajib terhalang anggaran, rilis diblokir sampai ada solusi yang disetujui.

### Auth [WAJIB]
- `@supabase/ssr`, cookie httpOnly, Secure, SameSite=Lax.
- Server: `getUser()` di setiap request terlindungi (middleware + guard), bukan `getSession()`.
- Konfirmasi email aktif; redirect URL di-whitelist di Supabase.
- Minimal password 10 dan leaked-password protection sesuai kontrol wajib; bila ketersediaannya terhalang paket, laporkan sebagai gap rilis tanpa mengaktifkan pembayaran atau melemahkan kontrol diam-diam.
- MFA TOTP: opsional user, wajib `platform_admins` (cek `aal2` di `requireAdmin`).
- Pesan error login/reset generik.
- User diblokir → middleware sign out + halaman "akun dinonaktifkan".

### Server (Next.js) [WAJIB]
- Setiap server action/route handler: (1) validasi Zod `.strict()`, (2) `requireUser`/`requireMember`, (3) rate limit bila mahal, (4) kerja, (5) kembalikan `Result` tanpa detail internal.
- File server diberi `import 'server-only'`.
- Route handler POST: tolak jika `Origin` bukan domain tenant.
- Log error tanpa PII/nominal (gunakan id).
- Tidak ada `eval`, tidak ada `dangerouslySetInnerHTML` (kecuali konten statis yang diaudit).

### HTTP headers [WAJIB] (via `next.config` + middleware untuk nonce)
```
Content-Security-Policy: default-src 'self'; script-src 'self' 'nonce-{n}' 'strict-dynamic'; style-src 'self' 'unsafe-inline';
  img-src 'self' blob: data: https://{project}.supabase.co; connect-src 'self' https://{project}.supabase.co wss://{project}.supabase.co;
  font-src 'self'; frame-ancestors 'none'; base-uri 'self'; form-action 'self'; object-src 'none'; upgrade-insecure-requests
Strict-Transport-Security: max-age=63072000; includeSubDomains; preload
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: camera=(self), microphone=(), geolocation=(), payment=()
Cross-Origin-Opener-Policy: same-origin
```

### Storage [WAJIB]
- Semua bucket privat dengan `file_size_limit` & `allowed_mime_types`.
- Path `{workspace_id}/{user_id}/...` dicek policy.
- Signed URL ≤ 60 detik, dibuat di server setelah `requireMember`.
- Client re-encode gambar lewat canvas → EXIF (termasuk GPS) hilang.

### Upload tanpa pemrosesan otomatis [WAJIB]
- Gambar adalah lampiran privat; validasi file/kuota/path tetap wajib dan nominal/tanggal tetap manual.
- Tidak ada endpoint AI/OCR, API key AI, ekstraksi otomatis atau layanan berbayar yang diaktifkan agent.
- Batas kuota diperiksa sebelum token upload diterbitkan dan berlaku pada request bersamaan. Jangan meneruskan upload ke provider pihak ketiga.

### Client & PWA
- Service worker tidak menyimpan cache untuk respons API/data keuangan (network-only); hanya app shell & aset statis.
- Saat logout: hapus cache runtime, unsubscribe push perangkat ini (opsional ditanya).
- `localStorage` hanya untuk preferensi non-sensitif (tema, hide amounts).

### Operasional [WAJIB]
- Secret di Vercel env (Production/Preview terpisah); preview memakai project Supabase staging, bukan produksi.
- CI: typecheck, lint, unit, tes RLS, `pnpm audit --prod`, gitleaks, cek kunci i18n.
- Untuk penggunaan pribadi, instruksi pemilik terbaru menetapkan commit/push langsung ke main setelah verifikasi dan security-review. Jangan force-push. Gate branch protection/PR sebelum produksi tetap ditinjau pada fase 63 sesuai otorisasi pemilik.
- Dependabot aktif.
- Halaman `/.well-known/security.txt` dengan email kontak.

## 3. Rate limit default
| Aksi | Batas |
|---|---|
| accept_invite | 10 / jam per user |
| create_invite | 20 / hari per workspace |
| export | 10 / jam |
| push subscribe | 10 / hari |
| server action tulis umum | 60 / menit |

## 4. Privasi data
- Data minimal: tanpa nomor rekening lengkap, tanpa NIK, tanpa nomor kartu.
- Penghasilan hanya terlihat oleh anggota workspace yang sama.
- Hapus akun: hapus profil, keanggotaan, file milik user; transaksi di workspace bersama dianonimkan (`user_id` → null, nama "Mantan anggota") bila workspace masih dipakai pasangan, atau ikut terhapus bila workspace dihapus.
- Export data pribadi (JSON + file) tersedia di Pengaturan.
- Kebijakan privasi & syarat layanan en/id sebelum peluncuran.

## 5. Penerapan bertahap v2.2

RLS/ownership/auth/Origin aktif sejak fitur terkait dibuat; audit rilis 63 bukan alasan menundanya. Admin hanya hadir setelah MFA 52 dan grant support hanya diperluas di 55. API key publik yang dipakai v2.2 adalah NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY; konfigurasi terpusat di lib/supabase/config.ts. Service role hanya dibuat ketika consumer server pertama memerlukannya; bukan dependency login/CRUD biasa. Jangan melakukan blanket revoke pada fungsi ekstensi/managed schema: batasi grant/revoke ke fungsi aplikasi yang diperkenalkan.

Koneksi migration memakai akses SQL/CLI terotorisasi yang terpisah dari public key. Periksa target serta history migration sebelum push; reset hanya lokal terisolasi. Seed/fixture tidak diunggah ke hosted. Unit/CI Storage dan push memakai mock bila perlu, ditambah tes integrasi layanan nyata yang aman; data dan akun nyata tidak dipakai untuk pengujian destruktif. Sebelum publikasi, periksa kembali batas layanan/versi/provider menurut dokumentasi yang berlaku.

## 6. Biaya

[Anggaran operasi](operating-budget.md) melarang auto-upgrade, API AI dan penambahan layanan berbayar. Ini tidak memberi izin menonaktifkan RLS, membuka bucket, melewatkan backup atau menghapus audit. Storage/hosting gratis tidak berarti kapasitas tak terbatas; batas aktif harus diuji sebelum rilis.

## 7. Pengujian pribadi bukan rilis produksi

Kontrol auth, RLS, kepemilikan, validasi, Storage privat, audit dan secret tetap wajib sejak fiturnya ada. Header dan cookie mengikuti konteks koneksi aman; jangan menonaktifkannya sebagai shortcut. Persyaratan fasilitas vendor/audit yang hanya ada pada tahap produksi dicatat sebagai gap rilis dan tidak memaksa pembelian paket untuk testing lokal. Leaked-password protection vendor yang tidak tersedia pada lingkungan uji tidak boleh diklaim aktif; catat keterbatasan dan selesaikan gate itu sebelum publikasi. Fase 63/64 ditunda, bukan dihapus atau dianggap lulus. Data pribadi sungguhan tetap membutuhkan backup yang sesuai.
