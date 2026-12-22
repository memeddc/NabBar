import {
  NetworkOnly,
  Serwist,
  type PrecacheEntry,
  type SerwistGlobalConfig,
} from "serwist";
import {
  canUseOfflineFallback,
  isPublicPrecacheUrl,
  offlinePath,
} from "../lib/pwa/cache-policy";

declare global {
  interface WorkerGlobalScope extends SerwistGlobalConfig {
    __SW_MANIFEST: (PrecacheEntry | string)[] | undefined;
  }
}
declare const self: ServiceWorkerGlobalScope;

const serwist = new Serwist({
  cacheId: "nabung-bareng",
  precacheEntries: (self.__SW_MANIFEST ?? []).filter((entry) =>
    isPublicPrecacheUrl(typeof entry === "string" ? entry : entry.url),
  ),
  skipWaiting: true,
  clientsClaim: true,
  navigationPreload: true,
  // No runtime response cache: data, RSC, API, auth, and cross-origin requests use the network.
  runtimeCaching: [
    {
      matcher: ({ request, url }) =>
        canUseOfflineFallback(url, request.mode, self.location.origin),
      handler: new NetworkOnly(),
    },
  ],
  fallbacks: {
    entries: ["/en/offline", "/id/offline"].map((url) => ({
      url,
      matcher: ({ request }) =>
        offlinePath(new URL(request.url).pathname) === url,
    })),
  },
});

serwist.addEventListeners();
