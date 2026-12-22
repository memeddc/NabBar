# Spesifikasi Notifikasi & Gamifikasi

## 0. Cara memakai spesifikasi pada roadmap v2.2

Dokumen ini adalah kontrak produk akhir, bukan instruksi membangun semua bagian sekarang. Alokasi dan urutan aktif ada di [overview](../phases/00-overview.md). Buat hanya bagian yang langsung dipakai fitur berjalan; kontrol keamanan untuk bagian itu harus lengkap sejak awal. Jangan membuat stub, helper, tabel atau UI masa depan supaya dokumen tampak sudah terimplementasi.


## 1. Tujuan
Membuat menabung terasa seperti **permainan kooperatif** untuk dua orang — mirip aplikasi yang notifikasinya lucu dan bikin senyum — tanpa membuat siapa pun merasa dihakimi soal uang (ADR-013).
Gambarannya: bukan papan skor "siapa paling banyak", tapi dua pemain satu tim yang sama-sama mengisi bar menuju bos terakhir (rumah impian).

## 2. Maskot: Koko & Kiki
- Dua karakter koin bulat (orisinal — jangan meniru maskot merek mana pun). Koko sedikit lebih bulat dengan alis tebal, Kiki dengan jepit rambut daun kecil. Wajah sederhana: dua titik mata + mulut garis.
- Dibuat sebagai SVG (bukan gambar raster) supaya ringan dan bisa dianimasikan dengan `motion`.
- Ekspresi: `happy`, `cheer` (melompat, tangan ke atas), `proud` (dada membusung), `sleepy` (empty state malam/jam tenang), `curious` (memilih lampiran), `oops` (error lembut — tidak pernah sedih atau marah ke user), `highfive` (keduanya beradu tangan).
- Muncul di: onboarding, empty state, preview lampiran, perayaan, rekap bulanan, halaman 404/offline.
- Ukuran kecil di UI biasa (≤ 64 px); besar hanya di perayaan.

## 3. Mekanik
### 3.1 Streak bulanan
- **Streak anggota:** bulan berturut-turut di mana anggota punya ≥ 1 setoran (dihitung per bulan kalender di timezone anggota).
- **Streak pasangan:** bulan berturut-turut di mana SEMUA anggota owner/partner setor. Ikon api 🔥 + angka di header dashboard.
- Peringatan "streak hampir putus" H-3 akhir bulan bila belum setor.
- Simpan `best` untuk ditampilkan ("Rekor kalian: 8 bulan").

### 3.2 High five
Kedua anggota setor di minggu (Senin–Minggu) yang sama → animasi Koko & Kiki tos + notifikasi ke keduanya. Maksimal 1 kali per minggu.

### 3.3 Milestone grup
| Capaian | Perayaan |
|---|---|
| 10% | toast + maskot `happy` kecil |
| 25% / 50% / 75% | confetti ringan + kartu "Seperempat jalan!" dsb. |
| 100% | layar penuh: confetti besar warna grup + maskot `cheer` + kartu yang bisa dibagikan (gambar PNG dibuat di client; nominal disembunyikan secara default, toggle untuk menampilkan) |
Milestone hanya dipicu sekali per grup per level (disimpan di `workspace_achievements` dengan key `group:{id}:50`).

### 3.4 XP & level pasangan
XP hanya dari **konsistensi**:
| Aksi | XP |
|---|---|
| Setoran (maks 4 kali dihitung per anggota per bulan) | +10 |
| Snapshot saldo sebelum tanggal 10 | +15 per rekening |
| Rekonsiliasi selisih = 0 | +10 |
| Streak pasangan naik | +25 |
| High five | +15 |
| Milestone grup | +20 / +50 (100%) |

Level: ambang `100 × level^1.5` (dibulatkan). Nama level (id / en):
1 Celengan Ayam / Piggy Starter · 2 Dompet Rapi / Tidy Wallet · 3 Duo Hemat / Thrifty Duo · 4 Tim Nabung / Saving Squad · 5 Arsitek Mimpi / Dream Builders · 6 Pasangan Tangguh / Power Couple · 7 Legenda Celengan / Piggy Legends.

### 3.5 Badge (key → kondisi)
| key | Kondisi |
|---|---|
| `first_deposit` | setoran pertama |
| `first_snapshot` | snapshot pertama |
| `couple_complete` | workspace punya 2 anggota aktif |
| `streak_3` / `streak_6` / `streak_12` | streak pasangan 3/6/12 bulan |
| `on_time_3` | 3 bulan berturut-turut semua snapshot sebelum tanggal 10 |
| `perfect_match` | rekonsiliasi semua rekening selisih 0 dalam satu bulan |
| `goal_first_100` | grup pertama tercapai |
| `emergency_ready` | grup bertipe/bernama dana darurat tercapai |
| `planner` | menyimpan 3 skenario KPR |
| `fair_split` | 10 settlement pengeluaran bersama |
| `wedding_booked` | semua item rencana nikah berstatus booked/paid |
| `night_owl` | (lucu) setor antara 00.00–03.00 |
| `payday_hero` | setor di hari gajian 3 kali |
Definisi badge di `lib/achievements/definitions.ts` (key, ikon, kunci terjemahan, fungsi evaluasi). Badge tidak pernah dicabut.

### 3.6 Rekap Bulanan (story)
- Dibuat tanggal 1 untuk bulan sebelumnya; dibuka dari notifikasi atau kartu di dashboard.
- 5–6 slide layar penuh, geser/tap seperti story, progress bar di atas:
  1. "Desember kalian 🎬" + maskot
  2. Total ditabung bulan ini (count-up) + perbandingan bulan lalu (naik → maskot `cheer`; turun → kalimat menyemangati, tanpa nada menyalahkan)
  3. Grup yang paling maju (progress bar beranimasi)
  4. Streak & high five bulan ini
  5. Badge baru
  6. "Target bulan depan" + tombol bagikan kartu ringkasan (tanpa nominal default)
- Slide nominal menghormati mode sembunyikan nominal.

## 4. Notifikasi
### 4.1 Kanal & aturan
- In-app (tabel `notifications`, lonceng) untuk semua tipe; push untuk tipe yang dinyalakan user.
- Dikirim di jam `remind_hour` lokal; tidak pernah di jam tenang (default 21.00–08.00).
- Maks 1 push non-transaksional per hari per user (reminder, streak, recap). Aktivitas pasangan & milestone dikelompokkan bila > 3 dalam 1 jam.
- Push tidak menyebut nominal kecuali `hide_amounts_in_push = false`.
- Copy dirotasi acak dari 3–5 varian per tipe agar tidak membosankan; disimpan di `messages/{locale}.json` bagian `notifications.*`.

### 4.2 Library copy (contoh awal — boleh ditambah dengan nada yang sama)
**reminder_snapshot**
- id: "Psst, tanggal {day} nih 👀 Foto saldo dulu biar Koko & Kiki bisa ngitung." · "Waktunya absen saldo! 📸 Cuma 10 detik, janji." · "Saldo kalian kangen dicek 🥺"
- en: "Psst, it's the {day}th 👀 Snap your balance so Koko & Kiki can do the math." · "Balance check-in time! 📸 10 seconds, promise."

**reminder_deposit** (hari gajian)
- id: "Gajian! 🎉 Sisihin dulu sebelum disapa diskon." · "Uang baru masuk, celengan udah buka mulut 🐷" · "Bayar dirimu sendiri dulu, baru yang lain 💪"
- en: "Payday! 🎉 Pay future-you before the sales find you." · "Fresh paycheck, hungry piggy 🐷"

**partner_activity**
- id: "{name} baru nambah tabungan {group} 🏠 Kasih tos?" · "{name} lagi rajin nih ✨ Giliran kamu?"
- en: "{name} just added to {group} 🏠 High five?" · "{name} is on a roll ✨ Your turn?"

**streak_risk**
- id: "Api 🔥 {count} bulan kalian tinggal {days} hari lagi. Selamatkan!" · "Jangan biarkan streak-nya padam 🥲 Setor kecil juga dihitung."
- en: "Your {count}-month 🔥 streak ends in {days} days. Save it!"

**milestone**
- id: "{group} {percent}%! 🎯 Makin dekat, makin nyata." · "SETENGAH JALAN ke {group}! 🛟 Tidur kalian makin nyenyak."
- en: "{group} is {percent}% there! 🎯" · "HALFWAY to {group}! 🛟"

**goal_complete**
- id: "{group}: 100% 🚗💨 KALIAN BERHASIL! Buka buat perayaannya." 
- en: "{group}: 100% 🚗💨 YOU DID IT! Open for the celebration."

**high_five**
- id: "Tos! ✋ Minggu ini kalian berdua setor. Kompak banget."
- en: "High five! ✋ You both saved this week. Dream team."

**monthly_recap**
- id: "Rekap {month} kalian sudah jadi 🎬 Siap lihat?"
- en: "Your {month} recap is ready 🎬 Take a look?"

**budget_alert**
- id: "Budget {category} udah {percent}% 👀 Masih aman, tapi pelan-pelan ya."
- en: "{category} budget at {percent}% 👀 Still okay — easy does it."

Larangan copy: tidak menyindir pengeluaran, tidak membandingkan dengan pasangan lain, tidak menyebut "gagal", tidak memakai rasa takut ("Kamu akan miskin").

## 5. Pengaturan user
Di Pengaturan → Notifikasi & Keseruan: nyalakan/matikan push per tipe, tanggal snapshot, jadwal gajian, jam pengingat, jam tenang, tampilkan nominal di push, gamifikasi on/off (off = tanpa confetti/maskot perayaan/XP terlihat; data tetap dihitung).

## 6. Urutan v2.2

Notifikasi in-app 41, pengingat 42, Web Push 43, maskot 44, streak 45, high five 46, milestone 47, badge/XP/level 48 dan rekap 49. Spesifikasi mekanik di atas tetap target; jangan membuat tabel, hook atau kartu kosong di transaksi/dashboard awal. Event setelah commit harus idempoten. Transfer internal/koreksi rekonsiliasi tidak dihitung sebagai setoran reward.
