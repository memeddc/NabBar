# ai-context — Folder Referensi AI

Folder ini adalah **sumber kebenaran** proyek *Nabung Bareng* (nama sementara) untuk AI coding agent (Claude Code, Cursor, Copilot, dll) dan untuk manusia.
Ibaratnya buku panduan karyawan baru: siapa pun yang masuk (AI atau orang) baca ini dulu, baru boleh ngoding.

## Struktur

```
ai-context/
├── README.md                ← file ini: cara pakai
├── memory/
│   ├── MEMORY.md            ← ingatan proyek: stack, konvensi, aturan mati, gotcha
│   ├── decisions.md         ← log keputusan arsitektur (ADR)
│   └── progress.md          ← status tiap fase + log sesi
├── prd/
│   └── PRD.md               ← Product Requirement Document (APA yang dibangun & KENAPA)
├── specs/
│   ├── database.md          ← skema DB lengkap, fungsi RPC, storage
│   ├── rbac.md              ← matriks role × aksi
│   ├── security.md          ← threat model + kontrol keamanan wajib
│   ├── design-system.md     ← warna, tipografi, layout, komponen, nada bahasa
│   └── gamification.md      ← mekanik gamifikasi + library copy notifikasi
├── skills/                  ← instruksi spesifik "cara mengerjakan X" (format Claude Code skill)
│   ├── feature-workflow/    ← alur wajib setiap fitur dari DB sampai UI
│   ├── supabase-db/         ← migration, RLS, RPC, trigger
│   ├── secure-server-code/  ← server action & route handler yang aman
│   ├── money-and-i18n/      ← uang (minor unit) & terjemahan
│   ├── ui-components/       ← cara bikin UI sesuai design system
│   ├── ocr-upload/          ← upload foto + OCR autofill
│   ├── finance-formulas/    ← KPR, SAW, PMT, rekonsiliasi
│   ├── notifications-gamification/
│   └── security-review/     ← checklist sebelum PR di-merge
└── phases/
    ├── 00-overview.md       ← peta fase + Definition of Done umum
    └── phase-00.md … phase-14.md  ← prompt per fase
```

## Cara pakai

1. Taruh folder `ai-context/` di **root repo**.
2. Buat `CLAUDE.md` (untuk Claude Code) dan `AGENTS.md` (untuk agent lain) di root repo, isinya sama:

   ```md
   # Nabung Bareng
   Sebelum mengerjakan apa pun: baca ai-context/README.md, lalu ai-context/memory/MEMORY.md.
   Sumber kebenaran: ai-context/prd/PRD.md dan ai-context/specs/*. Kalau kode bertentangan dengan specs, specs yang menang — atau tanya dulu.
   Pakai skill di ai-context/skills/ sesuai jenis pekerjaan (lihat daftar di MEMORY.md).
   Setelah selesai satu tugas: update ai-context/memory/progress.md; keputusan baru → decisions.md; jebakan baru → bagian Gotchas di MEMORY.md.
   DILARANG melonggarkan RLS, policy storage, atau aturan di specs/security.md tanpa persetujuan eksplisit dari Toto.
   ```

3. Supaya skill terbaca otomatis oleh Claude Code, hubungkan ke `.claude/skills`:
   - macOS/Linux: `mkdir -p .claude && ln -s ../ai-context/skills .claude/skills`
   - Windows: salin folder `ai-context/skills` ke `.claude/skills` (ulangi kalau ada perubahan skill).
4. Kerjakan **satu fase per sesi/branch/PR**. Prompt yang di-paste ke agent cukup:

   ```
   Kerjakan ai-context/phases/phase-03.md. Ikuti Definition of Done di ai-context/phases/00-overview.md.
   Berhenti setelah acceptance criteria terpenuhi dan laporkan hasilnya.
   ```

5. Setelah fase selesai: review PR pakai skill `security-review`, merge, lalu lanjut fase berikutnya.

## Urutan baca untuk agent

`memory/MEMORY.md` → `phases/phase-XX.md` (tugas saat ini) → bagian PRD yang dirujuk fase → `specs/` yang dirujuk → skill yang relevan.
Tidak perlu membaca semua file setiap kali; ikuti rujukan di file fase.

## Aturan menjaga folder ini

- PRD berubah kalau **kebutuhan produk** berubah. Specs berubah kalau **desain teknis** berubah. Keduanya diubah lewat PR, bukan diam-diam.
- Fitur di bagian *Backlog (belum dikonfirmasi)* di PRD **tidak boleh dikerjakan** sampai dipindah ke scope.
