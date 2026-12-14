import { getTranslations } from "next-intl/server";
import { LanguageSwitcher } from "@/components/auth/language-switcher";
import { Link } from "@/i18n/routing";

export default async function VerifyEmail({
  searchParams,
}: PageProps<"/[locale]/verify-email">) {
  const { purpose } = await searchParams;
  const recovery = purpose === "recovery";
  const t = await getTranslations("auth");
  return (
    <>
      <h1 className="text-h1 font-semibold">{t("titles.inbox")}</h1>
      <p className="text-muted">
        {t(recovery ? "notices.recoverySent" : "notices.confirmationSent")}
      </p>
      <nav
        className="flex flex-wrap gap-x-4"
        aria-label={t("links.navigation")}
      >
        <Link
          href="/login"
          className="inline-flex min-h-11 items-center text-primary underline underline-offset-4"
        >
          {t("links.login")}
        </Link>
        <LanguageSwitcher
          pathname={
            recovery ? "/verify-email?purpose=recovery" : "/verify-email"
          }
        />
      </nav>
    </>
  );
}
