export type Money = { amountMinor: bigint; currency: string };

export function fractionDigits(currency: string): number {
  return new Intl.NumberFormat("en", {
    style: "currency",
    currency,
  }).resolvedOptions().maximumFractionDigits!;
}

export function toMinor(major: string, currency: string): bigint {
  const digits = fractionDigits(currency);
  const match = /^([+-]?)(\d+)(?:\.(\d+))?$/.exec(major.trim());
  if (!match || (match[3]?.length ?? 0) > digits) {
    throw new RangeError("Invalid decimal amount or currency precision");
  }
  const value = BigInt(match[2] + (match[3] ?? "").padEnd(digits, "0"));
  return match[1] === "-" ? -value : value;
}

export function fromMinor(minor: bigint, currency: string): `${number}` {
  const digits = fractionDigits(currency);
  const sign = minor < 0n ? "-" : "";
  const absolute = (minor < 0n ? -minor : minor)
    .toString()
    .padStart(digits + 1, "0");
  const decimal =
    digits === 0
      ? absolute
      : `${absolute.slice(0, -digits)}.${absolute.slice(-digits)}`;
  return `${sign}${decimal}` as `${number}`;
}

export function format(
  money: Money,
  locale: string,
  options?: Omit<Intl.NumberFormatOptions, "style" | "currency">,
): string {
  // Modern Intl accepts a decimal string and formats it without rounding through Number.
  return new Intl.NumberFormat(locale, {
    ...options,
    style: "currency",
    currency: money.currency,
  }).format(fromMinor(money.amountMinor, money.currency));
}

export function parseLocaleInput(
  text: string,
  locale: string,
  currency: string,
): bigint | null {
  const formatter = new Intl.NumberFormat(locale);
  const parts = formatter.formatToParts(-123456789012345.5);
  const sign = parts.find(({ type }) => type === "minusSign")?.value ?? "-";
  const decimal = parts.find(({ type }) => type === "decimal")?.value ?? ".";
  const group = parts.find(({ type }) => type === "group")?.value;
  const sizes = parts
    .filter(({ type }) => type === "integer")
    .map(({ value }) => [...value].length);
  const primarySize = sizes.at(-1) ?? 3;
  const secondarySize = sizes.at(-2) ?? primarySize;
  const digitMap = new Map(
    Array.from({ length: 10 }, (_, digit) => [
      formatter.format(digit),
      String(digit),
    ]),
  );

  let input = text.trim().replace(/[\u061c\u200e\u200f]/g, "");
  const negative = input.startsWith(sign) || input.startsWith("-");
  if (negative) input = input.slice(input.startsWith(sign) ? sign.length : 1);
  if (group && /^\s$/.test(group)) input = input.replace(/\s/g, group);
  const [whole, fraction, ...extra] = input.split(decimal);
  if (extra.length || fraction === "") return null;
  const chunks = group ? whole.split(group) : [whole];
  if (
    chunks.length > 1 &&
    (chunks[0].length === 0 ||
      chunks[0].length > secondarySize ||
      chunks.at(-1)?.length !== primarySize ||
      chunks.slice(1, -1).some((chunk) => chunk.length !== secondarySize))
  )
    return null;

  const latin = (value: string) =>
    [...value].map((char) => digitMap.get(char) ?? char).join("");
  const integer = latin(chunks.join(""));
  const fractional = fraction === undefined ? "" : `.${latin(fraction)}`;
  try {
    return toMinor(`${negative ? "-" : ""}${integer}${fractional}`, currency);
  } catch (error) {
    if (error instanceof RangeError) return null;
    throw error;
  }
}

function assertCurrency(a: Money, b: Money) {
  if (a.currency !== b.currency)
    throw new RangeError("Amounts must use the same currency");
}

export function add(a: Money, b: Money): Money {
  assertCurrency(a, b);
  return { currency: a.currency, amountMinor: a.amountMinor + b.amountMinor };
}

export function sub(a: Money, b: Money): Money {
  assertCurrency(a, b);
  return { currency: a.currency, amountMinor: a.amountMinor - b.amountMinor };
}

export function sum(list: readonly [Money, ...Money[]]): Money;
export function sum(list: readonly Money[]): Money;
export function sum(list: readonly Money[]): Money {
  if (!list.length)
    throw new RangeError("Cannot infer currency from an empty list");
  return list.reduce(add);
}

export function allocate(total: bigint, parts: readonly number[]): bigint[] {
  if (
    !parts.length ||
    parts.some((part) => !Number.isFinite(part) || part < 0)
  ) {
    throw new RangeError("Allocation requires finite nonnegative weights");
  }

  const decimals = parts.map((part) => {
    const [mantissa, exponent = "0"] = part.toString().split("e");
    const [whole, fraction = ""] = mantissa.split(".");
    return {
      coefficient: BigInt(whole + fraction),
      scale: fraction.length - Number(exponent),
    };
  });
  const scale = Math.max(...decimals.map((part) => part.scale));
  const weights = decimals.map(
    (part) => part.coefficient * 10n ** BigInt(scale - part.scale),
  );
  const denominator = weights.reduce((acc, weight) => acc + weight, 0n);
  if (denominator === 0n)
    throw new RangeError("Allocation requires a positive weight");

  const shares = weights.map((weight) => (total * weight) / denominator);
  shares[0] += total - shares.reduce((acc, share) => acc + share, 0n);
  return shares;
}

export function percent(part: bigint, whole: bigint): number {
  return whole === 0n ? 0 : Number((part * 1_000_000n) / whole) / 10_000;
}
