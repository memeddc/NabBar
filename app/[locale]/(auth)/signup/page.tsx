import { getTranslations } from "next-intl/server";
import { AuthForm } from "../../../../components/auth-form";

export default async function SignupPage() {
  const t = await getTranslations("auth");
  return (
    <>
      <h1 className="text-2xl font-semibold tracking-tight">
        {t("signupTitle")}
      </h1>
      <p className="mt-3 text-body text-muted">{t("signupDescription")}</p>
      <AuthForm mode="signup" />
    </>
  );
}
