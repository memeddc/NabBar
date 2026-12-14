"use client";

import { useLocale, useTranslations } from "next-intl";
import { useId } from "react";
import { parseLocaleInput } from "@/lib/money";
import { AmountText } from "./amount-text";

export function AmountInput({
  label,
  currency,
  value,
  onChange,
}: {
  label: string;
  currency: string;
  value: string;
  onChange: (value: string, amountMinor: bigint | null) => void;
}) {
  const id = useId();
  const locale = useLocale();
  const t = useTranslations("money");
  const amountMinor = parseLocaleInput(value, locale, currency);
  const invalid = value.trim() !== "" && amountMinor === null;
  return (
    <div className="space-y-1">
      <label htmlFor={id} className="block font-semibold">
        {label}
      </label>
      <input
        id={id}
        className="min-h-11 w-full rounded-md border border-text-muted bg-surface-muted px-3 text-base tabular-nums"
        inputMode="decimal"
        autoComplete="off"
        value={value}
        onChange={(event) =>
          onChange(
            event.target.value,
            parseLocaleInput(event.target.value, locale, currency),
          )
        }
        aria-invalid={invalid || undefined}
        aria-describedby={`${id}-preview`}
      />
      <p
        id={`${id}-preview`}
        aria-live="polite"
        className={invalid ? "text-danger" : "text-muted"}
      >
        {invalid
          ? t("invalid")
          : amountMinor !== null && (
              <AmountText money={{ amountMinor, currency }} />
            )}
      </p>
    </div>
  );
}
