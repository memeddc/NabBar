import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";
import { NextRequest, NextResponse } from "next/server";
import { authCsp } from "./lib/auth/csp";
import { getSupabaseConfig } from "./lib/supabase/config";

const localize = createMiddleware(routing);

export default function proxy(request: NextRequest) {
  const path = request.nextUrl.pathname;
  const api = path.startsWith("/api/auth/");
  const auth =
    api ||
    /^\/(?:en|id)\/(?:signup|confirm|check-email|confirmed)\/?$/.test(path);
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
  const forwarded = new NextRequest(request, { headers: incoming });
  const response = api
    ? NextResponse.next({ request: { headers: incoming } })
    : localize(forwarded);
  response.headers.set("Content-Security-Policy", csp);
  response.headers.set("Cache-Control", "private, no-store, max-age=0");
  response.headers.set("Referrer-Policy", "no-referrer");
  response.headers.set("X-Robots-Tag", "noindex, nofollow");
  return response;
}

export const config = {
  matcher: ["/((?!api|_next|_vercel|icons|.*\\..*).*)", "/api/auth/:path*"],
};
