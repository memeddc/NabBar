---
name: supabase-db
description: Migration kecil sesuai fitur, RLS lengkap sejak awal, RPC atomik, Storage privat, dan tes isolasi.
---

# Database per fitur

## Sebelum migration

- Baca bagian tabel/RPC di specs/database.md dan alokasi fase §0. Dokumen itu target akhir, bukan perintah membuat semua tabel.
- Periksa migration/history target yang sebenarnya. Jangan menerapkan draft v1 atau mengedit migration yang sudah diterapkan.
- Public key untuk aplikasi bukan hak migration. Periksa akses DB/CLI tanpa mencetak credential. Reset hanya database lokal terisolasi; tidak pernah reset hosted karena reset roadmap.

## Saat membuat

- Migration baru bertimestamp untuk perubahan fase berjalan; schema, constraint, index, trigger, RLS dan grant disimpan bersama. Tidak membuat enum/bucket/job/tabel masa depan.
- Semua tabel public langsung enable RLS; policy per operasi untuk authenticated. Default deny, tanpa akses anon atau policy true untuk data aplikasi.
- Kolom pemilik dari auth.uid; owner/workspace/created_by immutable. Foreign key/constraint memastikan rekening, grup, snapshot dan anggota dalam workspace yang sama.
- User blocked dan belum memenuhi autentikasi ditolak server dan DB. Owner/partner tidak bisa mengubah data finansial user lain; viewer hanya membaca.
- Membership mutasi lewat RPC. Kunci resource/constraint menjaga owner terakhir, kuota, token sekali pakai dan idempotensi pada concurrency; pemeriksaan sebelum insert saja tidak cukup.
- Fungsi definer memakai search_path kosong, qualified names, auth/role checks dan execute sempit. Trigger internal tidak di-grant sebagai RPC. Revoke hanya fungsi aplikasi terkait, jangan merusak fungsi managed/extension.
- View memakai security_invoker. Audit tidak memuat code_hash, token/credential; audit dan counter tidak dapat dimutasi user.
- Soft delete lewat RPC dan seluruh agregat mengecualikan data terhapus. Transfer dua sisi, counter pemakaian dan perubahan snapshot harus atomik.
- Rate limit harus efektif terhadap percobaan gagal; jangan mengandalkan counter yang ikut rollback. Gunakan library kriptografi/ekstensi standar untuk random/hash undangan.
- Bucket privat, batas MIME/ukuran dan path user/workspace; grant signed upload setelah otorisasi server. URL baca maksimal 60 detik. Cleanup melalui Storage API, bukan hanya delete metadata SQL.

## Bukti sebelum selesai

1. Terapkan seluruh migration dari nol di lokal, fixture hanya untuk schema yang sudah ada. Demo/seed tidak dikirim ke hosted.
2. Tes owner A, partner A, viewer A, user B: isolasi baca/tulis, pemalsuan kolom pemilik, mutasi milik pasangan, akses viewer dan RPC langsung.
3. Tambah tes concurrent untuk invariant yang berubah; tes Storage pakai akses API terotorisasi selain pemeriksaan SQL bila fitur upload berubah.
4. Jalankan lint DB, periksa tabel public tanpa RLS = 0, generate types dan gunakan pada client/query terkait.
5. Perbarui spec bila kontrak berubah; tulis hasil/jumlah tes serta batas lingkungan di progress.

Push hosted hanya dalam otorisasi pengguna yang berlaku: verifikasi target dan migration pending, tinjau dry-run bila tersedia, lalu apply. Jangan menyatakan reset/lint/types/tes Supabase lulus jika hanya memakai mock Postgres tanpa schema layanan nyata.
