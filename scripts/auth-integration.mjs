import assert from "node:assert/strict";
import { spawn, spawnSync } from "node:child_process";
import { createClient } from "@supabase/supabase-js";

// Disposable local stack only. Never accept a hosted URL or inherited cloud keys.
const cli = spawnSync(
  process.execPath,
  ["node_modules/supabase/dist/supabase.js", "status", "--output", "json"],
  { encoding: "utf8" },
);
assert.equal(cli.status, 0, "Local Supabase must be running");
const local = JSON.parse(cli.stdout);
assert.equal(new URL(local.API_URL).hostname, "127.0.0.1");
assert.equal(new URL(local.API_URL).port, "54321");
const key = local.PUBLISHABLE_KEY;
assert.ok(
  key?.startsWith("sb_publishable_"),
  "Local stack must provide modern publishable key",
);
const api = createClient(local.API_URL, key, {
  auth: { persistSession: false, autoRefreshToken: false },
});
const origin = "http://127.0.0.1:3000";
const env = Object.fromEntries(
  Object.entries(process.env).filter(
    ([k]) => !/SUPABASE|DATABASE_URL|^PG/.test(k),
  ),
);
Object.assign(env, {
  NEXT_PUBLIC_SUPABASE_URL: local.API_URL,
  NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: key,
  NEXT_PUBLIC_APP_URL: origin,
  NEXT_TELEMETRY_DISABLED: "1",
});
const server = spawn(
  process.execPath,
  ["node_modules/next/dist/bin/next", "start", "--hostname", "127.0.0.1"],
  { env, stdio: "ignore" },
);
async function post(path, body, source = origin) {
  return fetch(origin + path, {
    method: "POST",
    headers: { "Content-Type": "application/json", Origin: source },
    body: JSON.stringify(body),
  });
}
async function mailbox() {
  const response = await fetch("http://127.0.0.1:54324/api/v1/messages");
  assert.ok(response.ok, "Local test mailbox available");
  return response.json();
}
try {
  let ready = false;
  for (let i = 0; i < 60; i++) {
    try {
      ready = (await fetch(origin + "/en")).ok;
    } catch {
      /* startup may not have bound port yet */
    }
    if (ready) break;
    await new Promise((resolve) => setTimeout(resolve, 500));
  }
  assert.ok(ready, "Production app ready");
  const aliasPage = await fetch("http://localhost:3000/id/signup", {
    redirect: "manual",
  });
  assert.equal(
    aliasPage.status,
    307,
    "Local auth alias canonicalizes before form entry",
  );
  assert.equal(aliasPage.headers.get("location"), origin + "/id/signup");
  for (const locale of ["en", "id"]) {
    const markup = await (await fetch(`${origin}/${locale}/signup`)).text();
    const form = markup.match(/<form[^>]*>/i)?.[0] ?? "";
    assert.match(
      form,
      /method="post"/i,
      "Form never submits a password through a GET URL before hydration",
    );
    assert.match(form, /action="\/api\/auth\/signup"/i);
  }
  for (const path of ["/api/auth/signup", "/api/auth/confirm"]) {
    const rejected = await post(path, {}, "http://localhost:3000");
    assert.equal(rejected.status, 403, "Alias never gains POST access");
    assert.equal(
      (await rejected.json()).code,
      "requestRejected",
      "Origin failures do not blame passwords",
    );
  }
  assert.equal(
    (await post("/api/auth/signup", {}, "https://untrusted.example")).status,
    403,
  );
  assert.equal(
    (
      await post("/api/auth/signup", {
        locale: "en",
        email: "bad",
        password: "short",
      })
    ).status,
    400,
  );
  assert.equal(
    (
      await post("/api/auth/signup", {
        locale: "en",
        email: "x@example.test",
        password: "long-fixture-password",
        is_blocked: false,
      })
    ).status,
    400,
  );
  assert.equal((await fetch(origin + "/api/auth/confirm")).status, 405);
  assert.equal(
    (
      await post("/api/auth/confirm", {
        locale: "en",
        tokenHash: "a".repeat(56),
      })
    ).status,
    400,
  );

  for (const locale of ["en", "id"]) {
    const email = `phase05-${locale}-${Date.now()}@example.test`;
    const password = "unique-local-fixture-password";
    const signup = await post("/api/auth/signup", { locale, email, password });
    assert.equal(signup.status, 200, "Signup accepted");
    assert.equal((await signup.json()).code, "checkEmail");
    assert.ok(
      (await api.auth.signInWithPassword({ email, password })).error,
      "Unconfirmed account cannot sign in",
    );

    let message;
    for (let attempt = 0; attempt < 30; attempt++) {
      const box = await mailbox();
      message = box.messages?.find((m) =>
        m.To?.some((t) => t.Address === email),
      );
      if (message) break;
      await new Promise((resolve) => setTimeout(resolve, 500));
    }
    assert.ok(message, "Real confirmation email delivered to local SMTP");
    const detail = await (
      await fetch(
        `http://127.0.0.1:54324/api/v1/message/${encodeURIComponent(message.ID)}`,
      )
    ).json();
    const html = detail.HTML;
    assert.ok(
      html.includes(
        locale === "id" ? "Konfirmasi email Anda" : "Confirm your email",
      ),
      "Localized email",
    );
    const link = html.match(
      /href="([^"]+\/confirm#token_hash=(?:pkce_)?[a-f0-9]+)"/i,
    )?.[1];
    assert.ok(link, "Email uses app confirmation fragment");
    const url = new URL(link.replaceAll("&amp;", "&"));
    assert.equal(url.origin, origin);
    assert.equal(url.pathname, `/${locale}/confirm`);
    const tokenHash = new URLSearchParams(url.hash.slice(1)).get("token_hash");
    const get = await fetch(url);
    assert.equal(get.status, 200, "Scanner GET is safe");
    const pageHtml = await get.text();
    const nonce = get.headers
      .get("content-security-policy")
      ?.match(/nonce-([^']+)/)?.[1];
    assert.ok(nonce, "Nonce CSP present");
    for (const tag of pageHtml.match(/<script[^>]*>/g) ?? [])
      assert.ok(
        tag.includes(`nonce="${nonce}"`),
        "Rendered scripts carry the response nonce",
      );
    assert.ok(
      get.headers.get("content-security-policy")?.includes("'strict-dynamic'"),
    );
    assert.ok(get.headers.get("cache-control")?.includes("no-store"));
    assert.equal(get.headers.get("referrer-policy"), "no-referrer");
    assert.ok(
      (await api.auth.signInWithPassword({ email, password })).error,
      "GET did not verify account",
    );

    const confirmed = await post("/api/auth/confirm", { locale, tokenHash });
    assert.equal(
      confirmed.status,
      200,
      "Explicit POST verifies account and profile access",
    );
    const cookies = confirmed.headers
      .getSetCookie()
      .filter((v) => v.includes("auth-token"));
    assert.ok(cookies.length > 0, "Session delivered as cookie");
    for (const value of cookies) {
      assert.match(value, /httponly/i);
      assert.match(value, /samesite=lax/i);
    }
    const payload = await confirmed.text();
    assert.ok(
      !payload.includes(tokenHash) &&
        !payload.includes(password) &&
        !payload.includes("access_token"),
      "No credentials in response",
    );
    assert.equal(
      (await post("/api/auth/confirm", { locale, tokenHash })).status,
      400,
      "Token cannot be replayed",
    );
    const { data, error } = await api.auth.signInWithPassword({
      email,
      password,
    });
    assert.equal(error, null);
    const profile = await api
      .from("profiles")
      .select("id,locale,is_blocked")
      .eq("id", data.user.id)
      .single();
    assert.equal(profile.error, null);
    assert.equal(profile.data.locale, locale);
    assert.equal(profile.data.is_blocked, false);
    const denied = await api
      .from("profiles")
      .update({ is_blocked: true })
      .eq("id", data.user.id);
    assert.ok(denied.error, "API cannot mutate blocked flag");
    await api.auth.signOut({ scope: "local" });
    console.log(
      `PASS: ${locale} real SMTP signup, scanner GET, confirmation POST, cookies, replay and profile permissions`,
    );
  }
  console.log(
    "PASS: invalid input, mass assignment and cross-origin requests rejected",
  );
} finally {
  server.kill("SIGTERM");
}
