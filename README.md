# Nabung Bareng

Nabung Bareng (Vow) is a savings PWA for couples. The home page demonstrates the design tokens and the offline experience. Email authentication is available in English and Bahasa Indonesia.

## Local development

Use the Node version in [.node-version](.node-version), pnpm from [package.json](package.json), and Docker for the local Supabase stack.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open `http://127.0.0.1:3000`. The home page works without a database connection. Use the theme and language controls to switch appearance and language.

For account flows, run `pnpm exec supabase start` and copy [.env.example](.env.example) to `.env.local`. Set `NEXT_PUBLIC_APP_URL=http://127.0.0.1:3000` and use the local API URL and public key from Supabase for `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`. The other services can stay unconfigured for this workflow.

1. Open `/en/register` or `/id/register` and submit a new email and password.
2. Open the local Mailpit inbox at `http://127.0.0.1:54324`, follow the verification link, and select **Verify email**.
3. Log in, then log out from the account page. Use **Forgot password?** to receive a reset link and set a new password.

Set `SECURITY_CONTACT_EMAIL` to the approved public reporting address to serve `/.well-known/security.txt`. When configuring hosted auth later, set the HTTPS app origin, allowlist both localized callback URLs, and install the confirmation and recovery templates from [supabase/templates](supabase/templates).

## Checks

```sh
pnpm typecheck
pnpm lint
pnpm test
pnpm exec supabase start
pnpm test:rls
pnpm exec supabase db lint --local --fail-on warning
pnpm i18n:check
pnpm build
pnpm audit --prod --audit-level=high
pnpm exec playwright install chromium
pnpm test:e2e:auth
```

`pnpm test:e2e:auth` uses the local Supabase API and Mailpit. Run `pnpm test:e2e` to run browser checks that can run without Supabase.

`pnpm db:types` regenerates `lib/supabase/database.types.ts` from the running local database. The Phase 00 database test checks the local roles and the RLS invariant for public tables. Tenant isolation tests require the application schema.

## PWA acceptance on a Vercel preview

Use a staging Supabase project for any preview configuration that needs Supabase. On the preview, verify that Chrome DevTools → Application reports a valid manifest and an activated service worker.

1. Open the preview on Android Chrome and choose **Install app**. In iOS Safari, use **Share → Add to Home Screen**.
2. Launch each installed app and verify that it opens in standalone mode, with no browser address bar.
3. Wait for service-worker activation, close the app, switch on airplane mode, and launch it again. Expect the offline screen. Restore connectivity and select **Try again**.

The service worker is disabled in development. Use `pnpm build && pnpm start` to exercise it locally. It precaches the offline page and the app's static assets. API requests and other data requests use the network.

Project phases and requirements are in [ai-context](ai-context/README.md).
