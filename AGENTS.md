# Nabung Bareng

- Baca ai-context/README.md, ai-context/memory/MEMORY.md, ai-context/memory/progress.md, dan ai-context/AGENTS.md sebelum bekerja.
- Roadmap aktif adalah v2.2: fase 00–64. Ikuti status terbaru di ai-context/memory/progress.md; status v1 bukan bukti implementasi sekarang.
- Kerjakan satu hasil dalam file fase yang dipilih. Ikuti phases/00-overview.md; berhenti setelah verifikasi dan update progress.
- Tambahkan kode, dependency, migration dan env hanya ketika dipakai fase ini. Tidak ada stub/no-op, fitur masa depan, atau scaffolding semua tabel sekaligus.
- RLS, kepemilikan data, privasi dan kontrol security.md berlaku sejak fitur diperkenalkan; jangan melonggarkannya tanpa persetujuan eksplisit Toto.
- Reset roadmap tidak memberi izin menghapus data hosted atau migration yang sudah diterapkan. Pertahankan credential di file lokal dan jangan mencetaknya.

- Keputusan terbaru: tanpa OCR/AI. Gambar hanya lampiran, semua nominal/tanggal manual. Jangan menambahkan key/SDK/endpoint ekstraksi atau layanan/upgrade berbayar. Baca ai-context/specs/operating-budget.md (relatif root repo).

- Prioritas terbaru: penggunaan pribadi dan testing lokal. Ikuti ai-context/specs/personal-testing.md (relatif root repo). Fase 27, 52–55, 59, 63–64 ditunda. Jangan membuat paywall/langganan, admin platform atau deployment publik sebelum tahap itu diminta; keamanan per fitur dan anggaran tetap berlaku.

- Instruksi pemilik terbaru: kerjakan langsung di main, tanpa branch fase baru. Setelah verifikasi dan update progress, buat commit Conventional Commits yang jelas lalu push origin/main. Hapus branch pekerjaan yang sudah selesai hanya setelah seluruh commit-nya tersimpan di main dan main terverifikasi sudah dipush. Jangan force-push, menghapus commit yang belum tersimpan, atau deploy otomatis.
