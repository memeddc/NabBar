\# Nabung Bareng



\## Mulai setiap tugas



Baca `ai-context/README.md`, lalu `ai-context/memory/MEMORY.md` sebelum mengubah kode.



Jika tugas menunjuk sebuah fase, baca `ai-context/phases/00-overview.md` untuk

Definition of Done umum dan `ai-context/phases/phase-XX.md` untuk lingkup dan

kriteria penerimaan fase. Lanjutkan ke bagian PRD, spesifikasi, dan skill yang

dirujuk oleh fase tersebut. Untuk tugas di luar fase, baca dokumen yang relevan

dengan perubahan yang diminta.



Gunakan daftar di `ai-context/memory/MEMORY.md` untuk memilih skill, lalu buka

instruksinya langsung di `ai-context/skills/`.



\## Sumber kebenaran proyek



\- `ai-context/prd/PRD.md` menetapkan kebutuhan produk dan lingkup fitur.

\- `ai-context/specs/` menetapkan desain teknis dan perilaku yang diharapkan.

\- Jika kode berbeda dari spesifikasi, ikuti spesifikasi. Minta konfirmasi jika

&#x20; spesifikasi ambigu atau perubahan membutuhkan penyimpangan.

\- Kerjakan fitur di bagian \*Backlog (belum dikonfirmasi)\* hanya setelah fitur

&#x20; tersebut dipindahkan ke lingkup aktif.

\- Perbarui PRD melalui pull request saat kebutuhan produk berubah. Perbarui

&#x20; spesifikasi melalui pull request saat desain teknis berubah.



\## Keamanan



Jangan melonggarkan Row Level Security (RLS), kebijakan storage, atau kontrol

di `ai-context/specs/security.md` tanpa persetujuan eksplisit dari Toto.



\## Pengerjaan fase



Kerjakan satu fase per sesi, branch, dan pull request. Verifikasi kriteria

penerimaan fase dan Definition of Done umum, laporkan hasilnya, lalu berhenti.

Gunakan skill `security-review` saat meninjau pull request fase sebelum merge.

Lanjutkan ke fase berikutnya setelah pull request fase tersebut di-merge.



\## Catatan setelah tugas



\- Perbarui `ai-context/memory/progress.md` dengan hasil tugas dan status fase

&#x20; jika relevan.

\- Catat keputusan arsitektur baru di `ai-context/memory/decisions.md`.

\- Catat gotcha baru di bagian \*\*Gotchas\*\* di `ai-context/memory/MEMORY.md`.

