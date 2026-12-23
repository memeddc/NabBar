const loopbackHosts = new Set(["localhost", "127.0.0.1", "[::1]"]);

// Normalize local page navigation before a form is filled. POST authorization
// still requires the exact configured Origin; aliases never gain API access.
export function canonicalAuthUrl(
  requestUrl: string,
  appUrl: string,
  requestHost?: string | null,
): URL | null {
  const incoming = new URL(requestUrl);
  // NextURL normalizes loopback hostnames; HTTP Host retains the actual origin.
  if (requestHost) incoming.host = requestHost;
  const target = new URL(appUrl);
  if (
    incoming.origin === target.origin ||
    !loopbackHosts.has(incoming.hostname) ||
    !loopbackHosts.has(target.hostname) ||
    incoming.protocol !== target.protocol ||
    incoming.port !== target.port
  )
    return null;

  target.pathname = incoming.pathname;
  target.search = incoming.search;
  return target;
}
