import { randomUUID } from "node:crypto";
import {
  expect,
  test,
  type APIRequestContext,
  type Page,
} from "@playwright/test";
import en from "../../messages/en.json";
import id from "../../messages/id.json";

const inbox = process.env.NABBAR_TEST_INBOX;
const locales = { en, id } as const;
const originalPassword = "Local-test-password-1";
const replacementPassword = "Local-test-password-2";

async function emailLink(
  request: APIRequestContext,
  email: string,
  purpose: "email" | "recovery",
  locale: "en" | "id",
) {
  const prefix =
    purpose === "email"
      ? "Nabung Bareng | Verify email"
      : "Nabung Bareng | Password reset";
  let id: string | undefined;
  await expect
    .poll(
      async () => {
        const list = await request.get(`${inbox}/api/v1/search`, {
          params: { query: `to:${email}` },
        });
        if (!list.ok()) return false;
        const { messages } = (await list.json()) as {
          messages?: { ID: string; Subject: string }[];
        };
        id = messages?.find(({ Subject }) => Subject.startsWith(prefix))?.ID;
        return Boolean(id);
      },
      { timeout: 20000 },
    )
    .toBe(true);
  const mail = await request.get(`${inbox}/api/v1/message/${id}`);
  const { HTML } = (await mail.json()) as { HTML: string };
  const expectedText =
    purpose === "email"
      ? { en: "Verify email", id: "Verifikasi email" }[locale]
      : { en: "Reset password", id: "Atur ulang kata sandi" }[locale];
  expect(HTML.includes(expectedText)).toBe(true);
  const href = HTML.match(/href="([^"]+)"/)?.[1]?.replaceAll("&amp;", "&");
  if (!href) throw new Error("The local email did not contain an auth link.");
  const url = new URL(href);
  expect(url.origin).toBe("http://127.0.0.1:3100");
  expect(url.pathname).toBe(`/${locale}/callback`);
  expect(url.searchParams.get("type")).toBe(purpose);
  return url.href;
}

async function logIn(
  page: Page,
  locale: keyof typeof locales,
  email: string,
  password: string,
) {
  const t = locales[locale].auth;
  await page.goto(`/${locale}/login`);
  await page.getByLabel(t.fields.email).fill(email);
  await page.getByLabel(t.fields.password).fill(password);
  await page
    .getByRole("button", { name: t.buttons.login, exact: true })
    .click();
}

for (const locale of ["en", "id"] as const) {
  test(`verified email signup, login, logout and reset in ${locale}`, async ({
    page,
    request,
    context,
  }) => {
    test.skip(
      !inbox,
      "Run pnpm test:e2e:auth with local Supabase and Mailpit.",
    );
    test.setTimeout(90000);
    const t = locales[locale].auth;
    const email = `phase01-${randomUUID()}@example.com`;

    await page.goto(`/${locale}/register`);
    await expect(page.locator("html")).toHaveAttribute("lang", locale);
    await page.getByLabel(t.fields.email).fill(email);
    await page.getByLabel(t.fields.password).fill(originalPassword);
    await page
      .getByRole("button", { name: t.buttons.register, exact: true })
      .click();
    await expect(
      page.getByRole("heading", { name: t.titles.inbox }),
    ).toBeVisible();

    await logIn(page, locale, email, originalPassword);
    await expect(page.getByRole("main").getByRole("alert")).toHaveText(
      t.errors.credentials,
    );
    await page.goto(`/${locale}/dashboard`);
    await expect(page).toHaveURL(new RegExp(`/${locale}/login$`));

    const verifyLink = await emailLink(request, email, "email", locale);
    await page.goto(verifyLink);
    await page
      .getByRole("button", { name: t.buttons.confirm, exact: true })
      .click();
    await expect(page.getByRole("status")).toHaveText(t.notices.verified);

    await logIn(page, locale, email, originalPassword);
    await expect(
      page.getByRole("heading", { name: t.titles.dashboard }),
    ).toBeVisible();
    const authCookies = (await context.cookies()).filter(({ name }) =>
      name.startsWith("nabbar-session"),
    );
    expect(authCookies.length).toBeGreaterThan(0);
    expect(
      authCookies.every(
        ({ httpOnly, secure, sameSite }) =>
          httpOnly && secure && sameSite === "Lax",
      ),
    ).toBe(true);
    await page.goto(`/${locale}/admin`);
    await expect(page.getByText("404", { exact: true })).toBeVisible();
    await page.goto(`/${locale}/dashboard`);
    await page
      .getByRole("button", { name: t.buttons.logout, exact: true })
      .click();
    await expect(page).toHaveURL(new RegExp(`/${locale}/login$`));

    for (const address of [email, `missing-${randomUUID()}@example.com`]) {
      await page.goto(`/${locale}/forgot-password`);
      await page.getByLabel(t.fields.email).fill(address);
      await page
        .getByRole("button", { name: t.buttons.forgot, exact: true })
        .click();
      await expect(
        page.getByText(t.notices.recoverySent, { exact: true }),
      ).toBeVisible();
    }
    const resetLink = await emailLink(request, email, "recovery", locale);
    const resetPage = await page.goto(resetLink);
    expect(resetPage?.headers()["referrer-policy"]).toBe("no-referrer");
    await page.getByLabel(t.fields.password).fill(replacementPassword);
    await page
      .getByRole("button", { name: t.buttons.reset, exact: true })
      .click();
    await expect(page.getByRole("status")).toHaveText(t.notices.passwordSet);
    await logIn(page, locale, email, originalPassword);
    await expect(page.getByRole("main").getByRole("alert")).toHaveText(
      t.errors.credentials,
    );
    await logIn(page, locale, email, replacementPassword);
    await expect(
      page.getByRole("heading", { name: t.titles.dashboard }),
    ).toBeVisible();
  });
}

test("detects and switches locale and sends a fresh CSP nonce", async ({
  page,
  request,
}) => {
  const localized = await request.get("/", {
    headers: { "Accept-Language": "id-ID,id;q=0.9,en;q=0.8" },
    maxRedirects: 0,
  });
  expect(localized.headers()["location"]).toBe("/id");
  await page.goto("/id");
  await page.getByRole("link", { name: "English", exact: true }).click();
  await expect(page).toHaveURL(/\/en$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "en");

  const first = await request.get("/en/login");
  const second = await request.get("/en/login");
  const headers = first.headers();
  const csp = headers["content-security-policy"];
  const nonce = csp.match(/'nonce-([^']+)'/)?.[1];
  expect(nonce).toBeTruthy();
  expect(csp).toContain("'strict-dynamic'");
  expect(csp).not.toContain("'unsafe-eval'");
  expect(second.headers()["content-security-policy"]).not.toBe(csp);
  expect((await first.text()).includes(`nonce="${nonce}"`)).toBe(true);
  expect(headers["strict-transport-security"]).toContain("includeSubDomains");
  expect(headers["x-content-type-options"]).toBe("nosniff");
  expect(headers["referrer-policy"]).toBe("strict-origin-when-cross-origin");
  expect(headers["permissions-policy"]).toContain("microphone=()");
  expect(headers["cache-control"]).toContain("no-store");
});

test("serves the configured security contact", async ({ request }) => {
  test.skip(!inbox, "The auth test runner supplies a test security contact.");
  const reply = await request.get("/.well-known/security.txt");
  expect(reply.ok()).toBe(true);
  expect(await reply.text()).toMatch(
    /^Contact: mailto:security@example\.com\nExpires:/,
  );
});

test("auth forms fit both languages and themes at phone, tablet and desktop widths", async ({
  page,
}) => {
  for (const locale of ["en", "id"] as const) {
    for (const width of [360, 768, 1280]) {
      await page.setViewportSize({ width, height: 900 });
      for (const colorScheme of ["light", "dark"] as const) {
        await page.emulateMedia({ colorScheme, reducedMotion: "reduce" });
        await page.goto(`/${locale}/register`);
        const root = page.locator("html");
        await expect(root).toHaveClass(new RegExp(`\\b${colorScheme}\\b`));
        await expect(
          page.getByRole("heading", {
            name: locales[locale].auth.titles.register,
          }),
        ).toBeVisible();
        expect(await root.evaluate((el) => el.scrollWidth)).toBeLessThanOrEqual(
          width,
        );
        const input = page.getByLabel(locales[locale].auth.fields.email);
        await input.focus();
        await expect(input).toBeFocused();
        await expect(input).toHaveCSS("outline-style", "solid");
      }
    }
  }
});
