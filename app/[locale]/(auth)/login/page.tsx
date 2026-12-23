import { getTranslations } from "next-intl/server";
import { AuthForm } from "../../../../components/auth-form";
import { Link } from "../../../../i18n/navigation";

export default async function LoginPage() {
  const t = await getTranslations("auth");
  return (
    <>
      <h1 className="text-2xl font-semibold tracking-tight">
        {t("loginTitle")}
      </h1>
      <p className="mt-3 text-body text-muted">{t("loginDescription")}</p>
      <AuthForm mode="login" />
      <Link
        href="/signup"
        className="mt-4 inline-flex min-h-11 items-center rounded-control px-2 text-body font-semibold text-primary underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4"
      >
        {t("backSignup")}
      </Link>
    </>
  );
}
