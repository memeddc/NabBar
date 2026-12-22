import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import test from "node:test";
import { getSupabaseConfig } from "../lib/supabase/config.ts";
import { checkSupabaseConnection } from "../lib/supabase/check-connection.ts";

const valid = {
  NEXT_PUBLIC_SUPABASE_URL: "https://example.supabase.co/",
  NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: "sb_publishable_fixture",
  NEXT_PUBLIC_APP_URL: "http://127.0.0.1:3000/",
};

test("missing env names give setup guidance without reflecting values", () => {
  assert.throws(
    () => getSupabaseConfig({}),
    /NEXT_PUBLIC_SUPABASE_URL.*NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY.*NEXT_PUBLIC_APP_URL.*\.env.example/,
  );
  assert.throws(
    () => getSupabaseConfig({ ...valid, NEXT_PUBLIC_APP_URL: "" }),
    /NEXT_PUBLIC_APP_URL/,
  );
});

test("normalizes origins and supports local Supabase HTTP only on loopback", () => {
  const config = getSupabaseConfig(valid);
  assert.equal(config.url, "https://example.supabase.co");
  assert.equal(config.appUrl, "http://127.0.0.1:3000");
  assert.equal(
    getSupabaseConfig({
      ...valid,
      NEXT_PUBLIC_SUPABASE_URL: "http://localhost:54321",
    }).url,
    "http://localhost:54321",
  );
});

test("rejects secret/legacy keys, invalid origins and credential-bearing URLs without echoing them", () => {
  for (const key of [
    "sb_secret_fixture",
    "legacy.jwt.fixture",
    "sb_publishable_bad\nheader",
    "placeholder",
  ]) {
    assert.throws(
      () =>
        getSupabaseConfig({
          ...valid,
          NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: key,
        }),
      (error) => !error.message.includes(key),
    );
  }
  for (const field of ["NEXT_PUBLIC_SUPABASE_URL", "NEXT_PUBLIC_APP_URL"]) {
    for (const url of [
      "bad-input",
      "http://example.test",
      "https://user:password@example.test",
      "https://example.test/path",
      "https://example.test?secret=fixture",
      "https://example.test/#fragment",
      "file:///tmp/config",
    ]) {
      assert.throws(
        () => getSupabaseConfig({ ...valid, [field]: url }),
        (error) =>
          error.message.includes(field) && !error.message.includes(url),
      );
    }
  }
});

test("read-only connection uses GET, no cookies/cache/redirects and no data mutations", async () => {
  const requests = [];
  await checkSupabaseConnection(
    getSupabaseConfig(valid),
    async (url, options) => {
      requests.push({ url, options });
      return url.includes("/auth/")
        ? Response.json({ name: "GoTrue", version: "fixture" })
        : Response.json({ code: "PGRST205" }, { status: 404 });
    },
  );
  assert.deepEqual(
    requests.map((x) => new URL(x.url).pathname),
    ["/auth/v1/health", "/rest/v1/__phase04_connection_probe__"],
  );
  assert.equal(new URL(requests[1].url).searchParams.get("limit"), "0");
  assert.equal(new URL(requests[1].url).searchParams.get("select"), "id");
  for (const { options } of requests) {
    assert.equal(options.method, "GET");
    assert.equal(options.credentials, "omit");
    assert.equal(options.cache, "no-store");
    assert.equal(options.redirect, "error");
    assert.equal(
      options.headers.apikey,
      valid.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
    );
    assert.ok(options.signal instanceof AbortSignal);
  }
});

test("does not mistake authentication failures or arbitrary 404 responses for a successful probe", async () => {
  for (const status of [401, 403, 404, 500]) {
    await assert.rejects(
      checkSupabaseConnection(getSupabaseConfig(valid), async (url) =>
        url.includes("/auth/")
          ? Response.json({ name: "GoTrue", version: "fixture" })
          : Response.json({ code: "NOT_THE_EXPECTED_PROBE" }, { status }),
      ),
    );
  }
});

test("accepts a genuine zero-row read without exposing any result body", async () => {
  await assert.doesNotReject(
    checkSupabaseConnection(getSupabaseConfig(valid), async (url) =>
      Response.json(
        url.includes("/auth/") ? { name: "GoTrue", version: "fixture" } : [],
      ),
    ),
  );
});

test("connection failures redact transport and response details", async () => {
  const config = getSupabaseConfig(valid);
  for (const fetcher of [
    async () => {
      throw new Error("private-url-and-credential");
    },
    async () => new Response("private-url-and-credential", { status: 401 }),
    async () => new Response("private-url-and-credential", { status: 200 }),
    async () => Response.json({ unexpected: "private-url-and-credential" }),
  ]) {
    await assert.rejects(
      checkSupabaseConnection(config, fetcher),
      (error) =>
        !error.message.includes("private-url-and-credential") &&
        !error.message.includes(config.publishableKey),
    );
  }
});

test("connection CLI fails closed on empty process env without credentials in output", () => {
  const script = fileURLToPath(
    new URL("./supabase-check.mjs", import.meta.url),
  );
  const env = {
    ...process.env,
    NEXT_PUBLIC_SUPABASE_URL: "",
    NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: "",
    NEXT_PUBLIC_APP_URL: "",
    NODE_ENV: "test",
  };
  const result = spawnSync(
    process.execPath,
    ["--conditions=react-server", script],
    { env, encoding: "utf8", windowsHide: true },
  );
  assert.equal(result.status, 1);
  assert.match(result.stderr, /Konfigurasi belum lengkap/);
  assert.match(result.stderr, /\.env.example/);
});
