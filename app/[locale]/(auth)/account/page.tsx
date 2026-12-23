import { getLocale, getTranslations } from "next-intl/server";
import { requireUser } from "../../../../lib/auth/require-user";
import { LogoutButton } from "../../../../components/logout-button";

export default async function AccountPage() {
  const locale = (await getLocale()) === "id" ? "id" : "en";
  const user = await requireUser(locale);
  const t = await getTranslations("auth");
  return (
    <>
      <h1 className="text-2xl font-semibold tracking-tight">
        {t("accountTitle")}
      </h1>
      <p className="mt-3 text-body text-muted">{t("accountDescription")}</p>
      <dl className="mt-6 space-y-2">
        <dt className="text-small font-semibold text-muted">{t("email")}</dt>
        <dd className="break-all text-body">{user.email}</dd>
      </dl>
      <LogoutButton />
    </>
  );
}
