import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import test from "node:test";
import {
  assertLocalConfig,
  localCommand,
  localEnvironment,
} from "./db-local.mjs";

test("local commands have fixed targets, no seed and no cloud mode", () => {
  for (const op of ["start", "stop", "reset", "lint", "test", "types"]) {
    const args = localCommand(op);
    assert.ok(args.includes("--workdir"));
    assert.ok(!args.some((x) => /^--(?:remote|linked|db-url|yes)/.test(x)));
  }
  assert.ok(localCommand("reset").includes("--no-seed"));
  assert.ok(localCommand("lint").includes("warning"));
});

test("rejects every additional target override before executing a CLI", () => {
  for (const extra of [
    "--remote",
    "--linked",
    "--db-url=postgresql://example.invalid/db",
    "--workdir=/other",
    "--stack=another",
    "--yes",
    "--",
  ]) {
    assert.throws(() => localCommand("reset", [extra]), /tidak diizinkan/);
  }
  assert.throws(() => localCommand("push"), /tidak diizinkan/);
  const script = fileURLToPath(new URL("./db-local.mjs", import.meta.url));
  const rejected = spawnSync(process.execPath, [script, "reset", "--remote"], {
    encoding: "utf8",
    windowsHide: true,
  });
  assert.equal(rejected.status, 1);
  assert.match(rejected.stderr, /tidak diizinkan/);
});

test("local execution strips hosted credentials and forces a local Docker socket", () => {
  const cleaned = localEnvironment({
    PATH: "fixture",
    SUPABASE_DB_URL: "private",
    SUPABASE_ACCESS_TOKEN: "private",
    SUPABASE_CLI_BINARY_OVERRIDE: "private",
    SUPABASE_STACK: "other",
    PGHOST: "remote",
    PGPASSWORD: "private",
    DATABASE_URL: "private",
    DOCKER_HOST: "tcp://remote:2375",
    DOCKER_CONTEXT: "remote",
  });
  assert.equal(cleaned.PATH, "fixture");
  assert.deepEqual(Object.keys(cleaned).sort(), [
    "DOCKER_HOST",
    "PATH",
    "SUPABASE_EXPERIMENTAL_STACK_ENABLED",
  ]);
  assert.equal(cleaned.SUPABASE_EXPERIMENTAL_STACK_ENABLED, "0");
  assert.ok(/^(npipe:|unix:)/.test(cleaned.DOCKER_HOST));
});

test("requires dedicated local project configuration and disabled seed", () => {
  const config = JSON.parse(
    readFileSync(new URL("../supabase/config.json", import.meta.url), "utf8"),
  );
  assert.doesNotThrow(() => assertLocalConfig(config));
  assert.throws(() => assertLocalConfig({ ...config, project_id: "another" }));
  assert.throws(() =>
    assertLocalConfig({ ...config, db: { ...config.db, port: 5432 } }),
  );
  assert.throws(() =>
    assertLocalConfig({
      ...config,
      db: { ...config.db, seed: { enabled: true } },
    }),
  );
  assert.throws(() =>
    assertLocalConfig({ ...config, experimental: { stack: true } }),
  );
});
