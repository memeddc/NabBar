import { randomBytes } from "node:crypto";
import { type CookieOptions } from "@supabase/ssr";
import createIntlMiddleware from "next-intl/middleware";
import { NextRequest, NextResponse } from "next/server";
import { routing } from "@/i18n/routing";
import { createRequestClient, sessionCookieName } from "@/lib/supabase/server";
import { contentSecurityPolicy } from "@/lib/security/headers";

const localize = createIntlMiddleware(routing);

export async function proxy(request: NextRequest) {
  const nonce = randomBytes(16).toString("base64");
  const csp = contentSecurityPolicy(nonce, request.nextUrl);
  request.headers.set("x-nonce", nonce);
  request.headers.set("content-security-policy", csp);

  const route = request.nextUrl.pathname.match(
    /^\/(en|id)\/(dashboard|admin)(?:\/|$)/,
  );
  const updates: { name: string; value: string; options: CookieOptions }[] = [];
  let response: NextResponse | undefined;

  if (
    route ||
    request.cookies
      .getAll()
      .some(
        ({ name }) =>
          name === sessionCookieName ||
          name.startsWith(`${sessionCookieName}.`),
      )
  ) {
    const supabase = createRequestClient({
      getAll: () => request.cookies.getAll(),
      setAll: (cookies) => {
        for (const cookie of cookies) {
          request.cookies.set(cookie.name, cookie.value);
          updates.push(cookie);
        }
      },
    });
    const user = supabase ? (await supabase.auth.getUser()).data.user : null;

    if (route && !user?.email_confirmed_at) {
      const destination = user ? "verify-email" : "login";
      response = NextResponse.redirect(
        new URL(`/${route[1]}/${destination}`, request.url),
      );
    }
  }

  response ??= localize(request);
  for (const { name, value, options } of updates)
    response.cookies.set(name, value, options);
  response.headers.set("Content-Security-Policy", csp);
  response.headers.set("Cache-Control", "private, no-store");
  if (/\/(callback|reset-password)\/?$/.test(request.nextUrl.pathname)) {
    response.headers.set("Referrer-Policy", "no-referrer");
  }
  return response;
}

export const config = {
  matcher: [
    "/",
    "/(en|id)/:path*",
    "/((?!api|offline|_next|_vercel|.*\\..*).*)",
  ],
};
