import { describe, expect, it } from "vitest";
import {
  add,
  allocate,
  format,
  fractionDigits,
  fromMinor,
  parseLocaleInput,
  percent,
  sub,
  sum,
  toMinor,
} from "../../lib/money";

describe("money", () => {
  it("adds decimal inputs exactly", () => {
    const a = { amountMinor: toMinor("0.1", "USD"), currency: "USD" };
    const b = { amountMinor: toMinor("0.2", "USD"), currency: "USD" };
    expect(add(a, b).amountMinor).toBe(toMinor("0.3", "USD"));
    expect(sum([a, b])).toEqual(add(a, b));
    expect(sub(sum([a, b]), b)).toEqual(a);
    expect(() => add(a, { ...b, currency: "IDR" })).toThrow(RangeError);
  });

  it.each([
    ["IDR", "1500000", 0, 1500000n],
    ["JPY", "100", 0, 100n],
    ["BHD", "-1.234", 3, -1234n],
  ] as const)(
    "%s uses its currency precision",
    (currency, major, digits, expected) => {
      expect(fractionDigits(currency)).toBe(digits);
      expect(toMinor(major, currency)).toBe(expected);
      expect(fromMinor(expected, currency)).toBe(major);
    },
  );

  it("rejects fractional minor units and unsupported input shapes", () => {
    expect(() => toMinor("1.001", "USD")).toThrow(RangeError);
    expect(() => toMinor("1e3", "IDR")).toThrow(RangeError);
  });

  it.each([
    ["1.500.000", "id-ID", "IDR", 1500000n],
    ["1,500,000.50", "en-US", "USD", 150000050n],
    ["1,50,000.25", "en-IN", "USD", 15000025n],
    ["١٬٥٠٠٫٥٠", "ar-EG", "USD", 150050n],
    ["1,50.00", "en-US", "USD", null],
    ["1500.001", "en-US", "USD", null],
    ["1.000,1", "id-ID", "IDR", null],
  ] as const)("parses %s using %s", (input, locale, currency, expected) => {
    expect(parseLocaleInput(input, locale, currency)).toBe(expected);
  });

  it("formats minor units for IDR and USD, including amounts above the safe integer range", () => {
    expect(
      format({ amountMinor: 1500000n, currency: "IDR" }, "id-ID").replace(
        /\s/g,
        " ",
      ),
    ).toBe("Rp 1.500.000");
    expect(format({ amountMinor: 150000n, currency: "USD" }, "en-US")).toBe(
      "$1,500.00",
    );
    expect(
      format({ amountMinor: 900719925474099321n, currency: "USD" }, "en-US"),
    ).toBe("$9,007,199,254,740,993.21");
  });

  it("allocates exact minor units and places any remainder at index zero", () => {
    expect(allocate(100001n, [50, 50])).toEqual([50001n, 50000n]);
    expect(allocate(-100001n, [0.5, 0.5])).toEqual([-50001n, -50000n]);
    expect(allocate(1000n, [1e-7, 2e-7])).toEqual([334n, 666n]);
    expect(() => allocate(10n, [0, 0])).toThrow(RangeError);
  });

  it("returns display percentages, including for very large values", () => {
    expect(percent(10n ** 400n, 2n * 10n ** 400n)).toBe(50);
    expect(percent(5n, 0n)).toBe(0);
  });
});
