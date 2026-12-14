# Fase 03 — Onboarding, Workspace, RBAC, Rekening, Grup

## Tujuan
Pasangan bisa memulai: buat workspace, undang pasangan, kelola anggota, tambah rekening, buat grup tujuan. Juga kerangka aplikasi (AppShell) yang akan dipakai semua halaman.

## Baca dulu
PRD §7.2 WS, §7.3 ACC, §7.4 GRP · `specs/rbac.md` · `specs/design-system.md` §5–6 · skill `ui-components`, `secure-server-code`.

## Tugas
1. **AppShell**: header (nama workspace, avatar anggota, lonceng placeholder, ikon mata sembunyikan nominal), BottomNav (< 1024) dengan tombol tengah "+ Setor", Sidebar (≥ 1024), safe-area iOS.
2. **Workspace aktif**: disimpan di cookie `ws` (hanya id), divalidasi `requireMember` di setiap layout/action. Switcher bila user punya > 1 workspace.
3. **`lib/auth/permissions.ts`** (peta aksi → role sesuai `rbac.md`) + hook `usePermissions`.
4. **Onboarding** (3 langkah, progress di atas): (a) buat workspace (nama, mata uang default dari negara) atau masukkan kode undangan; (b) tambah rekening pertama; (c) pilih grup dari template per locale (multi-pilih) + bisa tambah custom. Bisa dilewati ke dashboard kosong.
5. **Undangan**: owner membuat kode/link (`/[locale]/join/[code]`), tampil sekali dengan tombol salin & bagikan (Web Share API → WhatsApp dll), daftar undangan aktif + cabut. Halaman join: jika belum login → register/login dulu lalu kembali.
6. **Anggota**: daftar anggota + role; owner bisa ubah role & keluarkan (konfirmasi); semua bisa keluar (kecuali owner terakhir — tampilkan alasan).
7. **Rekening**: CRUD rekening milik sendiri (nama bank dengan autocomplete daftar bank per negara di `config/regional`, label, 4 digit terakhir, saldo awal, tanggal saldo awal); nonaktifkan.
8. **Grup**: daftar grup (kartu), buat/edit (nama, ikon dari set lucide terpilih, warna dari 8 pilihan, target, tanggal target, prioritas), arsipkan, urutkan (drag atau tombol naik/turun), hapus bila kosong.
9. **Pengaturan profil**: nama, avatar (upload ke bucket avatars, dikompres), bahasa, negara, zona waktu (default dari browser), penghasilan bulanan (opsional, dengan keterangan siapa yang bisa melihat).
10. Hapus workspace (owner, ketik nama).

## Di luar scope
Transaksi (fase 04).

## Acceptance criteria
- [ ] Skenario: Budi daftar → buat workspace → buat undangan → Sari daftar dari link → otomatis jadi partner → keduanya melihat workspace yang sama.
- [ ] Partner tidak melihat tombol undang/ubah role, dan memanggil action-nya langsung menghasilkan `forbidden`.
- [ ] Owner terakhir tidak bisa keluar/diturunkan.
- [ ] Rekening hanya menerima 4 digit; tidak ada field nomor rekening lengkap.
- [ ] Semua halaman lolos checklist `ui-components`.
- [ ] E2E Playwright untuk skenario undangan di atas.
