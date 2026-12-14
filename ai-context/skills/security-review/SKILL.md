---
name: security-review
description: Checklist keamanan yang wajib dijalankan di akhir setiap fase atau sebelum PR Nabung Bareng di-merge. Pakai saat diminta review, sebelum menyatakan fase selesai, atau setelah menyentuh auth, RLS, storage, API, atau secret.
---

# Security Review

Jalankan pada **diff** PR ini. Tulis hasilnya di deskripsi PR sebagai tabel: item · status (✅/❌/N/A) · catatan. Satu ❌ di bagian A–D = PR belum boleh merge.

## A. Database
- [ ] Setiap tabel baru di `public` punya `enable row level security` dan policy per operasi.
- [ ] Tidak ada policy `to anon` untuk data aplikasi; tidak ada `using (true)` di tabel data.
- [ ] Tabel tanpa policy delete memang disengaja (soft delete via RPC).
- [ ] Fungsi `security definer`: `set search_path = ''`, cek `auth.uid()`, cek role, revoke dari `public, anon`.
- [ ] View baru: `security_invoker = true`.
- [ ] Trigger pemilik & kolom immutable terpasang di tabel baru yang punya `user_id/created_by`.
- [ ] Tes RLS lintas workspace & lintas anggota ditambahkan dan lulus.
- [ ] `supabase db lint` bersih.

## B. Server
- [ ] Setiap server action/route handler baru: Zod `.strict()` → guard → (rate limit) → kerja.
- [ ] `getUser()` dipakai, bukan `getSession()`, untuk keputusan otorisasi.
- [ ] Tidak ada `workspaceId`/`userId` dari client yang dipakai tanpa `requireMember`.
- [ ] Path file dari client dicek milik workspace/user yang benar.
- [ ] Service role hanya di `lib/supabase/admin.ts` dan pemakaiannya beralasan.
- [ ] Error ke client hanya `code` + `messageKey`, tanpa pesan Postgres/stack.
- [ ] Route POST mengecek `Origin`; cron/webhook mengecek secret dengan `timingSafeEqual`.
- [ ] Log tidak berisi PII, nominal, token, atau isi OCR.

## C. Client
- [ ] Tidak ada `dangerouslySetInnerHTML` baru.
- [ ] Tidak ada secret di `NEXT_PUBLIC_*` atau di bundle client (`grep -r "service_role\|sk_\|SECRET" .next/static` setelah build → kosong).
- [ ] Service worker tidak meng-cache respons data.
- [ ] Nominal menghormati mode sembunyi; push tanpa nominal default.

## D. Secret & dependensi
- [ ] Tidak ada file `.env*` (selain `.env.example`) di diff; gitleaks bersih.
- [ ] Dependensi baru disebut alasannya; `pnpm audit --prod` tanpa high/critical.

## E. Privasi & UX keamanan
- [ ] Data baru yang dikumpulkan memang diperlukan (data minimal).
- [ ] Aksi destruktif punya konfirmasi; hapus workspace perlu ketik nama.
- [ ] Pesan error auth tidak membocorkan keberadaan akun.

## F. Uji manual cepat (5 menit)
1. Login sebagai user B, buka URL detail transaksi milik workspace A → 404/forbidden, tidak ada data.
2. Dari DevTools, panggil server action dengan `workspaceId` A saat login sebagai B → `forbidden`.
3. Login sebagai partner, coba edit transaksi owner lewat request manual → ditolak.
4. Upload file `.html` diganti nama `.jpg` → ditolak bucket.
5. Panggil `/api/cron/reminders` tanpa header → 401.

Temuan yang tidak bisa diperbaiki di PR ini → buat issue dengan label `security` dan catat di `memory/progress.md`.
