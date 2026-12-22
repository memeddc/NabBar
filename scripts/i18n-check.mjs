import { readFileSync } from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { parse, TYPE } from "@formatjs/icu-messageformat-parser";

function flattenMessages(
  value,
  locale,
  errors,
  prefix = "",
  result = new Map(),
) {
  if (typeof value === "string" && prefix) {
    if (!value.trim()) errors.push(`${locale}:${prefix}: empty message`);
    result.set(prefix, value);
    return result;
  }
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    errors.push(
      `${locale}:${prefix || "(root)"}: expected an object or message string`,
    );
    return result;
  }
  if (!Object.keys(value).length)
    errors.push(`${locale}:${prefix || "(root)"}: empty namespace`);
  for (const [key, message] of Object.entries(value)) {
    if (!key || key.includes("."))
      errors.push(`${locale}:${prefix || "(root)"}: invalid key ${key}`);
    flattenMessages(
      message,
      locale,
      errors,
      prefix ? `${prefix}.${key}` : key,
      result,
    );
  }
  return result;
}

function argumentSignature(message) {
  const argumentsByName = new Map();
  const visit = (nodes) => {
    for (const node of nodes) {
      if (node.type === TYPE.literal || node.type === TYPE.pound) continue;
      const kind =
        node.type === TYPE.plural
          ? `${TYPE[node.type]}:${node.pluralType}`
          : TYPE[node.type];
      const kinds = argumentsByName.get(node.value) ?? new Set();
      kinds.add(kind);
      argumentsByName.set(node.value, kinds);
      if (node.type === TYPE.tag) visit(node.children);
      if (node.type === TYPE.select || node.type === TYPE.plural) {
        for (const option of Object.values(node.options)) visit(option.value);
      }
    }
  };
  visit(parse(message));
  return JSON.stringify(
    [...argumentsByName]
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([name, kinds]) => [name, [...kinds].sort()]),
  );
}

export function checkMessages(english, indonesian) {
  const errors = [];
  const messages = {
    en: flattenMessages(english, "en", errors),
    id: flattenMessages(indonesian, "id", errors),
  };
  const signatures = { en: new Map(), id: new Map() };
  for (const locale of ["en", "id"]) {
    for (const [key, message] of messages[locale]) {
      try {
        signatures[locale].set(key, argumentSignature(message));
      } catch (error) {
        errors.push(`${locale}:${key}: invalid ICU (${error.message})`);
      }
    }
  }
  for (const key of messages.en.keys()) {
    if (!messages.id.has(key)) {
      errors.push(`id:${key}: missing translation`);
    } else if (
      signatures.en.has(key) &&
      signatures.id.has(key) &&
      signatures.en.get(key) !== signatures.id.get(key)
    ) {
      errors.push(`id:${key}: ICU parameters differ from en`);
    }
  }
  for (const key of messages.id.keys()) {
    if (!messages.en.has(key)) errors.push(`id:${key}: key absent from en`);
  }
  return { errors, count: messages.en.size };
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href
) {
  try {
    const directory = path.resolve(process.argv[2] ?? "messages");
    const english = JSON.parse(
      readFileSync(path.join(directory, "en.json"), "utf8"),
    );
    const indonesian = JSON.parse(
      readFileSync(path.join(directory, "id.json"), "utf8"),
    );
    const { errors, count } = checkMessages(english, indonesian);
    if (errors.length) {
      console.error(errors.join("\n"));
      process.exitCode = 1;
    } else {
      console.log(
        `i18n: ${count} keys match in en/id; ICU syntax and parameters valid.`,
      );
    }
  } catch (error) {
    console.error(`i18n: ${error.message}`);
    process.exitCode = 1;
  }
}
