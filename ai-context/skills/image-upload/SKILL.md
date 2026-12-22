---
name: image-upload
description: Upload gambar privat sebagai bukti, input manual, kompresi browser dan batas storage tanpa API AI.
---

# Lampiran gambar

Avatar fase 09, bukti transaksi 28, screenshot saldo 29, foto struk 40. Gambar hanya lampiran; user mengetik nominal/tanggal/rekening/deskripsi. Tidak ada OCR, ekstraksi otomatis, provider/key AI atau auto-fill.

1. Kamera/galeri → cek decode/MIME/ukuran → re-encode canvas untuk membuang EXIF/lokasi, sisi terpanjang 1600 px. Tolak file sumber >15 MB; batas hasil avatar 1 MB dan proofs 5 MB.
2. Server memvalidasi user, workspace dan pemilik; tentukan path user/uuid atau workspace/user/uuid, bukan mempercayai nama/path dari client.
3. Sebelum token upload: periksa laju, jumlah, total storage dan reservasi upload concurrent menurut operating-budget.md. Jika batas tercapai, tolak jelas tanpa auto-upgrade. Batas vendor bukan alasan menonaktifkan keamanan.
4. Upload langsung terotorisasi; tidak ada service key/sesi persisten di browser. Token/URL tidak dicetak. Simpan referensi hanya setelah file yang benar tersedia dan form manual berhasil divalidasi.
5. Bucket privat, preview aman, signed URL baca dari server maksimal 60 detik setelah cek hak terbaru. User lain hanya membaca sesuai membership, bukan mengubah file pasangan.
6. Penggantian/batal upload membersihkan file yang tidak lagi dipakai; job >24 jam melalui Storage API menjaga file yang masih dirujuk. Jangan delete metadata SQL saja.

Tes yang relevan: path/owner/RLS, MIME/ukuran, EXIF, signed URL, anggaran/concurrency, upload gagal dan cleanup. Jangan kirim gambar pengguna ke AI/pihak ketiga untuk memvalidasi isi. Keabsahan angka berasal dari konfirmasi input pengguna, bukan analisis gambar.
