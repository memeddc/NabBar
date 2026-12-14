# Fase 01 — Auth, Keamanan Dasar, i18n, Money

## Tujuan
User bisa daftar, verifikasi email, login, logout, reset password dalam en & id; header keamanan aktif; helper uang teruji. Ini "pintu dan kunci rumah".

## Baca dulu
PRD §7.1 AUTH, §7.16 I18N · `specs/security.md` §2 Auth, Server, HTTP headers · skill `secure-server-code`, `money-and-i18n`.

## Tugas
1. **next-intl**: routing `/[locale]` (en default, id), deteksi Accept-Language, `messages/en.json` & `id.json`, language switcher komponen.
2. **Supabase client** `lib/supabase/{server,browser,admin}.ts` lewat `resolveTenant()`; `admin.ts` dengan `import 'server-only'`.
3. **Middleware**: refresh sesi (`@supabase/ssr`), proteksi `(app)` & `admin`, locale, CSP nonce + header keamanan lain dari `specs/security.md`.
4. **Guard** `lib/auth/guard.ts`: `requireUser`, `requireMember` (sementara kerangka; tabel dibuat fase 02), `requireAdmin` (kerangka), `AppError`, helper `action()` dan tipe `Result`.
5. **Halaman auth** `(auth)`: register, login, verify-email (cek email), callback, forgot-password, reset-password. Validasi Zod (password ≥ 10). Pesan error generik. Layout auth dengan maskot kecil (SVG placeholder sederhana; maskot final di fase 11).
6. **Template email Supabase** en & id (`supabase/templates/`), konfigurasi `supabase/config.toml`: konfirmasi email aktif, redirect URL whitelist, minimum password 10.
7. **`lib/money`** lengkap + test (skill `money-and-i18n`). Komponen `AmountText` & `AmountInput`.
8. **`config/regional/{default,id,us}.ts`** sesuai tipe `RegionalConfig`.
9. Error map Zod → kunci `validation.*`.
10. Halaman `/.well-known/security.txt`.

## Di luar scope
Tabel aplikasi, onboarding workspace (fase 02–03). MFA admin (fase 13). Login Google (opsional, boleh di fase 14).

## Acceptance criteria
- [ ] Alur daftar → email verifikasi (Inbucket lokal) → login → logout berjalan di en & id.
- [ ] User belum verifikasi tidak bisa membuka route `(app)`.
- [ ] Reset password berjalan; pesan untuk email tak terdaftar sama dengan terdaftar.
- [ ] Response header berisi CSP dengan nonce, HSTS, X-Content-Type-Options, Referrer-Policy, Permissions-Policy (cek dengan `curl -I`).
- [ ] Test `lib/money` mencakup semua kasus di skill dan lulus.
- [ ] `AmountText` menampilkan `Rp 1.500.000` (id-ID, IDR) dan `$1,500.00` (en-US, USD).
- [ ] `i18n:check` lulus.
