import assert from "node:assert/strict";
import test from "node:test";
import {
  canUseOfflineFallback,
  isPublicPrecacheUrl,
  offlinePath,
} from "../lib/pwa/cache-policy.ts";

test("precache allows only offline pages, project icons, and immutable static build assets", () => {
  for (const url of [
    "/en/offline",
    "/id/offline",
    "/icons/icon-192.png",
    "/icons/icon-512.png",
    "/icons/maskable-512.png",
    "/icons/apple-touch-icon.png",
    "/_next/static/chunks/app/%5Blocale%5D/page-a1.js",
    "/_next/static/css/main.css",
    "/_next/static/media/font.woff2",
    "/_next/static/media/font.ttf",
  ])
    assert.equal(isPublicPrecacheUrl(url), true, url);
});

test("precache rejects application documents, auth, API, data, arbitrary public files and external URLs", () => {
  for (const url of [
    "/",
    "/en",
    "/id",
    "/id/dashboard",
    "/en/auth/callback",
    "/api/transactions",
    "/auth/v1/token",
    "/storage/v1/object/private/proof.png",
    "/_next/data/build/id.json",
    "/_next/static/chunks/page.js.map",
    "/_next/static/private.json",
    "/manifest.webmanifest",
    "/test-harness.html",
    "/icons/unknown.png",
    "/id/offline?token=private",
    "/en/offline#fragment",
    "https://other.test/_next/static/a.js",
    "//other.test/_next/static/a.js",
    "/\\other.test/_next/static/a.js",
  ])
    assert.equal(isPublicPrecacheUrl(url), false, url);
});

test("offline locale selection respects complete path segments", () => {
  for (const value of ["/id", "/id/", "/id/goals"])
    assert.equal(offlinePath(value), "/id/offline");
  for (const value of ["/en", "/", "/fr", "/identity", "/id-ID"])
    assert.equal(offlinePath(value), "/en/offline");
});

test("only same-origin document navigation receives a fallback; API/auth/RSC never do", () => {
  const origin = "https://nabung.test";
  assert.equal(
    canUseOfflineFallback(new URL("/id/goals", origin), "navigate", origin),
    true,
  );
  for (const path of [
    "/api/transactions",
    "/auth/callback",
    "/en/api/data",
    "/id/auth/callback",
    "/en/signup",
    "/id/login",
    "/en/account",
    "/id/access-denied",
    "/id/confirm",
    "/id/check-email",
    "/en/confirmed",
  ]) {
    assert.equal(
      canUseOfflineFallback(new URL(path, origin), "navigate", origin),
      false,
      path,
    );
  }
  for (const mode of ["cors", "same-origin", "no-cors"]) {
    assert.equal(
      canUseOfflineFallback(new URL("/id/goals", origin), mode, origin),
      false,
      mode,
    );
  }
  assert.equal(
    canUseOfflineFallback(
      new URL("https://external.test/id"),
      "navigate",
      origin,
    ),
    false,
  );
});
