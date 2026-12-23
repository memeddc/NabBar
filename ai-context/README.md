# Nabung Bareng — konteks kerja

PWA tabungan pasangan dengan rekening tetap terpisah. Input keuangan manual dan gambar hanya bukti, tanpa OCR/AI. Target sekarang pakai sendiri dan uji semua fitur personal. SaaS Free/Pro serta deployment publik menjadi tahap setelahnya.

**Roadmap aktif: v2.2, fase 00–64, mulai ulang dari 00.** Riwayat v1 hanya referensi, bukan status kode saat ini.

## Prioritas sekarang

Baca [scope personal](specs/personal-testing.md). Kerjakan jalur personal tanpa paywall; paket 27, admin 52–55, legal publik 59 dan produksi 63–64 ditunda. Nomor fase tetap 00–64, mulai 00. Tidak perlu hosting/domain/SMTP berbayar untuk memulai.

## Mulai di sini

1. Baca [MEMORY](memory/MEMORY.md) dan [progress](memory/progress.md).
2. Buka [peta fase dan aturan selesai](phases/00-overview.md), lalu file fase yang diminta.
3. Baca hanya bagian [PRD](prd/PRD.md), spesifikasi dan skill yang dirujuk oleh fase itu.
4. Kerjakan hasil fase secara utuh: schema/izin/server/UI/tes sesuai kebutuhan. Periksa hasil, catat progress, lalu berhenti.

Prompt singkat:

~~~text
Kerjakan ai-context/phases/phase-00.md.
Ikuti ai-context/README.md. Selesaikan fase ini saja, verifikasi, lalu update progress.
~~~

## Dokumen mana untuk apa

| Dokumen | Isi |
|---|---|
| [PRD](prd/PRD.md) | Produk, fitur yang disetujui, non-tujuan dan backlog |
| [Roadmap](phases/00-overview.md) | Urutan implementasi dan dependency; satu hasil per fase |
| [Database](specs/database.md) | Kontrak skema akhir + kapan bagian itu dibangun |
| [RBAC](specs/rbac.md), [security](specs/security.md) | Aturan akses/keamanan sejak fitur terkait pertama muncul |
| [Design](specs/design-system.md), [gamification](specs/gamification.md) | Perilaku dan tampilan fitur terkait; bukan perintah membuat semuanya |
| [Skill workflow](skills/feature-workflow/SKILL.md) | Alur pengerjaan ringkas; skill lain dipakai bila relevan |
| [Keputusan](memory/decisions.md) | ADR; keputusan v2.2 terbaru menggantikan bagian lama yang disebut eksplisit |
| [Riwayat v1](memory/history-v1.md) | Catatan implementasi lama yang tidak mengesahkan kode baru |
| [Pembayaran nanti](future/payments.md) | Batas kesiapan berbayar dan keputusan yang belum dibuat |

## Clean code sejak awal

- Buat folder/file, komponen, library, tabel, RPC, enum, bucket, job, dan env **ketika ada pemakai pada fase berjalan**.
- Pilih alur langsung dengan tanggung jawab jelas; ekstrak abstraksi setelah ada pengulangan nyata, bukan demi kemungkinan fitur lain.
- Satu project Supabase dan branding Vow. Isolasi workspace tetap wajib. Jangan membuat resolver multi-tenant dedicated/white-label.
- Server-first, TypeScript strict, validasi ketat, uang minor unit, query berkolom eksplisit, dan penamaan konsisten.
- Jangan menambahkan after-save hook kosong, guard palsu, adapter multi-provider, disabled menu fitur masa depan, atau seed pada data cloud.
- Clean code bukan alasan menulis ulang migration yang sudah diterapkan, menghapus data remote, atau melemahkan RLS.

## Sumber kebenaran

Instruksi pemilik menentukan scope. PRD menetapkan kebutuhan; spesifikasi menetapkan invariant; roadmap v2.2 menetapkan waktu implementasi. Jika dependency belum ada, laporkan dan perbaiki rencana sempit itu. Jangan membangun satu fondasi database besar untuk semua fitur.

Keamanan fitur yang sudah tersedia wajib lengkap. Penundaan implementasi fitur masa depan bukan izin menunda keamanan fitur saat ini. Detail keputusan baru dicatat di ADR; pertanyaan hanya untuk ambiguitas yang benar-benar menghalangi pekerjaan.

Fase 00–04 sudah diimplementasikan dan diverifikasi lokal. Status terbaru ada di progress; fase 05 berstatus review: kode dan tes integrasi DB/email lulus serta migration hosted sudah diterapkan melalui MCP. Pemilik melaporkan Auth/SMTP sudah disimpan; uji pengiriman Gmail hosted masih menunggu hasil. Koneksi API hosted sudah diuji baca saja; runtime DB lokal masih memerlukan Docker. Prompt fase 00 di atas tetap contoh penggunaan, bukan instruksi mengulang fase yang sudah selesai. Tidak ada migration hosted atau deployment pada fase 00–04.

## Scope terbaru dan biaya

OCR/AI dinonaktifkan sepenuhnya dari scope aktif. Tidak ada SDK/key/provider/endpoint ekstraksi, confidence atau kuota OCR. Gunakan [image-upload](skills/image-upload/SKILL.md) untuk foto bukti dengan isian manual. Agent tidak boleh menambah biaya API, subscription vendor atau auto-upgrade; ikuti [anggaran operasi](specs/operating-budget.md). Paket Free/Pro untuk pengguna tetap rencana bisnis produk, bukan kewajiban berlangganan layanan pihak ketiga.

Instruksi pemilik terbaru: kerjakan langsung di main, tanpa branch fase baru. Setelah verifikasi dan update progress, buat commit Conventional Commits yang jelas lalu push origin/main. Hapus branch pekerjaan yang sudah selesai hanya setelah seluruh commit-nya tersimpan di main dan main terverifikasi sudah dipush. Jangan force-push, menghapus commit yang belum tersimpan, atau deploy otomatis.
