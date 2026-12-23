import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";
import { NextRequest, NextResponse } from "next/server";
import type { CookieOptions } from "@supabase/ssr";
import { authCsp } from "./lib/auth/csp";
import { canonicalAuthUrl } from "./lib/auth/canonical-url";
import { readAccountAccess } from "./lib/auth/access";
import { createCookieClient } from "./lib/supabase/cookie-client";
import { getSupabaseConfig } from "./lib/supabase/config";

const localize = createMiddleware(routing);

export default async function proxy(request: NextRequest) {
  const path = request.nextUrl.pathname;
  const api = path.startsWith("/api/auth/");
  const account = path.match(/^\/(en|id)\/account\/?$/);
  const auth =
    api ||
    account ||
    /^\/(?:en|id)\/(?:signup|login|confirm|check-email|confirmed|access-denied)\/?$/.test(
      path,
    );
  if (!auth) return localize(request);

  const config = getSupabaseConfig();
  const nonce = Buffer.from(
    crypto.getRandomValues(new Uint8Array(16)),
  ).toString("base64");
  const csp = authCsp(
    nonce,
    config.url,
    process.env.NODE_ENV === "development",
    config.appUrl.startsWith("https:"),
  );
  const incoming = new Headers(request.headers);
  incoming.set("x-nonce", nonce);
  incoming.set("Content-Security-Policy", csp);
  if (!api) incoming.set("x-auth-url", request.nextUrl.href);

  const changed = new Map<string, { value: string; options: CookieOptions }>();
  let destination: string | undefined;
  // Canonical redirects happen in RSC before reading cookies on a local alias.
  if (
    account &&
    !canonicalAuthUrl(request.nextUrl.href, config.appUrl, incoming.get("host"))
  ) {
    const client = createCookieClient({
      getAll: () => request.cookies.getAll(),
      setAll(items) {
        for (const { name, value, options } of items) {
          request.cookies.set(name, value);
          changed.set(name, { value, options });
        }
      },
    });
    const access = await readAccountAccess(client);
    if (access.status !== "allowed") {
      await client.auth.signOut({ scope: "local" });
      destination = `/${account[1]}/${access.status === "denied" ? "access-denied" : "login"}`;
    }
    // RSC must see the refreshed token, as must the browser on its next request.
    incoming.set("cookie", request.cookies.toString());
  }
  const forwarded = new NextRequest(request, { headers: incoming });
  const response = destination
    ? NextResponse.redirect(new URL(destination, config.appUrl))
    : api
      ? NextResponse.next({ request: { headers: incoming } })
      : localize(forwarded);
  for (const [name, { value, options }] of changed)
    response.cookies.set(name, value, options);
  response.headers.set("Content-Security-Policy", csp);
  response.headers.set(
    "Cache-Control",
    "private, no-cache, no-store, must-revalidate, max-age=0",
  );
  response.headers.set("Pragma", "no-cache");
  response.headers.set("Expires", "0");
  response.headers.set("Referrer-Policy", "no-referrer");
  response.headers.set("X-Robots-Tag", "noindex, nofollow");
  return response;
}

export const config = {
  matcher: ["/((?!api|_next|_vercel|icons|.*\\..*).*)", "/api/auth/:path*"],
};
