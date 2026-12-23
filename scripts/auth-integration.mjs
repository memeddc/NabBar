import assert from "node:assert/strict";
import { spawn, spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { createClient } from "@supabase/supabase-js";
import { chromium } from "playwright";
import { isPublicPrecacheUrl } from "../lib/pwa/cache-policy.ts";
import { assertLocalConfig, localEnvironment } from "./db-local.mjs";

// Disposable local stack only. Never accept a hosted URL or inherited cloud keys.
assertLocalConfig(
  JSON.parse(
    readFileSync(new URL("../supabase/config.json", import.meta.url), "utf8"),
  ),
);
const localEnv = localEnvironment(process.env);
const cli = spawnSync(
  process.execPath,
  ["node_modules/supabase/dist/supabase.js", "status", "--output", "json"],
  { encoding: "utf8", env: localEnv, windowsHide: true },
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
// Administrative credentials are confined to this disposable loopback fixture.
// Never pass them into the application process or use them against hosted data.
const fixtureAdmin = createClient(
  local.API_URL,
  local.SECRET_KEY ?? local.SERVICE_ROLE_KEY,
  {
    auth: { persistSession: false, autoRefreshToken: false },
  },
);
const fixtureIds = [];
let browser;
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

async function browserPost(context, path, body) {
  return context.request.post(origin + path, {
    headers: { Origin: origin },
    data: body,
  });
}

async function expectLoginFailure(credentials) {
  const response = await post("/api/auth/login", credentials);
  assert.equal(response.status, 400);
  assert.deepEqual(await response.json(), { code: "loginFailed" });
}

async function sessionCookies(context) {
  return (await context.cookies()).filter((cookie) =>
    /-auth-token(?:\.\d+)?$/.test(cookie.name),
  );
}

async function cookieSession(context) {
  const serialized = (await sessionCookies(context))
    .sort((a, b) => a.name.localeCompare(b.name, "en", { numeric: true }))
    .map((cookie) => cookie.value)
    .join("");
  assert.ok(serialized.startsWith("base64-"), "Expected SSR session encoding");
  return JSON.parse(
    Buffer.from(serialized.slice(7), "base64url").toString("utf8"),
  );
}

function mutateFixtureProfile(id, operation) {
  assert.ok(
    fixtureIds.includes(id) &&
      /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(id),
    "Only accounts created by this test may be changed",
  );
  const statements = {
    block: `update public.profiles set is_blocked = true where id = '${id}' returning 1`,
    unblock: `update public.profiles set is_blocked = false where id = '${id}' returning 1`,
    remove: `delete from public.profiles where id = '${id}' returning 1`,
  };
  assert.ok(Object.hasOwn(statements, operation));
  // Fixture preparation uses the fixed local Docker socket/container and local
  // Postgres socket. Do not broaden service_role grants just to prepare tests.
  const result = spawnSync(
    "docker",
    [
      "exec",
      "supabase_db_nabung-bareng-local",
      "psql",
      "-X",
      "-U",
      "postgres",
      "-d",
      "postgres",
      "-h",
      "/var/run/postgresql",
      "-v",
      "ON_ERROR_STOP=1",
      "-t",
      "-A",
      "-c",
      `with changed as (${statements[operation]}) select count(*) from changed;`,
    ],
    {
      env: localEnv,
      encoding: "utf8",
      timeout: 15000,
      windowsHide: true,
    },
  );
  assert.equal(result.status, 0, "Local fixture SQL must succeed");
  assert.equal(
    result.stdout.trim(),
    "1",
    "Exactly one owned local fixture changed",
  );
}

async function verifyAccountFlow({ locale, email, password, id }) {
  const context = await browser.newContext({
    viewport: { width: locale === "id" ? 360 : 1280, height: 800 },
  });
  const otherDevice = await browser.newContext();
  try {
    const page = await context.newPage();
    const errors = [];
    page.on("pageerror", () => errors.push("browser runtime error"));
    await page.goto(origin + `/${locale}`);
    const appearance = locale === "id" ? "dark" : "light";
    await page.evaluate(
      (value) => localStorage.setItem("nabung-bareng-theme", value),
      appearance,
    );
    await page.goto(`http://localhost:3000/${locale}/login`);
    assert.equal(
      page.url(),
      `${origin}/${locale}/login`,
      "Login local alias canonicalizes",
    );
    await page.locator('input[name="email"]').fill(email);
    await page
      .locator('input[name="password"]')
      .fill("incorrect-local-password");
    await page.locator('button[type="submit"]').click();
    await page.getByRole("alert").waitFor();
    await page.locator('input[name="password"]').fill(password);
    await Promise.all([
      page.waitForURL(`${origin}/${locale}/account`),
      page.locator('button[type="submit"]').click(),
    ]);
    assert.ok(
      (await page.locator("main").textContent()).includes(email),
      "Real login renders the authorized account",
    );
    await page.locator(`html.${appearance}`).waitFor();
    const cookies = await sessionCookies(context);
    assert.ok(cookies.length > 0, "Browser received session cookies");
    assert.ok(
      cookies.every((c) => c.httpOnly && c.sameSite === "Lax" && !c.secure),
      "Loopback uses HttpOnly/SameSite cookies; HTTPS policy is unit tested",
    );
    assert.ok(
      !(await page.evaluate(() => document.cookie)).includes("auth-token"),
      "Browser JS cannot read the session",
    );
    assert.ok(
      await page.evaluate(() =>
        Object.keys(localStorage).every(
          (name) => !/supabase|auth-token/.test(name),
        ),
      ),
      "No persistent browser SDK session",
    );
    const cachedUrls = await page.evaluate(async () => {
      const requests = (
        await Promise.all(
          (await caches.keys()).map(async (name) =>
            (await caches.open(name)).keys(),
          ),
        )
      ).flat();
      return requests.map((request) => request.url);
    });
    assert.ok(
      cachedUrls.every((value) => isPublicPrecacheUrl(new URL(value).pathname)),
      "Cache Storage contains only approved public precache paths, including static account JS chunks",
    );
    const reload = await page.reload();
    assert.equal(reload.status(), 200);
    assert.ok(reload.headers()["cache-control"].includes("no-store"));
    assert.ok((await page.locator("main").textContent()).includes(email));
    assert.ok(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      "Account fits the viewport",
    );

    if (locale === "id") {
      const old = await cookieSession(context);
      const remaining = old.expires_at * 1000 - Date.now();
      assert.ok(
        remaining <= 125000 && remaining > -5000,
        "Local JWT expiry must be 120 seconds for real refresh testing",
      );
      await new Promise((resolve) =>
        setTimeout(resolve, Math.max(0, remaining + 2000)),
      );
      const refreshed = await page.reload();
      assert.equal(
        refreshed.status(),
        200,
        "Expired access token is refreshed by proxy",
      );
      assert.ok((await page.locator("main").textContent()).includes(email));
      const renewed = await cookieSession(context);
      assert.ok(
        renewed.expires_at > old.expires_at,
        "Browser receives the renewed expiry",
      );
      assert.ok(
        renewed.refresh_token !== old.refresh_token,
        "Refresh token rotates",
      );
      assert.ok(
        refreshed.headers()["cache-control"].includes("no-store"),
        "Refresh responses remain private",
      );
      console.log(
        "PASS: real expired-token refresh, rotation, RSC propagation and browser cookie persistence",
      );
    }

    const otherLogin = await browserPost(otherDevice, "/api/auth/login", {
      locale,
      email,
      password,
    });
    assert.equal(otherLogin.status(), 200);
    const toRevoke = await cookieSession(context);
    await Promise.all([
      page.waitForURL(`${origin}/${locale}/login`),
      page.locator('button[type="submit"]').click(),
    ]);
    assert.equal(
      (await sessionCookies(context)).length,
      0,
      "Logout clears this device's auth cookies",
    );
    assert.equal(
      await page.evaluate(() => localStorage.getItem("nabung-bareng-theme")),
      appearance,
      "Logout preserves the non-sensitive preference",
    );
    const revocationProbe = createClient(local.API_URL, key, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
    assert.ok(
      (
        await revocationProbe.auth.refreshSession({
          refresh_token: toRevoke.refresh_token,
        })
      ).error,
      "Logout revokes this refresh session",
    );
    await page.goto(`${origin}/${locale}/account`);
    assert.equal(
      page.url(),
      `${origin}/${locale}/login`,
      "Protected access ends after logout",
    );
    assert.ok(
      !(await page.locator("main").textContent()).includes(email),
      "No old private account state",
    );
    const otherAccount = await otherDevice.request.get(
      `${origin}/${locale}/account`,
    );
    assert.equal(otherAccount.status(), 200);
    assert.ok(
      (await otherAccount.text()).includes(email),
      "Device-local logout leaves another device signed in",
    );

    mutateFixtureProfile(id, "block");
    const deniedData = await api.from("profiles").select("id").eq("id", id);
    assert.equal(deniedData.error, null);
    assert.deepEqual(
      deniedData.data,
      [],
      "RLS immediately hides a blocked profile",
    );
    const blocked = await otherDevice.request.get(
      `${origin}/${locale}/account`,
      { maxRedirects: 0 },
    );
    assert.equal(blocked.status(), 307);
    assert.ok(
      blocked.headers().location.endsWith(`/${locale}/access-denied`),
      "Existing blocked session rejected by the server",
    );
    assert.equal(
      (await sessionCookies(otherDevice)).length,
      0,
      "Blocked session is signed out",
    );
    await expectLoginFailure({ locale, email, password });

    mutateFixtureProfile(id, "unblock");
    assert.equal(
      (
        await browserPost(otherDevice, "/api/auth/login", {
          locale,
          email,
          password,
        })
      ).status(),
      200,
    );
    mutateFixtureProfile(id, "remove");
    const missing = await otherDevice.request.get(
      `${origin}/${locale}/account`,
      { maxRedirects: 0 },
    );
    assert.equal(missing.status(), 307);
    assert.ok(
      missing.headers().location.endsWith(`/${locale}/access-denied`),
      "Missing profile fails closed",
    );
    await expectLoginFailure({ locale, email, password });
    assert.equal(errors.length, 0, "No browser runtime errors");
    console.log(
      `PASS: ${locale} browser login, reload, HttpOnly cookies, logout, device isolation, blocked and missing-profile denial`,
    );
  } finally {
    await context.close();
    await otherDevice.close();
  }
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
  browser = await chromium.launch({ headless: true });
  const invalidSession = await browser.newContext();
  try {
    await invalidSession.addCookies([
      {
        name: "sb-127-auth-token",
        value: "invalid-session",
        url: origin,
        httpOnly: true,
        sameSite: "Lax",
      },
    ]);
    const denied = await invalidSession.request.get(`${origin}/id/account`, {
      maxRedirects: 0,
    });
    assert.equal(denied.status(), 307);
    assert.ok(
      denied.headers().location.endsWith("/id/login"),
      "Invalid session is rejected by the server",
    );
  } finally {
    await invalidSession.close();
  }
  for (const locale of ["en", "id"]) {
    const denied = await fetch(`${origin}/${locale}/account`, {
      redirect: "manual",
    });
    assert.equal(denied.status, 307);
    assert.ok(denied.headers.get("location").endsWith(`/${locale}/login`));
    assert.ok(denied.headers.get("cache-control").includes("no-store"));
    const markup = await (await fetch(`${origin}/${locale}/login`)).text();
    assert.match(markup.match(/<form[^>]*>/i)?.[0] ?? "", /method="post"/i);
    assert.match(markup, /autocomplete="current-password"/i);
  }
  for (const endpoint of ["login", "logout"]) {
    assert.equal((await fetch(`${origin}/api/auth/${endpoint}`)).status, 405);
    assert.equal(
      (await post(`/api/auth/${endpoint}`, {}, "https://untrusted.example"))
        .status,
      403,
    );
    assert.equal(
      (
        await post(`/api/auth/${endpoint}`, {
          locale: "en",
          next: "https://untrusted.example",
        })
      ).status,
      400,
    );
  }
  await expectLoginFailure({
    locale: "en",
    email: "unknown@example.test",
    password: "unknown-local-password",
  });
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
    await expectLoginFailure({ locale, email, password });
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
    fixtureIds.push(data.user.id);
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
    await verifyAccountFlow({ locale, email, password, id: data.user.id });
    await api.auth.signOut({ scope: "local" });
    console.log(
      `PASS: ${locale} real SMTP signup, scanner GET, confirmation POST, cookies, replay and profile permissions`,
    );
  }
  console.log(
    "PASS: invalid input, mass assignment and cross-origin requests rejected",
  );
} finally {
  await browser?.close();
  for (const id of fixtureIds) {
    const { error } = await fixtureAdmin.auth.admin.deleteUser(id);
    assert.equal(error, null, "Disposable local account cleaned up");
  }
  server.kill("SIGTERM");
}
