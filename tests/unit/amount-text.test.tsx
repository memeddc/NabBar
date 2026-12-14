import { renderToStaticMarkup } from "react-dom/server";
import { NextIntlClientProvider } from "next-intl";
import { describe, expect, it } from "vitest";
import en from "../../messages/en.json";
import id from "../../messages/id.json";
import { AmountText } from "../../components/money/amount-text";

describe("AmountText", () => {
  it.each([
    ["id-ID", id, { amountMinor: 1500000n, currency: "IDR" }, "Rp 1.500.000"],
    ["en-US", en, { amountMinor: 150000n, currency: "USD" }, "$1,500.00"],
  ] as const)(
    "displays localized amounts in %s",
    (locale, messages, money, expected) => {
      const view = renderToStaticMarkup(
        <NextIntlClientProvider locale={locale} messages={messages}>
          <AmountText money={money} />
        </NextIntlClientProvider>,
      );
      expect(view.replace(/\s/g, " ")).toContain(expected);
    },
  );

  it("hides the amount in the rendered output", () => {
    const view = renderToStaticMarkup(
      <NextIntlClientProvider locale="en-US" messages={en}>
        <AmountText hidden money={{ amountMinor: 150000n, currency: "USD" }} />
      </NextIntlClientProvider>,
    );
    expect(view).toContain("Amount hidden");
    expect(view).not.toContain("1,500");
  });
});
