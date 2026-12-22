---
name: money-and-i18n
description: Cara menangani nominal uang (minor unit + currency), format angka/tanggal per locale, dan teks terjemahan next-intl di Nabung Bareng. Pakai setiap kali menampilkan, menerima, atau menghitung uang, dan setiap menulis teks UI.
---

# Money & i18n

## Scope v2.2

Bahasa hadir fase 02. Helper uang/AmountText/AmountInput diperkenalkan fase 08 ketika field penghasilan memakai; buat hanya fungsi yang langsung dikonsumsi. API di bawah adalah target akhir, bukan kewajiban semua helper pada fase 08. allocate baru ditambahkan saat pembagian dibutuhkan; config regional mortgage/inflasi baru pada kalkulator terkait. Tidak membuat data/default semua negara atau modul yang hanya diuji tanpa consumer fitur. Skema uang dan precision tetap wajib sejak nominal pertama.


## Uang
Contoh agar terbayang: Rp 1.500.000 → `{ amountMinor: 1500000n, currency: 'IDR' }`. $15.99 → `{ amountMinor: 1599n, currency: 'USD' }`. Disimpan sebagai bilangan bulat satuan terkecil, sehingga tidak pernah ada 0,1 + 0,2 = 0,30000000000000004.

### API `lib/money`
```ts
type Money = { amountMinor: bigint; currency: string };

fractionDigits(currency): number                 // dari Intl.NumberFormat(...).resolvedOptions().maximumFractionDigits
toMinor(major: string, currency): bigint         // "15.99" → 1599n (parse string, BUKAN parseFloat)
fromMinor(minor: bigint, currency): string       // 1599n → "15.99" (string desimal untuk input)
format(m: Money, locale, opts?): string          // Intl.NumberFormat(locale, { style:'currency', currency })
parseLocaleInput(text, locale, currency): bigint | null  // "1.500.000" (id-ID) / "1,500,000.50" (en-US)
add(a, b) / sub(a, b) / sum(list)                // error bila currency berbeda
allocate(total: bigint, parts: number[]): bigint[] // pembagian dengan sisa ke indeks 0 (deterministik)
percent(part, whole): number                     // untuk progress (boleh float, hanya tampilan)
```
- Supabase mengembalikan `bigint` sebagai string/number → selalu konversi dengan `BigInt(row.amount_minor)` di lapisan data.
- Saat mengirim ke Supabase: `amountMinor.toString()`.
- Rumus yang butuh desimal (bunga KPR) boleh memakai number di dalam `lib/finance`, tapi hasil akhirnya dibulatkan ke minor unit dengan `Math.round` di satu tempat dan diuji.
- Komponen tampilan: SELALU `<AmountText money={...} />`, tidak pernah format manual.

### Tes wajib `lib/money`
`toMinor('0.1')+toMinor('0.2') == toMinor('0.3')` (USD), IDR tanpa desimal, JPY tanpa desimal, BHD 3 desimal, parse "1.500.000" di id-ID = 1500000, parse "1,500,000.50" di en-US = 150000050, allocate(100001n,[50,50]) = [50001n,50000n].

## i18n (next-intl)
- File: `messages/en.json` (sumber utama & fallback), `messages/id.json`.
- Kunci: `domain.halaman.elemen` — contoh `transactions.form.amountLabel`, `notifications.reminder_snapshot.v1.title`.
- Server component: `getTranslations('transactions')`; client: `useTranslations('transactions')`.
- Plural & variabel pakai ICU: `"{count, plural, =0 {Belum ada setoran} one {# setoran} other {# setoran}}"`.
- Tanggal: `useFormatter().dateTime(date, { dateStyle: 'medium' })` atau `Intl.DateTimeFormat(locale, { timeZone: profile.timezone })`.
- Pesan error Zod diterjemahkan lewat error map yang memetakan kode Zod → kunci `validation.*`.
- Email Auth Supabase: template en & id di `supabase/templates/`, pilih berdasarkan `profiles.locale` (atau metadata user saat signup).
- Script `pnpm i18n:check` membandingkan kunci en vs id; CI gagal bila ada kunci hilang.

## Default regional
`config/regional/{country}.ts` (mis. `id.ts`, `us.ts`, `default.ts`):
```ts
export default {
  currency: 'IDR',
  dti: { safe: 0.30, warning: 0.40 },
  inflationPct: 3.0,
  mortgage: { fixedRatePct: 6.5, fixedYears: 3, floatingRatePct: 11, provisionPct: 1 },
  savingsGroupTemplates: ['house', 'car', 'emergency', 'wedding', 'travel'],
} satisfies RegionalConfig;
```
Angka default hanya titik awal; selalu bisa diubah user dan tampil label "asumsi".
