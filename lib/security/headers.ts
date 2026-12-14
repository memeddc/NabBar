import "server-only";

import { resolveTenant } from "@/lib/tenant";

export function contentSecurityPolicy(nonce: string, requestUrl: URL) {
  const supabaseUrl = resolveTenant().supabaseUrl;
  const supabase = supabaseUrl ? new URL(supabaseUrl) : undefined;
  const dev = process.env.NODE_ENV === "development";
  const ws = supabase
    ? `${supabase.protocol === "https:" ? "wss" : "ws"}://${supabase.host}`
    : "";
  return [
    "default-src 'self'",
    `script-src 'self' 'nonce-${nonce}' 'strict-dynamic'${dev ? " 'unsafe-eval'" : ""}`,
    "style-src 'self' 'unsafe-inline'",
    ["img-src 'self' blob: data:", supabase?.origin].filter(Boolean).join(" "),
    ["connect-src 'self'", supabase?.origin, ws, dev ? "ws: wss:" : ""]
      .filter(Boolean)
      .join(" "),
    "font-src 'self'",
    "frame-ancestors 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "object-src 'none'",
    requestUrl.protocol === "https:" ? "upgrade-insecure-requests" : "",
  ]
    .filter(Boolean)
    .join("; ");
}
