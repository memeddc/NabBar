import { useLocale, useTranslations } from "next-intl";
import { format, type Money } from "@/lib/money";
import { cn } from "@/lib/utils";

export function AmountText({
  money,
  hidden = false,
  className,
}: {
  money: Money;
  hidden?: boolean;
  className?: string;
}) {
  const locale = useLocale();
  const t = useTranslations("money");
  return (
    <span className={cn("tabular-nums", className)}>
      {hidden ? (
        <>
          <span aria-hidden="true">•••••</span>
          <span className="sr-only">{t("hidden")}</span>
        </>
      ) : (
        format(money, locale)
      )}
    </span>
  );
}
