# Spesifikasi RBAC

## 1. Dua level peran
1. **Peran workspace** — berlaku di dalam satu workspace: `owner`, `partner`, `viewer`.
2. **Peran platform** — di atas semua workspace: `platform_admin` (Toto / tim support).

Bayangkan sebuah rumah: owner pemegang sertifikat, partner penghuni, viewer tamu yang boleh melihat-lihat. Platform admin adalah pengelola kompleks: tahu rumah itu ada dan berpenghuni, tapi tidak boleh masuk tanpa dipersilakan pemilik rumah.

## 2. Matriks aksi
Legenda: ✅ boleh · 🔸 hanya milik sendiri · ❌ tidak · 🕑 hanya saat support grant aktif (read-only)

| Aksi | Owner | Partner | Viewer | Admin | Admin + grant |
|---|---|---|---|---|---|
| Lihat data workspace (transaksi, saldo, grup, rencana, pengeluaran) | ✅ | ✅ | ✅ | ❌ | 🕑 |
| Tambah transaksi / snapshot | 🔸 rekening sendiri | 🔸 rekening sendiri | ❌ | ❌ | ❌ |
| Edit / hapus transaksi / snapshot | 🔸 | 🔸 | ❌ | ❌ | ❌ |
| Tambah / ubah rekening | 🔸 | 🔸 | ❌ | ❌ | ❌ |
| Buat & edit grup | ✅ | ✅ | ❌ | ❌ | ❌ |
| Arsipkan grup | ✅ | ✅ | ❌ | ❌ | ❌ |
| Hapus grup (tanpa transaksi) | ✅ | ❌ | ❌ | ❌ | ❌ |
| Pindah saldo antar grup | 🔸 rekening sendiri | 🔸 rekening sendiri | ❌ | ❌ | ❌ |
| Buat / hapus skenario KPR | ✅ / 🔸 | ✅ / 🔸 | ❌ | ❌ | ❌ |
| Rencana & item rencana | ✅ | ✅ | ❌ | ❌ | ❌ |
| Pengeluaran bersama: tambah / edit | ✅ / 🔸 | ✅ / 🔸 | ❌ | ❌ | ❌ |
| Settlement (pelunasan) | 🔸 sebagai pembayar | 🔸 sebagai pembayar | ❌ | ❌ | ❌ |
| Budget kategori | ✅ | ✅ | ❌ | ❌ | ❌ |
| Export laporan | ✅ | ✅ | ✅ | ❌ | ❌ |
| Undang / cabut undangan | ✅ | ❌ | ❌ | ❌ | ❌ |
| Ubah role / keluarkan anggota | ✅ | ❌ | ❌ | ❌ | ❌ |
| Keluar dari workspace | ✅ (bukan owner terakhir) | ✅ | ✅ | — | — |
| Paket / langganan | ✅ | ❌ | ❌ | ✅ ubah manual | ✅ |
| Beri / cabut support grant | ✅ | ❌ | ❌ | ❌ | ❌ |
| Hapus workspace | ✅ | ❌ | ❌ | ❌ | ❌ |
| Lihat log aktivitas | ✅ | ✅ | ✅ | ❌ | 🕑 |
| Statistik agregat platform | ❌ | ❌ | ❌ | ✅ | ✅ |
| Blokir akun | ❌ | ❌ | ❌ | ✅ | ✅ |
| Pengaturan pribadi (profil, reminder, push) | 🔸 | 🔸 | 🔸 | 🔸 | 🔸 |

**Aturan penting:** owner pun TIDAK bisa mengubah transaksi milik partner. Alasannya kepercayaan: angka setoran Sari hanya bisa diubah oleh Sari, sehingga tidak ada yang bisa "merapikan" catatan pasangannya diam-diam. Semua perubahan tercatat di log dan terlihat keduanya.

## 3. Batasan keanggotaan
- Minimal 1 owner. Owner terakhir tidak bisa keluar/diturunkan sebelum memindahkan kepemilikan.
- Kuota anggota mengikuti `billing_plans.limits` (default: 2 owner/partner, viewer sesuai paket).
- Undangan tidak pernah memberi role `owner`; owner kedua dibuat lewat `change_member_role`.
- User yang `is_blocked = true` ditolak di middleware dan semua RPC.

## 4. Tiga lapis penegakan (semuanya wajib)
| Lapis | Tempat | Tujuan |
|---|---|---|
| 1. Database (RLS + RPC) | `supabase/migrations` | Pertahanan terakhir. Walaupun UI dan server bocor, DB menolak. |
| 2. Server | `lib/auth/guard.ts` (`requireUser`, `requireMember(ws, roles)`, `requireAdmin`) dipanggil di awal setiap server action / route handler | Error jelas + mencegah kerja sia-sia (mis. memanggil OCR berbayar untuk user tanpa hak). |
| 3. UI | hook `usePermissions()` menyembunyikan tombol | Kenyamanan saja. **Tidak pernah dianggap pengaman.** |

Sumber aturan tunggal untuk lapis 2 & 3: `lib/auth/permissions.ts` berisi peta `action → roles` yang mencerminkan tabel di atas. Lapis 1 ditulis ulang di SQL dan diuji dengan tes RLS.

## 5. Tes wajib (di CI)
Untuk setiap tabel, dengan 3 user (owner A, partner A, user B dari workspace lain):
- B tidak bisa select/insert/update/delete apa pun di workspace A.
- Partner A tidak bisa mengubah/menghapus baris milik owner A, dan sebaliknya.
- Viewer tidak bisa insert/update/delete apa pun.
- Partner tidak bisa memanggil `change_member_role` / `create_invite`.
- Admin tanpa grant tidak bisa select data keuangan; dengan grant bisa select tapi tidak bisa mengubah.
