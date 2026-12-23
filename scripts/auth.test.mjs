import assert from "node:assert/strict";
import test from "node:test";
import {
  signupSchema,
  confirmationSchema,
  loginSchema,
  logoutSchema,
} from "../lib/auth/validation.ts";
import { authCookieOptions } from "../lib/auth/cookie-options.ts";
import { authCsp } from "../lib/auth/csp.ts";
import { canonicalAuthUrl } from "../lib/auth/canonical-url.ts";

test("local auth page aliases redirect to the configured origin, preserving route and query", () => {
  const url = canonicalAuthUrl(
    "http://localhost:3000/id/signup?from=test",
    "http://127.0.0.1:3000",
  );
  assert.equal(url?.href, "http://127.0.0.1:3000/id/signup?from=test");
  assert.equal(
    canonicalAuthUrl(
      "http://127.0.0.1:3000/en/confirm",
      "http://127.0.0.1:3000",
    ),
    null,
  );
  assert.equal(
    canonicalAuthUrl(
      "http://localhost:3000/id/signup",
      "http://127.0.0.1:3000",
      "127.0.0.1:3000",
    ),
    null,
    "NextURL normalization does not create a redirect loop",
  );
  assert.equal(
    canonicalAuthUrl(
      "http://localhost:3000/id/signup",
      "http://127.0.0.1:3000",
      "untrusted.example",
    ),
    null,
  );
});

test("canonical navigation never accepts another origin, port or protocol as a local alias", () => {
  for (const incoming of [
    "https://untrusted.test/id/signup",
    "http://localhost.evil.test:3000/id/signup",
    "http://localhost:3107/id/signup",
    "https://localhost:3000/id/signup",
  ])
    assert.equal(canonicalAuthUrl(incoming, "http://127.0.0.1:3000"), null);
  assert.equal(
    canonicalAuthUrl(
      "http://localhost:3000/id/signup",
      "https://app.example.test",
    ),
    null,
  );
  assert.equal(
    canonicalAuthUrl(
      "http://localhost:3000//untrusted.test",
      "http://127.0.0.1:3000",
    )?.origin,
    "http://127.0.0.1:3000",
  );
});

test("signup rejects short/oversized passwords, invalid email/locale and extra fields", () => {
  const valid = {
    locale: "id",
    email: "fixture@example.test",
    password: "long-enough-fixture",
  };
  assert.ok(signupSchema.safeParse(valid).success);
  for (const change of [
    { password: "short" },
    { password: "a".repeat(129) },
    { email: "invalid" },
    { locale: "fr" },
    { is_blocked: false },
    { user_id: "forged" },
  ])
    assert.equal(
      signupSchema.safeParse({ ...valid, ...change }).success,
      false,
    );
});

test("confirmation accepts only token hash and locale, with no redirect/type overrides", () => {
  const valid = { locale: "en", tokenHash: "a".repeat(56) };
  assert.ok(confirmationSchema.safeParse(valid).success);
  assert.ok(
    confirmationSchema.safeParse({
      locale: "id",
      tokenHash: "pkce_" + "a".repeat(56),
    }).success,
  );
  for (const change of [
    { tokenHash: "bad" },
    { type: "recovery" },
    { next: "https://evil.test" },
  ])
    assert.equal(
      confirmationSchema.safeParse({ ...valid, ...change }).success,
      false,
    );
});

test("login and logout reject redirect overrides, user IDs and extra input", () => {
  const credentials = {
    locale: "id",
    email: "fixture@example.test",
    password: "long-enough-fixture",
  };
  assert.ok(loginSchema.safeParse(credentials).success);
  assert.ok(logoutSchema.safeParse({ locale: "en" }).success);
  for (const extra of [
    { next: "https://untrusted.test" },
    { user_id: "forged" },
    { is_blocked: false },
  ]) {
    assert.equal(
      loginSchema.safeParse({ ...credentials, ...extra }).success,
      false,
    );
    assert.equal(
      logoutSchema.safeParse({ locale: "id", ...extra }).success,
      false,
    );
  }
});

test("session cookies are HttpOnly, SameSite Lax and Secure on HTTPS", () => {
  assert.deepEqual(authCookieOptions("https://app.example.test"), {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    path: "/",
  });
  assert.deepEqual(authCookieOptions("http://127.0.0.1:3000"), {
    httpOnly: true,
    secure: false,
    sameSite: "lax",
    path: "/",
  });
});

test("production CSP uses nonce, denies embedding and limits connections", () => {
  const csp = authCsp(
    "fixture-nonce",
    "https://example.supabase.co",
    false,
    true,
  );
  for (const directive of [
    "'nonce-fixture-nonce'",
    "'strict-dynamic'",
    "frame-ancestors 'none'",
    "form-action 'self'",
    "upgrade-insecure-requests",
  ])
    assert.ok(csp.includes(directive));
  assert.ok(!csp.includes("unsafe-eval"));
  const local = authCsp("fixture", "http://127.0.0.1:54321", true, false);
  assert.ok(!local.includes("upgrade-insecure-requests"));
});
