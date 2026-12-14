import { getLocale, getTranslations } from "next-intl/server";
import { getPathname } from "@/i18n/routing";

export async function LanguageSwitcher({ pathname }: { pathname: string }) {
  const locale = await getLocale();
  const t = await getTranslations("language");
  const target = locale === "en" ? "id" : "en";
  return (
    // Load a new document so its language and CSP nonce match the new locale.
    <a
      href={getPathname({ href: pathname, locale: target })}
      className="inline-flex min-h-11 min-w-11 items-center justify-center text-primary underline underline-offset-4"
      aria-label={t(target)}
    >
      <span aria-hidden="true">{target.toUpperCase()}</span>
    </a>
  );
}
