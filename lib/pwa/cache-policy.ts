const publicFiles = new Set([
  "/en/offline",
  "/id/offline",
  "/icons/icon-192.png",
  "/icons/icon-512.png",
  "/icons/maskable-512.png",
  "/icons/apple-touch-icon.png",
]);

// Only public documents and immutable build assets may enter the precache.
export function isPublicPrecacheUrl(value: string): boolean {
  if (!value.startsWith("/") || value.startsWith("//")) return false;
  const url = new URL(value, "https://pwa.invalid");
  if (url.origin !== "https://pwa.invalid" || url.search || url.hash)
    return false;
  return (
    publicFiles.has(url.pathname) ||
    /^\/_next\/static\/.+\.(?:js|css|woff2?|ttf)$/.test(url.pathname)
  );
}

export function offlinePath(pathname: string): "/en/offline" | "/id/offline" {
  return /^\/id(?:\/|$)/.test(pathname) ? "/id/offline" : "/en/offline";
}

export function canUseOfflineFallback(
  url: URL,
  mode: string,
  origin: string,
): boolean {
  return (
    url.origin === origin &&
    mode === "navigate" &&
    !/^\/(?:en\/|id\/)?(?:api|auth|signup|login|account|access-denied|confirm|check-email|confirmed)(?:\/|$)/.test(
      url.pathname,
    )
  );
}
