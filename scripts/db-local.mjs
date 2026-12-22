import { spawnSync } from "node:child_process";
import {
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  writeFileSync,
  renameSync,
} from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const operations = {
  start: ["start"],
  stop: ["stop"],
  reset: ["db", "reset", "--no-seed"],
  lint: ["db", "lint", "--schema", "public", "--fail-on", "warning"],
  test: ["test", "db"],
  types: ["gen", "types", "--lang", "typescript", "--schema", "public"],
};

export function localCommand(operation, extraArgs = []) {
  if (!Object.hasOwn(operations, operation) || extraArgs.length) {
    throw new Error(
      "Perintah lokal tidak valid. Argumen tambahan, --remote, --linked, --db-url, dan override target tidak diizinkan.",
    );
  }
  return [...operations[operation], "--workdir", root];
}

export function localEnvironment(env) {
  // Never inherit database URLs, a linked target, CLI binary overrides, or automatic approval.
  const clean = Object.fromEntries(
    Object.entries(env).filter(
      ([key]) =>
        !/^(?:SUPABASE_|PG|DATABASE_URL$|DOCKER_HOST$|DOCKER_CONTEXT$|DOCKER_TLS_VERIFY$|DOCKER_CERT_PATH$)/i.test(
          key,
        ),
    ),
  );
  clean.DOCKER_HOST =
    process.platform === "win32"
      ? "npipe:////./pipe/docker_engine"
      : "unix:///var/run/docker.sock";
  clean.SUPABASE_EXPERIMENTAL_STACK_ENABLED = "0";
  return clean;
}

export function assertLocalConfig(config) {
  if (
    config.project_id !== "nabung-bareng-local" ||
    config.experimental?.stack ||
    config.db?.port !== 54322 ||
    config.db?.seed?.enabled !== false
  ) {
    throw new Error(
      "Konfigurasi lokal harus memakai project_id nabung-bareng-local, port DB 54322, seed disabled, dan runtime Docker standar.",
    );
  }
}

function hasSql(directory) {
  return (
    existsSync(directory) &&
    readdirSync(directory, { recursive: true }).some((file) =>
      file.endsWith(".sql"),
    )
  );
}

export function runLocal(operation, extraArgs = []) {
  const args = localCommand(operation, extraArgs);
  const config = JSON.parse(
    readFileSync(path.join(root, "supabase/config.json"), "utf8"),
  );
  assertLocalConfig(config);
  if (
    ["test", "types"].includes(operation) &&
    !hasSql(path.join(root, "supabase/migrations"))
  ) {
    throw new Error(
      "Belum ada migration aplikasi. Tes RLS dan database.types.ts dibuat bersama schema fitur pertama; bukan hasil lulus kosong.",
    );
  }
  if (operation === "test" && !hasSql(path.join(root, "supabase/tests"))) {
    throw new Error(
      "Belum ada tes SQL/RLS. Tambahkan tes nyata untuk schema yang dikerjakan.",
    );
  }
  const env = localEnvironment(process.env);
  const docker = spawnSync(
    "docker",
    ["version", "--format", "{{.Server.Version}}"],
    { env, encoding: "utf8", timeout: 15_000, windowsHide: true },
  );
  if (docker.status !== 0 || !docker.stdout?.trim()) {
    throw new Error(
      "Docker lokal belum tersedia/aktif. Aktifkan Docker Desktop pada komputer ini; perintah dihentikan tanpa menghubungi hosted.",
    );
  }
  const cli = path.join(root, "node_modules/supabase/dist/supabase.js");
  const result = spawnSync(process.execPath, [cli, ...args], {
    cwd: root,
    env,
    encoding: "utf8",
    windowsHide: true,
    maxBuffer: 8 * 1024 * 1024,
  });
  if (result.status !== 0) {
    throw new Error(
      `Perintah lokal ${operation} gagal. Periksa stack lokal/migration/tes; output CLI mentah tidak dicetak karena dapat berisi credential.`,
    );
  }
  if (operation === "types") {
    if (!/export type Database\s*=/.test(result.stdout))
      throw new Error(
        "CLI tidak menghasilkan tipe Database yang valid; file lama tidak diubah.",
      );
    const destination = path.join(root, "lib/supabase/database.types.ts");
    mkdirSync(path.dirname(destination), { recursive: true });
    writeFileSync(destination + ".tmp", result.stdout);
    renameSync(destination + ".tmp", destination);
  }
  console.log(
    `Supabase lokal: ${operation} selesai. Tidak ada target hosted atau credential yang dicetak.`,
  );
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href
) {
  try {
    runLocal(process.argv[2], process.argv.slice(3));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
