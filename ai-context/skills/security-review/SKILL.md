---
name: security-review
description: Review kontrol yang relevan dengan diff fase; audit seluruh fitur sebelum rilis tanpa memaksa fitur masa depan dibuat.
---

# Review keamanan per fase

Review diff fase, bukan daftar fitur yang belum dibuat. Catat item, pass/fail/N/A, dan bukti di progress atau PR bila PR tersedia. N/A harus punya alasan. Temuan yang berdampak pada scope saat ini wajib diperbaiki sebelum fase dinyatakan selesai; jangan menandai tes yang belum dijalankan sebagai pass.

## Database dan Storage

- Tabel public langsung RLS, grant sempit, tanpa anon atau using(true) untuk data aplikasi.
- User asing tidak membaca/menulis workspace; owner/partner tidak mengubah finansial user lain; viewer read-only.
- Definer search_path kosong, qualified names, auth/role check dan execute minimal. View security_invoker. Trigger internal bukan RPC umum.
- Owner/workspace immutable, currency/FK konsisten, membership RPC saja; concurrency menjaga owner terakhir, kuota dan sekali pakai.
- Soft delete tidak ikut agregat. Audit tak bisa dipalsukan dan tidak memuat isi gambar/token/secret. Counter dan reward tidak ditulis user.
- Bucket privat dengan MIME/size/path; signed read URL ≤60 detik. Upload terotorisasi dan cleanup melalui API yang tepat.
- Tes RLS/lint DB/types benar-benar dijalankan pada lingkungan yang disebut; tidak mengklaim Supabase Storage lulus dari mock schema semata.

## Server dan client

- Zod strict, guard getUser dan blocked checks, workspace/role dari server; kegagalan query tidak fail-open.
- Origin untuk browser mutations; cron/webhook memakai autentikasi yang sesuai; rate limit nyata pada kegagalan, kuota atomik sebelum operasi berbiaya.
- Service role hanya server privileged dengan alasan; bukan bypass untuk CRUD user. Error/log/payload tanpa detail sensitif.
- Tidak ada XSS baru, secret di bundle, query kolom berlebihan atau cache data pribadi. SW data/auth network-only.
- Nominal tersembunyi juga aman pada aria/chart/share; push tanpa nominal default. Support admin hanya dengan grant+MFA aktif dan read-only.

## Dependency dan lifecycle

- Env/credential tidak masuk diff; scan secret dan dependency yang relevan. Library/consumer yang tidak dipakai dibersihkan.
- Tidak ada stub/no-op, fallback izin, fitur palsu, atau tabel masa depan yang menghindari review.
- Aksi destruktif ada konfirmasi/reautentikasi yang sesuai; account erasure tidak merusak owner/FK/data pasangan.
- Remote target diverifikasi, seed hanya lokal, migration terapan tidak diedit dan hosted tidak di-reset.

Sebelum rilis fase 63, perluas review ke seluruh fitur aktif dan buktikan alur owner/partner/viewer/user asing/admin/grant lewat request langsung. Bagian admin/push/upload tidak berlaku sebelum fiturnya hadir; default tetap tanpa akses. Bukti perangkat/layanan yang belum tersedia dicatat sebagai gap rilis, bukan kelulusan palsu.
