import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "../i18n/navigation";
import { routing } from "../i18n/routing";

export async function LanguageSwitcher() {
  const locale = await getLocale();
  const t = await getTranslations("language");

  return (
    <nav
      aria-label={t("label")}
      className="flex gap-1 rounded-control border border-border bg-surface p-1 text-small font-semibold"
    >
      {routing.locales.map((language) => (
        <Link
          key={language}
          href="/"
          locale={language}
          lang={language}
          aria-current={locale === language ? "page" : undefined}
          className="flex min-h-11 min-w-11 items-center justify-center rounded-lg px-3 text-muted aria-[current=page]:bg-primary-soft aria-[current=page]:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          {t(language)}
        </Link>
      ))}
    </nav>
  );
}
