import assert from "node:assert/strict";
import test from "node:test";
import { signupSchema, confirmationSchema } from "../lib/auth/validation.ts";
import { authCsp } from "../lib/auth/csp.ts";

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
