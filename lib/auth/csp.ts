export function authCsp(
  nonce: string,
  supabaseUrl: string,
  development: boolean,
  https: boolean,
) {
  const origin = new URL(supabaseUrl).origin;
  const websocket = origin.replace(/^http/, "ws");
  return [
    "default-src 'self'",
    `script-src 'self' 'nonce-${nonce}' 'strict-dynamic'${development ? " 'unsafe-eval'" : ""}`,
    "style-src 'self' 'unsafe-inline'",
    `img-src 'self' blob: data: ${origin}`,
    `connect-src 'self' ${origin} ${websocket}${development ? " ws://127.0.0.1:* ws://localhost:*" : ""}`,
    "font-src 'self'",
    "frame-ancestors 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "object-src 'none'",
    ...(https ? ["upgrade-insecure-requests"] : []),
  ].join("; ");
}
