import { expect, test } from "@playwright/test";

for (const width of [360, 768, 1280]) {
  test(`token page is usable in both themes at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ colorScheme: "light", reducedMotion: "reduce" });
    await page.goto("/");
    const root = page.locator("html");
    const main = page.getByRole("main");
    await expect(
      main.getByRole("heading", { name: "Savings for couples" }),
    ).toBeVisible();

    for (const [current, target] of [
      ["light", "dark"],
      ["dark", "light"],
    ]) {
      await expect(root).toHaveClass(new RegExp(`\\b${current}\\b`));
      const toggle = page.getByRole("button", {
        name: `Switch to ${target} mode`,
      });
      await expect(toggle).toBeVisible();
      expect(
        await toggle.evaluate((el) => el.getBoundingClientRect().width),
      ).toBeGreaterThanOrEqual(44);
      await toggle.focus();
      await expect(toggle).toBeFocused();
      await expect(toggle).toHaveCSS("outline-style", "solid");
      expect(await root.evaluate((el) => el.scrollWidth)).toBeLessThanOrEqual(
        width,
      );
      await toggle.press("Enter");
    }

    await expect(root).toHaveClass(/\blight\b/);
    await main.getByRole("link", { name: "View offline page" }).click();
    await expect(
      page.getByRole("heading", { name: "You’re offline" }),
    ).toBeVisible();
  });
}

test("production PWA activates, precaches the public shell and falls back offline", async ({
  page,
  context,
  request,
}) => {
  const response = await request.get("/manifest.webmanifest");
  expect(response.ok()).toBe(true);
  const manifest = await response.json();
  expect(manifest).toMatchObject({
    id: "/",
    start_url: "/",
    display: "standalone",
  });
  for (const { src, sizes } of manifest.icons) {
    const icon = await request.get(src);
    expect(icon.ok()).toBe(true);
    const png = await icon.body();
    const [width, height] = sizes.split("x").map(Number);
    expect(png.readUInt32BE(16)).toBe(width);
    expect(png.readUInt32BE(20)).toBe(height);
  }
  expect(
    manifest.icons.some(
      (icon: { purpose: string }) => icon.purpose === "maskable",
    ),
  ).toBe(true);

  await page.route("**/api/test-data", (route) =>
    route.fulfill({ json: { test: "network only" } }),
  );
  await page.goto("/");
  await expect
    .poll(() => page.evaluate(() => navigator.serviceWorker.controller?.state))
    .toBe("activated");
  expect(
    await page.evaluate(async () => (await fetch("/api/test-data")).json()),
  ).toEqual({ test: "network only" });

  const cacheURLs = await page.evaluate(async () => {
    const names = await caches.keys();
    const urls = await Promise.all(
      names.map(async (name) =>
        (await (await caches.open(name)).keys()).map(
          ({ url }) => new URL(url).pathname,
        ),
      ),
    );
    return urls.flat();
  });
  expect(cacheURLs).toContain("/offline");
  expect(cacheURLs.some((url) => url.startsWith("/_next/static/"))).toBe(true);
  expect(
    cacheURLs.every(
      (url) => url === "/offline" || url.startsWith("/_next/static/"),
    ),
  ).toBe(true);

  await page.unroute("**/api/test-data");
  await context.setOffline(true);
  await page.goto("/");
  await expect(
    page.getByRole("heading", { name: "You’re offline" }),
  ).toBeVisible();
  expect(
    await page.evaluate(() =>
      fetch("/api/test-data").then(
        () => true,
        () => false,
      ),
    ),
  ).toBe(false);
});
