# Fase 05 — Upload Bukti + OCR Autofill

## Tujuan
User memotret bukti transfer, dan form setoran terisi sendiri. Mencatat jadi secepat memotret.

## Baca dulu
PRD §7.6 OCR · skill `ocr-upload` (seluruhnya) · `specs/security.md` T8–T10 · ADR-005.

## Tugas
1. Utilitas client `compressImage(file)` (canvas, ≤ 1600 px, JPEG 0.8, buang EXIF) + test.
2. Komponen `ProofCapture`: kamera/galeri, preview, upload ke `proofs`, progress, maskot `curious` saat membaca.
3. `lib/ocr/`: interface provider, implementasi provider default sesuai `OCR_PROVIDER`, prompt & skema sesuai skill, `sanitize`, timeout 15 dtk, satu retry untuk error jaringan.
4. Route `POST /api/ocr` sesuai template skill (Origin, Zod, `requireMember`, cek path, rate limit, `consume_usage`, signed URL 60 dtk).
5. Integrasi ke form transaksi (`kind=transfer`): autofill, `ConfidenceField`, pencocokan rekening dari 4 digit, simpan `proof_path`, `ocr_raw`, `ocr_confidence`, `source='ocr'`.
6. Lihat bukti di detail transaksi lewat signed URL (server action yang membuat URL setelah `requireMember`).
7. Job pembersih file yatim (pg_cron harian → route cron dengan service role, atau fungsi SQL + storage API) untuk `proofs` > 24 jam tanpa rujukan.
8. Pesan kuota habis yang ramah + info paket (tanpa pembayaran).

## Di luar scope
`kind=balance` (fase 06), `kind=receipt` (fase 10) — tetapi provider sudah mendukung ketiganya.

## Acceptance criteria
- [ ] Dari HP: foto bukti transfer contoh → form terisi nominal & tanggal benar dalam < 8 dtk (rata-rata dari 5 contoh fixture).
- [ ] Field ragu ditandai; tidak ada penyimpanan tanpa tekan Simpan.
- [ ] OCR gagal → form manual tetap bisa dipakai dengan gambar terlampir.
- [ ] Memanggil `/api/ocr` dengan path milik user lain → 403; tanpa login → 401; melewati rate limit → 429; kuota habis → 402.
- [ ] File di storage tidak berisi EXIF GPS (cek dengan exiftool pada file yang di-upload).
- [ ] Test unit `sanitize` & `compressImage`; provider dimock di CI.
