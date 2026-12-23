import { getTranslations } from "next-intl/server";
import { AuthForm } from "../../../../components/auth-form";

export default async function ConfirmPage() {
  const t = await getTranslations("auth");
  return (
    <>
      <h1 className="text-2xl font-semibold tracking-tight">
        {t("confirmTitle")}
      </h1>
      <p className="mt-3 text-body text-muted">{t("confirmDescription")}</p>
      <AuthForm mode="confirm" />
    </>
  );
}
