import { getTranslations } from "next-intl/server";
import { Link } from "../../../../i18n/navigation";

// Public acknowledgement only; this page grants no application access.
export default async function ConfirmedPage() {
  const t = await getTranslations("auth");
  return (
    <>
      <h1 className="text-2xl font-semibold tracking-tight">
        {t("confirmedTitle")}
      </h1>
      <p className="mt-3 text-body text-muted">{t("confirmedDescription")}</p>
      <Link
        href="/login"
        className="mt-6 inline-flex min-h-11 items-center rounded-control px-2 text-body font-semibold text-primary underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4"
      >
        {t("loginButton")}
      </Link>
    </>
  );
}
