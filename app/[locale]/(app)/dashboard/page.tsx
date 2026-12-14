import { getTranslations } from "next-intl/server";
import { AuthForm } from "@/components/auth/auth-form";
import { LanguageSwitcher } from "@/components/auth/language-switcher";
import { requireUser } from "@/lib/auth/guard";

export default async function Dashboard() {
  await requireUser();
  const t = await getTranslations("auth");
  return (
    <main className="mx-auto max-w-lg space-y-4 px-4 py-6">
      <h1 className="text-h1 font-semibold">{t("titles.dashboard")}</h1>
      <LanguageSwitcher pathname="/dashboard" />
      <AuthForm mode="logout" />
    </main>
  );
}
