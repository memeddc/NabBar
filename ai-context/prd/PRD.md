# PRD — Nabung Bareng (nama sementara)

| | |
|---|---|
| Versi | 1.3 — roadmap v2.2, personal dahulu |
| Pemilik | Toto |
| Status | Disetujui untuk development (scope MVP + fitur terkonfirmasi) |
| Terakhir diubah | 2026-12-22 |

---

## 0. Strategi pengerjaan sekarang

**Prioritas pemilik sekarang: pakai sendiri dan testing fitur personal.** Jalur aktif/deferred ada di [personal-testing](../specs/personal-testing.md). Paket berbayar, paywall, admin platform dan deployment bukan prasyarat pengujian pribadi; scope komersial di bawah tetap target masa depan. Seluruh fitur yang diimplementasikan tetap tunduk pada keamanan/privasi dan tanpa OCR.


Pemilik meminta mulai ulang dari fase 00 dengan clean code dan satu fitur kecil per fase. Roadmap aktif ada di [phases/00-overview.md](../phases/00-overview.md): 65 fase, masing-masing menghasilkan kemampuan yang bisa dipakai dan diuji. Kebutuhan fitur terkonfirmasi di bawah tetap berlaku, tetapi bukan scope satu sesi atau satu migration besar.

Prioritas awal: aplikasi bisa dijalankan → tampilan/bahasa/PWA → auth → workspace pasangan → tabungan manual → dashboard/snapshot/rekonsiliasi. Gambar hanya bukti pendukung; semua isian keuangan manual. OCR/AI dikeluarkan dari scope aktif untuk menghindari biaya pemrosesan. Dependency, schema dan UI dibuat saat dipakai; tidak ada placeholder fitur atau generalisasi white-label.

Target bisnis tetap SaaS Free/Pro. Fase 27 menyiapkan hak/kuota; fase 54 mengelola paket manual. Harga final, provider pembayaran dan checkout otomatis tetap menunggu keputusan pemilik; lihat [future/payments.md](../future/payments.md). PWA installable tidak bergantung pada pembayaran. Scope beta pribadi boleh lebih kecil; sebelum publikasi tetap memenuhi gate privasi/keamanan/operasional untuk fitur yang dirilis.

## 1. Ringkasan
Nabung Bareng adalah PWA untuk pasangan yang ingin menabung bersama **tanpa harus menggabungkan rekening**. Masing-masing tetap menabung di rekening sendiri; aplikasi menjadi satu tempat untuk mencatat setoran (diisi manual dengan foto bukti opsional), memverifikasi saldo tiap bulan, melihat progres tujuan bersama (rumah, mobil, dana darurat, nikah), dan membantu keputusan besar seperti KPR lewat simulasi skenario.

## 2. Masalah
1. **Tidak tahu harus mulai dari mana.** Pasangan muda bingung berapa yang harus ditabung dan untuk apa dulu.
2. **Rekening terpisah, gambaran tidak utuh.** Budi menabung di BCA, Sari di Mandiri. Untuk tahu "total kita berapa", mereka harus saling tanya dan menjumlah manual.
3. **Pencatatan malas dilakukan.** Mengetik nominal setiap transfer itu membosankan, sehingga catatan berhenti di bulan kedua.
4. **Catatan ≠ kenyataan.** Ada penarikan diam-diam atau bunga yang tidak dicatat; lama-lama angka di catatan tidak sama dengan saldo bank.
5. **Keputusan KPR menakutkan.** DP berapa? Tenor berapa? Bunga floating nanti naik jadi berapa? Pasangan tidak punya alat untuk membandingkan secara objektif.

## 3. Target pengguna & persona
- **Primer:** pasangan (pacaran serius, tunangan, menikah muda) usia 22–35, pengguna m-banking, ingin menabung untuk tujuan besar.
- **Sekunder (viewer):** orang tua atau financial planner yang diundang untuk melihat.
- **Pasar:** Indonesia dulu, lalu internasional (bahasa en + id dari awal).

**Persona A — Budi (27, karyawan swasta, Surabaya).** Gajian tanggal 25, ingin DP rumah dalam 3 tahun, malas mencatat.
**Persona B — Sari (26, guru).** Rajin tapi butuh bukti progres supaya termotivasi; ingin tahu apakah cicilan KPR aman untuk gaji mereka berdua.

## 4. Tujuan & non-tujuan
**Tujuan**
- G1. Pasangan bisa melihat total tabungan gabungan dan progres tiap tujuan dalam < 5 detik setelah membuka aplikasi.
- G2. Mencatat satu setoran manual dengan form singkat; foto bukti opsional tidak menambah pengisian otomatis.
- G3. Catatan dan saldo bank bisa direkonsiliasi setiap bulan.
- G4. Pasangan bisa membandingkan skenario KPR dan mendapat rekomendasi yang bisa dijelaskan.
- G5. Kebiasaan menabung terjaga lewat pengingat dan gamifikasi yang menyenangkan.

**Non-tujuan (tidak dibangun)**
- Tidak terhubung langsung ke API bank (open banking) dan tidak memindahkan uang.
- Tidak memberi nasihat investasi; kalkulator hanya simulasi.
- Tidak menjadi aplikasi pencatat pengeluaran harian lengkap (budget bersama hanya untuk pengeluaran bersama).

## 5. Metrik keberhasilan
- Aktivasi: ≥ 60% workspace baru punya 2 anggota aktif dalam 7 hari.
- Retensi: ≥ 40% workspace masih mengunggah snapshot saldo di bulan ke-3.
- Waktu catat setoran (median) ≤ 20 detik.
- 0 insiden kebocoran data lintas workspace.

## 6. Konsep & istilah
| Istilah | Arti | Contoh |
|---|---|---|
| Workspace | Satu "rumah tangga" di aplikasi, biasanya satu pasangan | "Budi & Sari" |
| Anggota | User di dalam workspace dengan role owner/partner/viewer | Budi = owner, Sari = partner |
| Rekening | Rekening tabungan milik satu anggota (hanya nama bank + 4 digit terakhir) | BCA •••• 1234 milik Budi |
| Grup / Tujuan | Kantong tujuan tabungan | Rumah, Mobil, Dana Darurat |
| Transaksi | Setoran (masuk) atau penarikan (keluar) yang dialokasikan ke satu grup | Budi setor Rp 2 jt ke Rumah |
| Snapshot saldo | Saldo satu rekening di satu bulan, dari screenshot | BCA Budi, Des 2026: Rp 15,4 jt |
| Rekonsiliasi | Membandingkan saldo tercatat vs snapshot | selisih +Rp 12.000 (bunga) |
| Rencana | Rencana acara dengan komponen biaya (versi pertama: pernikahan) | Nikah Okt 2027 |

## 7. Kebutuhan fungsional
Format: `ID — kebutuhan` → *kriteria terima (acceptance criteria)*. Fase pengerjaan ada di `phases/`.

### 7.1 Autentikasi & akun (AUTH)
- **AUTH-01** Daftar dengan email + password; verifikasi email wajib sebelum masuk aplikasi. → *User belum verifikasi diarahkan ke halaman "cek email".*
- **AUTH-02** Login, logout, lupa password, ganti password. → *Pesan error tidak membocorkan apakah email terdaftar.*
- **AUTH-03** (Opsional) Login Google.
- **AUTH-04** MFA TOTP opsional untuk user, wajib untuk platform admin.
- **AUTH-05** Profil: nama, avatar, bahasa, negara, zona waktu, penghasilan bulanan (opsional, hanya terlihat oleh anggota workspace).
- **AUTH-06** Hapus akun permanen + export data pribadi.

### 7.2 Workspace & keanggotaan (WS)
- **WS-01** Onboarding: setelah daftar, user membuat workspace (nama + mata uang dasar) atau bergabung dengan kode undangan.
- **WS-02** Owner membuat undangan (role partner/viewer), berlaku 7 hari, sekali pakai, bisa dicabut.
- **WS-03** Owner mengubah role & mengeluarkan anggota; minimal selalu ada 1 owner.
- **WS-04** Anggota bisa keluar dari workspace (owner terakhir harus memindahkan kepemilikan dulu).
- **WS-05** Batas anggota per paket (default Free: 2 owner/partner + 1 viewer; Pro: 3 viewer, mengikuti §9).
- **WS-06** Owner bisa menghapus workspace (konfirmasi dengan mengetik nama workspace).

### 7.3 Rekening (ACC)
- **ACC-01** Anggota menambah rekening miliknya: nama bank, label, 4 digit terakhir, saldo awal + tanggal saldo awal.
- **ACC-02** Nonaktifkan rekening (tidak dihapus jika sudah punya transaksi).
- **ACC-03** Nomor rekening lengkap tidak pernah diminta atau disimpan.

### 7.4 Grup/Tujuan (GRP)
- **GRP-01** Buat grup: nama, ikon, warna, target nominal (opsional), tanggal target (opsional), prioritas. Template awal per locale (Rumah, Mobil, Dana Darurat, Nikah, Liburan).
- **GRP-02** Edit, arsipkan, urutkan grup.
- **GRP-03** Pindah saldo antar grup (tercatat sebagai pasangan penarikan + setoran dengan `reference_id` sama).
- **GRP-04** Hapus grup hanya jika belum punya transaksi; selain itu arsipkan.

### 7.5 Transaksi (TXN)
- **TXN-01** Tambah setoran/penarikan: rekening, grup, nominal, tanggal, catatan, foto bukti (opsional).
- **TXN-02** Edit & hapus (soft delete) hanya transaksi milik sendiri.
- **TXN-03** Riwayat dengan filter anggota, grup, rekening, tipe, rentang tanggal; infinite scroll; lihat foto bukti.
- **TXN-04** Semua perubahan tercatat di log aktivitas.

### 7.6 Upload gambar sebagai bukti (UPLOAD)
- **UPLOAD-01** Pilih gambar dari kamera/galeri, kompres di browser (≤1600 px, JPEG, EXIF/lokasi dihapus).
- **UPLOAD-02** Upload langsung ke bucket privat setelah otorisasi server; batas ukuran, MIME, path dan kuota storage ditegakkan.
- **UPLOAD-03** Preview, ganti/hapus lampiran milik sendiri; anggota workspace membaca melalui signed URL maksimal 60 detik.
- **UPLOAD-04** Bukti transfer, screenshot saldo dan foto struk hanya lampiran. Nominal, tanggal, rekening dan deskripsi selalu diisi pengguna secara manual.
- **UPLOAD-05** Saat upload gagal/batas tercapai, beri pesan jelas tanpa menyimpan referensi file yang tidak ada; form tetap mempertahankan input manual. Bersihkan file yatim melalui Storage API.

OCR/AI dan pengisian otomatis bukan fitur aktif atau backlog yang boleh diaktifkan agent. Tidak ada provider/key/SDK AI, endpoint ekstraksi, confidence, hasil OCR atau kuota pemrosesan.

### 7.7 Snapshot saldo & rekonsiliasi (SNAP)
- **SNAP-01** Setiap bulan anggota mengunggah snapshot saldo per rekening (satu per rekening per bulan; bisa diganti).
- **SNAP-02** Rekonsiliasi: `saldo_tercatat = saldo_awal + Σsetoran − Σpenarikan` sampai akhir periode; `selisih = snapshot − tercatat`. Selisih positif dijelaskan sebagai bunga/uang masuk lain; negatif sebagai penarikan yang belum dicatat.
- **SNAP-03** Tombol "Catat selisih sebagai transaksi" (pilih grup).
- **SNAP-04** Penanda rekening yang belum upload snapshot bulan ini.

### 7.8 Dashboard (DASH)
- **DASH-01** Kartu total: saldo terverifikasi (Σ snapshot terakhir) dan total tercatat, berdampingan.
- **DASH-02** Kontribusi per anggota (nominal & %) — dibingkai sebagai "kontribusi kalian", bukan kompetisi.
- **DASH-03** Progres per grup + estimasi tanggal tercapai (rata-rata setoran bersih 3 bulan terakhir).
- **DASH-04** Tren bulanan 12 bulan (total & per anggota).
- **DASH-05** 10 aktivitas terakhir, streak, dan badge terbaru.
- **DASH-06** Tombol sembunyikan nominal (ikon mata) — tersimpan per perangkat.
- **DASH-07** Filter periode, anggota, grup.

### 7.9 Kalkulator KPR & DSS (KPR)
- **KPR-01** Input: harga properti, DP (% atau nominal), biaya awal (provisi %, notaris, pajak, asuransi — bisa diubah), tenor, bunga fixed X% selama N tahun, asumsi floating Y%, penghasilan gabungan, cicilan lain.
- **KPR-02** Output: cicilan per fase (anuitas, dihitung ulang saat floating), total bunga, total bayar, tabel amortisasi (export CSV), DTI dengan status Aman/Waspada/Berisiko (ambang dari config regional, bisa diubah).
- **KPR-03** "Kapan DP siap?" berdasarkan saldo grup Rumah dan rata-rata setoran.
- **KPR-04** Skenario tunda beli N bulan dengan kenaikan harga properti Z%/tahun.
- **KPR-05** Bandingkan sampai 4 skenario berdampingan.
- **KPR-06** Ranking metode SAW. Kriteria: cicilan (cost), total bunga (cost), DTI (cost), waktu tunggu DP (cost), sisa dana darurat setelah DP (benefit). Bobot diatur dengan slider (total 100%). Penjelasan bahasa awam mengapa skenario #1 unggul.
- **KPR-07** Simpan skenario; bisa dilihat pasangan. Disclaimer "simulasi, bukan nasihat keuangan".
- **KPR-08** Label "Mortgage" di locale en.

### 7.10 Kalkulator "Harus nabung berapa" (CALC)
- **CALC-01** Input: target (nilai hari ini), tanggal target, saldo saat ini (otomatis dari grup), inflasi %/tahun (default regional), imbal hasil %/tahun (default 0).
- **CALC-02** Output: setoran per bulan, target setelah inflasi, grafik proyeksi vs target; pembagian per anggota (rata / % custom).
- **CALC-03** Tombol "Jadikan target grup".
- **CALC-04** Peringatan bila setoran > 50% penghasilan gabungan (ambang bisa diubah).

### 7.11 Rencana pernikahan (PLAN)
- **PLAN-01** Buat rencana bertipe `wedding` dengan tanggal acara; dibangun generik agar tipe lain bisa ditambah.
- **PLAN-02** Template komponen per locale (id: lamaran, seserahan, mahar, cincin, venue, katering, dekorasi, MUA, busana, dokumentasi, undangan, souvenir, honeymoon; en: venue, catering, attire, rings, photography, flowers, music, invitations, honeymoon). Bisa ditambah/ubah/hapus.
- **PLAN-03** Per komponen: estimasi, aktual, sudah dibayar, jatuh tempo, vendor, status (todo/booked/paid).
- **PLAN-04** Kontribusi lain (mis. bantuan orang tua) mengurangi kebutuhan tabungan.
- **PLAN-05** Ringkasan: total estimasi vs aktual, sisa kebutuhan, setoran/bulan (rumus CALC), timeline jatuh tempo. Rencana otomatis terhubung ke satu grup tabungan.

### 7.12 Budget bersama & split bill (EXP)
- **EXP-01** Catat pengeluaran bersama: pembayar, nominal, kategori, tanggal, deskripsi, foto struk sebagai lampiran opsional.
- **EXP-02** Pembagian: rata, persentase, atau nominal pasti; jumlah bagian wajib = total; sisa pembulatan ke pembayar.
- **EXP-03** Saldo bersih "siapa berutang ke siapa" + tombol "Lunasi" (settlement).
- **EXP-04** Budget per kategori per bulan, peringatan di 80% dan 100%.
- **EXP-05** Terpisah dari tabungan: tidak mengubah total tabungan.

### 7.13 Notifikasi & gamifikasi (NOTIF, GAME) — detail di `specs/gamification.md`
- **NOTIF-01** Pusat notifikasi in-app (lonceng, belum dibaca, tandai dibaca).
- **NOTIF-02** Web Push: pengingat snapshot (tanggal pilihan), pengingat setoran di hari gajian (bulanan/2-mingguan/mingguan), aktivitas pasangan, milestone, streak hampir putus.
- **NOTIF-03** Jam kirim sesuai zona waktu user; jam tenang 21.00–08.00; maksimal 1 notifikasi non-transaksional per hari.
- **NOTIF-04** Push tidak menampilkan nominal secara default.
- **NOTIF-05** Panduan install PWA khusus iOS; fallback banner in-app.
- **GAME-01** Streak bulanan per anggota & streak pasangan.
- **GAME-02** "High five" saat kedua anggota setor di minggu yang sama.
- **GAME-03** Milestone grup 10/25/50/75/100% dengan perayaan bertingkat; 100% = layar perayaan penuh + kartu yang bisa dibagikan (tanpa nominal secara default).
- **GAME-04** Badge & level pasangan (XP dari konsistensi, bukan besar nominal).
- **GAME-05** "Rekap Bulanan" bergaya story (geser antar slide) setiap tanggal 1.
- **GAME-06** Maskot orisinal pasangan koin (Koko & Kiki) di empty state, perayaan, dan onboarding.
- **GAME-07** Semua animasi menghormati `prefers-reduced-motion`; gamifikasi bisa dimatikan.

### 7.14 Export laporan (RPT)
- **RPT-01** Laporan bulanan atau rentang custom dalam PDF & Excel sesuai bahasa dan mata uang.
- **RPT-02** Isi: ringkasan, kontribusi, progres grup, transaksi, rekonsiliasi, budget vs realisasi; lampiran skenario KPR (opsional).
- **RPT-03** Mode "Riwayat Tabungan 12 Bulan" untuk pengajuan KPR.
- **RPT-04** Rekening hanya tampil 4 digit terakhir. Viewer boleh export.

### 7.15 Platform admin & paket (ADM, BILL)
- **ADM-01** Dashboard admin: jumlah user/workspace, DAU/MAU, workspace per paket, pemakaian storage/upload, error rate — hanya agregat.
- **ADM-02** Blokir/buka akun, ubah paket manual, kirim email reset.
- **ADM-03** Mode support: owner memberi akses read-only 24 jam; setiap akses admin tercatat dan terlihat user.
- **BILL-01** Tabel paket, langganan, dan kuota; helper `can()` dan `checkLimit()` dicek di server. Integrasi payment gateway **belum** termasuk (lihat backlog).

### 7.16 Internasionalisasi (I18N)
- **I18N-01** Locale en (fallback) & id; deteksi dari browser; disimpan di profil; switcher di pengaturan dan halaman publik.
- **I18N-02** Semua angka, uang, tanggal lewat `Intl`; input nominal mengikuti format locale.
- **I18N-03** Default regional (ambang DTI, inflasi, bunga, template) dari `config/regional/{country}.ts`.
- **I18N-04** Form manual dan pesan upload mengikuti locale; gambar tidak diproses untuk mengekstrak data.

## 8. Kebutuhan non-fungsional
| Area | Kebutuhan |
|---|---|
| Keamanan | Semua isi `specs/security.md` wajib. 0 temuan kritis/high terbuka pada audit sebelum rilis (fase 63). |
| Privasi | Data minimal (tanpa nomor rekening lengkap), EXIF dihapus, export & hapus data, kebijakan privasi en/id. |
| Performa | LCP < 2,5 dtk di 4G; JS awal halaman dashboard < 200 KB gzip; komponen perayaan di-lazy-load. |
| PWA | Installable, offline fallback, Lighthouse PWA lulus, ikon maskable. |
| Aksesibilitas | WCAG 2.2 AA: kontras, fokus terlihat, label ARIA, target sentuh ≥ 44 px, reduced motion. |
| Responsif | 360 px sampai 1440 px+; bottom nav di mobile, sidebar di desktop. |
| Reliabilitas | Backup/restore teruji dengan fasilitas yang sesuai anggaran; error di-log tanpa data pribadi. |
| Kualitas kode | TypeScript strict, lint bersih, unit test untuk `lib/finance` & `lib/money` 100% branch, tes RLS lintas workspace di CI. |

## 9. Paket (ditunda untuk komersial; tidak berlaku pada jalur personal)
| | Free | Pro |
|---|---|---|
| Grup aktif | 3 | tak terbatas |
| Skenario KPR tersimpan | 2 | tak terbatas |
| Export PDF/Excel | — | ✓ |
| Rencana pernikahan | 1 | tak terbatas |
| Viewer | 1 | 3 |

## 10. Backlog (BELUM DIKONFIRMASI — JANGAN DIKERJAKAN)
1. White-label/dedicated tenant dan branding per domain; belum perlu resolver atau konfigurasi tenant.
2. Workspace tipe keluarga / teman serumah (bukan cuma pasangan).
3. Multi-currency per rekening + kurs harian otomatis.
4. Preset mortgage per negara (US: PMI, pajak properti, HOA; UK/AU: LTV, stamp duty).
5. KPR syariah (murabahah, margin tetap).
6. Integrasi payment gateway: Stripe (global) + Midtrans/Xendit (Indonesia), harga per wilayah.
7. Kepatuhan privasi lanjutan GDPR/UU PDP (consent log, DPA, data region EU).
8. Landing page multi-bahasa + SEO hreflang.
9. Dukungan RTL (Arab).
10. Kalkulator dana darurat; pembagian kontribusi proporsional penghasilan.

## 11. Risiko
| Risiko | Mitigasi |
|---|---|
| Kebocoran data lintas pasangan | RLS + tes lintas workspace di CI + security review per fase |
| User berhenti mencatat | Form manual ringkas, push reminder, streak dan rekap bulanan |
| Batas storage/hosting dapat menimbulkan biaya | Kuota keras dan kompresi; tanpa auto-upgrade/layanan berbayar; hosting harus sesuai izin penggunaan komersial |
| Gamifikasi terasa menghakimi | ADR-013: hadiah konsistensi, nada hangat, bisa dimatikan |
| Konflik antar pasangan karena angka kontribusi | Bingkai "kalian", tanpa peringkat antar anggota |

## 12. Glosarium teknis singkat
RLS = Row Level Security · RPC = fungsi Postgres yang dipanggil dari aplikasi · DTI = Debt-to-Income · SAW = Simple Additive Weighting · PMT = setoran berkala · PWA = Progressive Web App · minor unit = satuan terkecil mata uang.

## 13. Anggaran operasi

Anggaran layanan tambahan adalah 0 secara default. Paket Free/Pro adalah paket produk untuk pengguna, bukan kewajiban membeli paket vendor. Tidak ada API AI atau subscription vendor yang diaktifkan agent. Storage, trafik, email dan hosting tetap menggunakan sumber daya; sebelum memilih/deploy layanan, periksa batas gratis dan izin komersial yang berlaku. Jika batas/kontrol wajib belum dapat dipenuhi tanpa biaya, catat blocked dan sampaikan, jangan upgrade otomatis atau melemahkan keamanan. Lihat [anggaran operasi](../specs/operating-budget.md).
