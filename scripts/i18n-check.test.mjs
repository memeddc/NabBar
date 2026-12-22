import assert from "node:assert/strict";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import test from "node:test";
import { checkMessages } from "./i18n-check.mjs";

test("accepts nested keys, reordered arguments, tags, and locale-specific plurals", () => {
  const en = {
    home: {
      title: "<strong>{name}</strong> at {time, time, short}",
      count:
        "{count, plural, one {{owner} has # plan} other {{owner} has # plans}}",
      choice: "{role, select, owner {Hi {name}} other {Hello {name}}}",
      escaped: "'{literal}' {amount, number} {day, date, short}",
    },
  };
  const id = {
    home: {
      title: "{time, time, short}: <strong>{name}</strong>",
      count: "{count, plural, other {{owner} punya # rencana}}",
      choice: "{role, select, owner {Hai {name}} other {Halo {name}}}",
      escaped: "{day, date, short} {amount, number} '{harfiah}'",
    },
  };
  assert.deepEqual(checkMessages(en, id), { errors: [], count: 4 });
});

test("detects missing and extra nested keys", () => {
  const { errors } = checkMessages(
    { home: { title: "Home" } },
    { home: { heading: "Beranda" } },
  );
  assert.equal(errors.length, 2);
  assert.match(errors.join("\n"), /id:home.title: missing translation/);
  assert.match(errors.join("\n"), /id:home.heading: key absent from en/);
});

test("detects renamed, nested, and incompatible ICU arguments", () => {
  for (const [en, id] of [
    ["Hi {name}", "Hai {nama}"],
    ["{value, number}", "{value, date}"],
    ["{n, plural, one {{owner}} other {#}}", "{n, plural, other {#}}"],
    ["<strong>{name}</strong>", "<em>{name}</em>"],
    ["{n, plural, other {#}}", "{n, selectordinal, other {#}}"],
  ]) {
    assert.match(
      checkMessages({ text: en }, { text: id }).errors.join("\n"),
      /ICU parameters differ/,
    );
  }
});

test("rejects malformed ICU, empty strings, arrays, numbers, and dotted keys", () => {
  for (const invalid of [
    "{name",
    "{n, plural, one {one}}",
    "",
    [],
    12,
    null,
    {},
  ]) {
    assert.ok(
      checkMessages({ text: "Hello" }, { text: invalid }).errors.length,
    );
  }
  assert.match(
    checkMessages({ "a.b": "Hi" }, { "a.b": "Hai" }).errors.join("\n"),
    /invalid key/,
  );
  assert.match(
    checkMessages({ text: "{broken" }, { text: "Hai" }).errors.join("\n"),
    /en:text: invalid ICU/,
  );
});

test("CLI exits nonzero on missing translation and malformed JSON, zero on valid fixture", () => {
  const directory = mkdtempSync(path.join(tmpdir(), "nabung-i18n-"));
  const checker = fileURLToPath(new URL("./i18n-check.mjs", import.meta.url));
  const run = () =>
    spawnSync(process.execPath, [checker, directory], { encoding: "utf8" });
  try {
    writeFileSync(
      path.join(directory, "en.json"),
      JSON.stringify({ home: { title: "Home" } }),
    );
    writeFileSync(
      path.join(directory, "id.json"),
      JSON.stringify({ home: { footer: "Bersama" } }),
    );
    const missing = run();
    assert.equal(missing.status, 1);
    assert.match(missing.stderr, /id:home.title: missing translation/);

    writeFileSync(path.join(directory, "id.json"), "{");
    assert.equal(run().status, 1);

    writeFileSync(
      path.join(directory, "id.json"),
      JSON.stringify({ home: { title: "Beranda" } }),
    );
    assert.equal(run().status, 0);
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
});
