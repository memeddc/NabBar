/// <reference lib="webworker" />

import { NetworkOnly, Serwist, type PrecacheEntry } from "serwist";

declare const self: ServiceWorkerGlobalScope & {
  __SW_MANIFEST: (PrecacheEntry | string)[] | undefined;
};

function isAppDocument(url: URL) {
  return (
    url.origin === self.location.origin &&
    url.pathname !== "/api" &&
    !url.pathname.startsWith("/api/")
  );
}

const serwist = new Serwist({
  precacheEntries: self.__SW_MANIFEST,
  precacheOptions: { cleanupOutdatedCaches: true },
  skipWaiting: true,
  clientsClaim: true,
  runtimeCaching: [
    // Documents stay on the network. Only the public offline document is cached.
    {
      matcher: ({ request, url }) =>
        request.mode === "navigate" && isAppDocument(url),
      handler: new NetworkOnly(),
    },
  ],
  fallbacks: {
    entries: [
      {
        url: "/offline",
        matcher: ({ request }) =>
          request.mode === "navigate" && isAppDocument(new URL(request.url)),
      },
    ],
  },
});

serwist.addEventListeners();
