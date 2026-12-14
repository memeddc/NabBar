---
name: feature-workflow
description: Alur wajib mengerjakan satu fitur Nabung Bareng dari database sampai UI, test, dan update memory. Pakai setiap kali membangun atau mengubah fitur.
---

# Feature Workflow

Kerjakan berurutan. Jangan lompat ke UI sebelum lapisan bawahnya aman — rumah dibangun dari fondasi, bukan dari atap.

## 0. Pahami
1. Baca kebutuhan di `ai-context/prd/PRD.md` (ID yang dirujuk fase, mis. TXN-01).
2. Baca tabel terkait di `specs/database.md` dan baris terkait di `specs/rbac.md`.
3. Tulis rencana singkat (≤ 10 baris) di awal respons: file yang akan dibuat/diubah, migration, test. Jika ada yang ambigu di PRD → tanya, jangan menebak.

## 1. Database (skill `supabase-db`)
- Migration baru: tabel/kolom, constraint, index, trigger, RLS, grant.
- Tes RLS untuk tabel itu (minimal 4 kasus di `specs/rbac.md` §5).
- Jalankan `supabase db reset` lokal + tes RLS → hijau.
- Generate type: `supabase gen types typescript --local > lib/supabase/database.types.ts`.

## 2. Validasi
- Skema Zod di `lib/validation/<domain>.ts`, `.strict()`, dipakai client & server.
- Nominal lewat `lib/money` (skill `money-and-i18n`).

## 3. Logika murni
- Rumus/perhitungan → `lib/finance` atau `lib/<domain>` sebagai pure function + unit test Vitest.

## 4. Server (skill `secure-server-code`)
- Server action di `server/actions/<domain>.ts` atau route handler di `app/api/...`.
- Urutan: Zod → guard → rate limit/kuota (bila perlu) → kerja → `Result`.
- `revalidatePath`/`revalidateTag` yang tepat.

## 5. UI (skill `ui-components`)
- Komponen di `components/<domain>/`. Ikuti `specs/design-system.md`.
- Semua teks via `next-intl` (en + id lengkap).
- State: loading (skeleton), empty (maskot), error (pesan + aksi), sukses (toast).
- Cek di lebar 360, 768, 1280 px, light & dark.
- Tombol disembunyikan sesuai `usePermissions()` (hanya kenyamanan).

## 6. Verifikasi
```
pnpm typecheck && pnpm lint && pnpm test && pnpm test:rls && pnpm i18n:check
```
Tambah 1 e2e Playwright untuk alur utama fitur bila fase memintanya.

## 7. Tutup
- Jalankan checklist skill `security-review` untuk perubahan ini.
- Update `ai-context/memory/progress.md` (log sesi), `decisions.md` bila ada keputusan baru, Gotchas di `MEMORY.md` bila menemukan jebakan.
- Update `specs/database.md` bila skema berubah.
- Laporan akhir: apa yang selesai, cara mengetes manual (langkah klik), sisa pekerjaan.

## Larangan
- Mengubah migration lama yang sudah di-merge (buat migration baru).
- Menonaktifkan/melonggarkan RLS untuk "sementara".
- Menambah dependensi tanpa alasan di laporan.
- Mengerjakan fitur di luar scope fase.
