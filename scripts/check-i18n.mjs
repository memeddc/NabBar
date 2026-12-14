import { readFileSync } from "node:fs";

function messageKeys(messages, prefix = "") {
  return Object.entries(messages).flatMap(([key, value]) => {
    const path = prefix ? `${prefix}.${key}` : key;
    if (typeof value === "string" && value.trim()) return [path];
    if (value && typeof value === "object" && !Array.isArray(value)) {
      return messageKeys(value, path);
    }
    throw new Error(`Expected a nonempty message at ${path}`);
  });
}

const readMessages = (locale) =>
  new Set(
    messageKeys(
      JSON.parse(
        readFileSync(
          new URL(`../messages/${locale}.json`, import.meta.url),
          "utf8",
        ),
      ),
    ),
  );

const en = readMessages("en");
const id = readMessages("id");
for (const [locale, keys, reference] of [
  ["en", en, id],
  ["id", id, en],
]) {
  const missing = [...reference].filter((key) => !keys.has(key));
  if (missing.length > 0) {
    console.error(`Missing ${locale} messages: ${missing.join(", ")}`);
    process.exitCode = 1;
  }
}
if (!process.exitCode)
  console.log(`${en.size} message keys match in en and id.`);
