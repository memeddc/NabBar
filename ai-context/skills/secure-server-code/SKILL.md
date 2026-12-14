---
name: secure-server-code
description: Pola aman untuk server action, route handler, middleware, dan Supabase client di Next.js untuk Nabung Bareng. Pakai setiap kali menulis kode yang berjalan di server.
---

# Secure Server Code

## Supabase client (hanya lewat `lib/supabase/*`)
- `lib/supabase/server.ts` — `createServerClient` dari `@supabase/ssr` dengan cookies Next; URL & key dari `resolveTenant()`.
- `lib/supabase/browser.ts` — client browser (anon key saja).
- `lib/supabase/admin.ts` — service role; baris pertama `import 'server-only'`. Hanya untuk cron, webhook, signed URL export, dan admin setelah `requireAdmin`. Wajib ada komentar alasan di setiap pemakaian.

## Guard (`lib/auth/guard.ts`)
```ts
import 'server-only';

export async function requireUser() {
  const supabase = await createClient();
  const { data: { user }, error } = await supabase.auth.getUser(); // BUKAN getSession()
  if (error || !user) throw new AppError('not_authenticated');
  const { data: profile } = await supabase.from('profiles').select('is_blocked').eq('id', user.id).single();
  if (profile?.is_blocked) throw new AppError('account_blocked');
  return { supabase, user };
}

export async function requireMember(workspaceId: string, roles?: MemberRole[]) {
  const ctx = await requireUser();
  const { data } = await ctx.supabase.from('workspace_members')
    .select('role').eq('workspace_id', workspaceId).eq('user_id', ctx.user.id).maybeSingle();
  if (!data || (roles && !roles.includes(data.role))) throw new AppError('forbidden');
  return { ...ctx, role: data.role as MemberRole };
}

export async function requireAdmin() { /* cek platform_admins + MFA aal2 */ }
```

## Template server action
```ts
'use server';
import 'server-only';

const Input = z.object({
  workspaceId: z.string().uuid(),
  bankAccountId: z.string().uuid(),
  groupId: z.string().uuid(),
  type: z.enum(['deposit', 'withdrawal']),
  amountMinor: z.coerce.bigint().positive(),
  txnDate: z.string().date(),
  note: z.string().max(280).optional(),
  proofPath: z.string().max(300).optional(),
}).strict();

export async function createTransaction(raw: unknown): Promise<Result<{ id: string }>> {
  return action(async () => {
    const input = Input.parse(raw);                                    // 1. validasi
    const { supabase } = await requireMember(input.workspaceId, ['owner', 'partner']); // 2. otorisasi
    await rateLimit(supabase, 'write', 60, 60);                         // 3. rate limit
    if (input.proofPath) assertOwnPath(input.proofPath, input.workspaceId); // 4. cek path milik sendiri
    const { data, error } = await supabase.from('transactions').insert({  // 5. kerja (RLS tetap aktif)
      workspace_id: input.workspaceId, bank_account_id: input.bankAccountId, group_id: input.groupId,
      type: input.type, amount_minor: input.amountMinor.toString(), txn_date: input.txnDate,
      note: input.note, proof_path: input.proofPath, source: input.proofPath ? 'ocr' : 'manual',
    }).select('id').single();
    if (error) throw mapDbError(error);
    revalidatePath(`/[locale]/(app)`, 'layout');
    return { id: data.id };
  });
}
```
`action()` membungkus try/catch: `AppError` → `{ ok:false, error:{ code, messageKey } }`; error lain → log (tanpa PII) + `{ ok:false, error:{ code:'internal' } }`.
Jangan pernah mengirim `error.message` dari Postgres ke client.

## Route handler
- Mulai dengan cek `Origin` untuk POST/PUT/DELETE:
  ```ts
  if (!isAllowedOrigin(req.headers.get('origin'))) return new Response(null, { status: 403 });
  ```
- Cron/webhook: `Authorization: Bearer ${CRON_SECRET}` dibandingkan dengan `crypto.timingSafeEqual`.
- Set `export const runtime = 'nodejs'` untuk handler yang memakai `web-push`/`exceljs`.
- Batasi ukuran body (`req.headers.get('content-length')`).

## Middleware
- Refresh sesi Supabase (pola resmi `@supabase/ssr`).
- Route `(app)` & `admin` wajib login; `admin` juga cek admin di layout server.
- Pasang CSP nonce (lihat `specs/security.md`).
- Routing locale `next-intl`.

## Hal yang dilarang
- `getSession()` untuk keputusan otorisasi di server.
- Mengambil `workspaceId` dari cookie/klien tanpa `requireMember`.
- `select('*')` ke client untuk tabel yang punya kolom sensitif (`ocr_raw`) — pilih kolom eksplisit.
- Menyimpan secret di `NEXT_PUBLIC_*`.
- `console.log` objek user/transaksi di produksi.
