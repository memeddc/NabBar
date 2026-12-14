# Nabung Bareng

Nabung Bareng (Vow) is a savings PWA for couples. The Phase 00 home page demonstrates the design tokens and the offline experience.

## Local development

Use the Node version in [.node-version](.node-version), pnpm from [package.json](package.json), and Docker for the local Supabase stack.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open `http://localhost:3000` and use the theme button to switch between light and dark. The token page works without secrets or a database connection. Copy [.env.example](.env.example) to `.env.local` when a local integration needs configuration.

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
pnpm test:e2e
```

`pnpm db:types` regenerates `lib/supabase/database.types.ts` from the running local database. The Phase 00 database test checks the local roles and the RLS invariant for public tables. Tenant isolation tests require the application schema.

## PWA acceptance on a Vercel preview

Use a staging Supabase project for any preview configuration that needs Supabase. On the preview, verify that Chrome DevTools → Application reports a valid manifest and an activated service worker.

1. Open the preview on Android Chrome and choose **Install app**. In iOS Safari, use **Share → Add to Home Screen**.
2. Launch each installed app and verify that it opens in standalone mode, with no browser address bar.
3. Wait for service-worker activation, close the app, switch on airplane mode, and launch it again. Expect the offline screen. Restore connectivity and select **Try again**.

The service worker is disabled in development. Use `pnpm build && pnpm start` to exercise it locally. It precaches the offline page and the app's static assets. API requests and other data requests use the network.

Project phases and requirements are in [ai-context](ai-context/README.md).
