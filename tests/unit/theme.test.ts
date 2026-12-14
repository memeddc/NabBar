import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { appColors } from "../../app/app-presentation";

const css = readFileSync(
  new URL("../../app/globals.css", import.meta.url),
  "utf8",
);

function tokens(selector: string) {
  const block = css.split(`${selector} {`)[1].split("}")[0];
  return new Map(
    [...block.matchAll(/--([\w-]+):\s*([^;]+);/g)].map(([, key, value]) => [
      key,
      value,
    ]),
  );
}

function color(palette: Map<string, string>, key: string): string {
  const value = palette.get(key);
  if (!value) throw new Error(`Missing color token ${key}`);
  const reference = value.match(/^var\(--([\w-]+)\)$/);
  return reference ? color(palette, reference[1]) : value;
}

function luminance(hex: string) {
  const channels = [1, 3, 5].map(
    (offset) => Number.parseInt(hex.slice(offset, offset + 2), 16) / 255,
  );
  const [r, g, b] = channels.map((channel) =>
    channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4,
  );
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

describe.each(["light", "dark"] as const)("%s theme", (theme) => {
  const light = tokens(":root");
  const palette =
    theme === "light" ? light : new Map([...light, ...tokens(".dark")]);

  it.each([
    ["text", "background", 4.5],
    ["text", "surface", 4.5],
    ["text-muted", "surface", 4.5],
    ["text-muted", "background", 4.5],
    ["primary-foreground", "primary", 4.5],
    ["primary", "surface", 4.5],
    ["primary", "background", 4.5],
    ["celebrate", "surface-muted", 4.5],
    ["success", "surface", 4.5],
    ["warning", "surface", 4.5],
    ["danger", "surface", 4.5],
    ["person-a", "surface", 3],
    ["person-b", "surface", 3],
  ] as const)("%s on %s reaches %s:1", (foreground, background, minimum) => {
    const a = luminance(color(palette, foreground));
    const b = luminance(color(palette, background));
    expect(
      (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05),
    ).toBeGreaterThanOrEqual(minimum);
  });

  it("keeps the manifest and browser theme colors aligned with CSS", () => {
    expect(appColors[theme].background).toBe(color(palette, "background"));
    expect(appColors[theme].theme).toBe(
      color(palette, theme === "light" ? "primary" : "background"),
    );
  });
});
