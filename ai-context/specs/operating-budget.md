# Anggaran operasi

Instruksi pemilik: tanpa OCR dan tanpa biaya layanan tambahan yang diaktifkan agent. **Anggaran tambahan default: 0.**

- Input finansial selalu manual; gambar hanya bukti privat. Jangan menambah API/model AI, OCR lokal maupun cloud, key, SDK, endpoint ekstraksi, confidence atau toggle agar fitur itu dapat diaktifkan lagi.
- Jangan membeli paket vendor, memasukkan metode pembayaran, mengaktifkan auto-upgrade, membuat resource berbayar atau menambahkan layanan per-panggilan. Tidak boleh menganggap persetujuan deployment sebagai persetujuan biaya.
- Free/Pro di PRD adalah paket produk untuk pengguna. Itu tidak otomatis mewajibkan Vercel Pro, Supabase Pro atau SaaS berbayar lain. Pilihan hosting/SMTP/monitoring harus diperiksa terhadap anggaran dan izin penggunaan komersial saat implementasi.
- Storage, bandwidth, email dan compute menggunakan kuota. Jangan mengklaim proyek pasti gratis tanpa batas; periksa kondisi akun/plan/provider yang sebenarnya sebelum deploy. Jika tidak bisa dipenuhi, catat blocked dan laporkan, tanpa membuat tagihan.
- Kompresi/re-encode gambar dilakukan di browser. Pakai batas file, jumlah/laju upload dan total byte tersimpan yang dikonfigurasi sesuai alokasi aktual; periksa sebelum memberi token upload dan atasi race dengan reservasi/counter atomik. Bersihkan orphan/gambar pengganti yang tidak lagi dirujuk, pertahankan bukti aktif.
- Ketika kuota habis, tampilkan pesan dan pertahankan isian manual. Jangan diam-diam mengunggah ke vendor lain, menghapus bukti pengguna yang masih aktif, atau upgrade kapasitas.
- Larangan biaya tidak melemahkan RLS, Storage privat, auth, validasi, audit dan backup. Kontrol wajib yang belum terpenuhi menjadi gate rilis; jangan melewatinya agar deployment tampak berhasil.

OCR yang disebut dalam history-v1 atau ADR lama adalah riwayat yang dibatalkan ADR-020, bukan instruksi aktif. Integrasi pembayaran produk tetap keputusan masa depan tersendiri; biaya transaksi/operasionalnya harus dijelaskan sebelum diaktifkan.

Prioritas saat ini penggunaan pribadi/lokal. Jangan provisioning domain, hosting publik, SMTP/monitoring komersial, subscription produk atau panel admin sebagai prasyarat menguji fitur. Backend testing yang sudah diotorisasi boleh digunakan sesuai batasnya. Rencana berbayar hanya diaktifkan setelah instruksi tahap komersial/deployment tersendiri.
