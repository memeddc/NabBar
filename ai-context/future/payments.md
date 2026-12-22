> Ditunda: pemilik ingin penggunaan pribadi dan testing dahulu. Isi dokumen ini hanya rencana masa depan; tidak menjadi dependency fitur personal.

# Pembayaran otomatis — menunggu keputusan produk

Tujuan produk tetap PWA yang dapat dijual. Roadmap aktif menyiapkan paket Free/Pro, kuota server, admin manual, privasi dan operasi produksi. Hak Pro yang diubah admin bukan bukti pembayaran.

## Keputusan sebelum fase pembayaran dibuat

- Pasar/currency penagihan dan identitas usaha.
- Harga, periode, trial, aturan downgrade, pembatalan dan refund.
- Satu provider yang dipilih pemilik serta kesiapan akun/credential sandbox.
- Fitur mana yang menjadi hak Free/Pro final; angka PRD sekarang masih draft.

Setelah keputusan tersedia, tambahkan fase kecil terpisah ke roadmap dan progress: (1) checkout sandbox satu provider, (2) webhook terverifikasi dan idempoten untuk status/hak, (3) pengelolaan langganan/cancellation, (4) audit dan aktivasi produksi. Perubahan hak harus bersumber webhook server terverifikasi, bukan callback browser.

Jangan membangun multi-provider adapter, menyimpan data kartu, memilih provider/harga sendiri, atau menampilkan tombol checkout palsu pada fase awal. Payment gateway tidak dibutuhkan untuk menjalankan PWA tabungan pribadi atau menguji paket dengan fixture lokal.

White-label/dedicated tenant, multi-currency per rekening, RTL, Google login opsional dan preset mortgage negara baru tetap lanjutan/opsional sesuai PRD. Open banking dan pemindahan uang tetap non-tujuan. Jangan mengubahnya menjadi prasyarat fase 00.
