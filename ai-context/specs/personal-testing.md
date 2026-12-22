# Scope aktif — penggunaan pribadi dan pengujian

Pemilik ingin menggunakan sendiri dan menguji semua fitur personal lebih dahulu, lalu menyiapkan kualitas komersial/deployment setelah alur terbukti. Arah PWA berbayar tetap rencana masa depan.

## Kerjakan sekarang

- Jalankan Next.js secara lokal. Backend boleh Supabase lokal atau project testing yang sudah diotorisasi; jangan membuat resource/akun/paket berbayar atau deployment publik otomatis.
- Jalur aktif: 00–26, 28–51, 56–58, 60–62. Semua berstatus todo sampai ada bukti, satu fase per pekerjaan.
- Bangun akun, workspace pasangan, rekening, tujuan, transaksi manual, gambar bukti, dashboard, rekonsiliasi, kalkulator, pernikahan, split bill, notifikasi/gamifikasi, laporan dan pengelolaan data pribadi.
- Tidak ada paywall, harga, checkout, billing_plans, subscriptions, guard paket atau status Pro palsu. Batas teknis ukuran/laju/storage/anggota untuk keamanan dan anggaran tetap diterapkan tanpa dikaitkan ke produk Free/Pro.
- Pengaturan reminder/push dapat diuji terkendali tanpa hosting 24/7. Push subscription adalah izin perangkat, bukan pembayaran. Uji PWA/SW dengan build produksi lokal; tes perangkat membutuhkan secure origin yang sesuai. Catat bila perangkat/layanan tidak tersedia.

## Simpan untuk nanti

Fase 27 (paket), 52–55 (admin/MFA admin/support), 59 (legal publik), 63 (audit rilis produksi) dan 64 (deployment) berstatus deferred. Aktifkan hanya setelah pemilik meminta tahap komersial/deployment. Harga/provider/payment tetap belum ditentukan. Fase 60–62 tetap menguji kualitas pribadi; selesainya tes pribadi tidak menyatakan siap produksi.

## Bukti sebelum beralih ke komersial

1. Alur pribadi: daftar/verifikasi → buat workspace → undang akun kedua → rekening/tujuan → setor/edit/hapus → foto bukti → snapshot/rekonsiliasi → dashboard.
2. Fitur lanjutan: KPR/bandingkan, rencana nikah, pengeluaran/split/pelunasan, reminder/push pada perangkat yang tersedia, gamifikasi/rekap, PDF/Excel dan export/hapus data.
3. Angka dashboard/laporan/rekonsiliasi cocok dengan fixture dan hitung manual. Tetap benar setelah refresh, request gagal, data kosong dan retry.
4. Tes owner/partner/viewer serta workspace lain menggunakan akun uji. RLS, kepemilikan, private Storage, signed URL, validasi, blocked-user checks dan log audit tetap lengkap; tidak ada bypass karena pengguna hanya satu.
5. Catat bug dan keterbatasan perangkat/lingkungan. Gunakan seed/data sintetis pada lingkungan terisolasi; jangan reset hosted atau memakai data pribadi asli sebagai tes destruktif. Bila mulai menyimpan data sungguhan, backup/restore tetap diperiksa.

Fasilitas berbayar khusus produksi (termasuk konfigurasi Auth vendor tertentu), domain, SMTP komersial dan monitoring berbayar tidak diaktifkan untuk lolos tes lokal. Gap produksi dicatat untuk fase rilis. Ini bukan persetujuan melemahkan kontrol keamanan fitur saat ini. Tidak ada OCR/AI dan anggaran tambahan tetap 0.
