---
name: secure-server-code
description: Auth dan otorisasi server, validasi, Supabase, error aman, serta handler yang minimal sesuai fitur.
---

# Server aman dan sederhana

## Struktur secukupnya

- Konfigurasi publik Supabase terpusat di lib/supabase/config.ts; NEXT_PUBLIC_SUPABASE_URL dan NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY. Tidak membuat tenant resolver.
- Client server memakai @supabase/ssr dengan sesi cookie HttpOnly/Secure/SameSite. Browser tidak menyimpan sesi persisten.
- Client browser stateless hanya dibuat saat upload/fitur aktual memerlukannya; gunakan token upload dari server terotorisasi untuk upload langsung.
- Client privileged hanya di lib/supabase/admin.ts dengan server-only, dibuat ketika job/admin/export benar-benar perlu. Alasan setiap pemakaian wajib jelas; CRUD biasa memakai RLS user.
- requireUser dibuat saat login, requireMember saat workspace, requireAdmin ketika MFA+admin tersedia. Jangan membuat stub return-forbidden atau jalur bypass sementara.

## Setiap mutasi

1. Validasi Zod strict dan ambil field eksplisit; semua ID client dianggap tidak tepercaya.
2. Auth memakai getUser, cek email terverifikasi, profil ada, dan tidak blocked. Kegagalan query profil tidak boleh mengizinkan akses.
3. requireMember memvalidasi workspace aktif serta role untuk aksi; requireAdmin memeriksa role platform dan aal2. Cookie workspace bukan bukti izin.
4. Cek rate limit/kuota bila operasi perlu, lalu lakukan kerja atomik melalui RLS/RPC yang tepat.
5. File path dan entity ownership dicek server dan DB; tidak boleh hanya startsWith tanpa memverifikasi bentuk path/workspace/pemilik.
6. Kembalikan Result data atau error code/messageKey. Jangan kirim error Postgres/stack/token ke client; revalidate hanya data yang sesuai konteks user/workspace.

## Endpoint dan sesi

- POST/PUT/DELETE browser memeriksa Origin; token verifikasi/reset ditukar melalui POST, bukan efek GET pemindai tautan.
- Cron: autentikasi secret dengan perbandingan aman dan panjang input tervalidasi. Payment webhook kelak memakai verifikasi signature resmi provider, bukan dianggap Origin browser.
- Header CSP nonce dan header security mengikuti spec. Log hanya konteks non-sensitif yang perlu; tidak ada PII, nominal, token atau isi gambar.
- Pilih kolom query eksplisit. Jangan select semua field sensitif ke browser, cache data private secara publik, atau memasukkan secret ke NEXT_PUBLIC/bundle.
- Upload/export/signed URL selalu memeriksa akses saat dibuat; setelah membership/grant dicabut request berikutnya ditolak.

Uji lewat action/RPC langsung, bukan hanya tombol tersembunyi. Jangan membuat global wrapper/middleware registry sebelum beberapa consumer nyata memerlukannya.
