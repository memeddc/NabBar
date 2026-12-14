import {
  ArrowRight,
  CircleAlert,
  CircleCheck,
  CircleX,
  Sparkles,
} from "lucide-react";
import Image from "next/image";
import NextLink from "next/link";
import { getTranslations } from "next-intl/server";
import { LanguageSwitcher } from "@/components/auth/language-switcher";
import { Link } from "@/i18n/routing";
import { ThemeToggle } from "@/components/foundation/theme-toggle";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default async function HomePage() {
  const t = await getTranslations("foundation");
  const auth = await getTranslations("auth.links");

  return (
    <main className="mx-auto max-w-[1200px] space-y-6 px-4 pt-6 pb-10 md:px-6">
      <header className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Image
            src="/icons/vow-192.png"
            alt=""
            width={44}
            height={44}
            className="rounded-md"
            unoptimized
          />
          <span className="text-h3 font-semibold">{t("app.name")}</span>
        </div>
        <div className="flex shrink-0 items-center gap-3">
          <LanguageSwitcher pathname="/" />
          <ThemeToggle light={t("theme.light")} dark={t("theme.dark")} />
        </div>
      </header>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-12">
        <Card className="gap-0 bg-surface py-0 shadow-card lg:col-span-8 dark:shadow-none">
          <CardContent className="space-y-6 p-4 md:p-5">
            <div className="space-y-3">
              <span className="inline-flex items-center gap-2 rounded-full bg-surface-muted px-3 py-1 text-small font-semibold text-celebrate">
                <Sparkles aria-hidden="true" className="size-4" />
                {t("home.celebrate")}
              </span>
              <h1 className="text-h1 font-semibold">{t("home.title")}</h1>
              <p className="text-muted">{t("home.description")}</p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Button asChild className="min-h-11">
                <Link href="/login">{auth("login")}</Link>
              </Button>
              <Button asChild variant="link" className="min-h-11">
                <NextLink href="/offline" prefetch={false}>
                  {t("home.offlineLink")}
                  <ArrowRight aria-hidden="true" />
                </NextLink>
              </Button>
            </div>
          </CardContent>
        </Card>
        <Card className="gap-0 bg-surface py-0 shadow-card lg:col-span-4 dark:shadow-none">
          <CardContent className="space-y-4 p-4 md:p-5">
            <h2 className="text-h2 font-semibold">{t("home.statusTitle")}</h2>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-success">
                <CircleCheck aria-hidden="true" className="size-4" />
                {t("home.success")}
              </li>
              <li className="flex items-center gap-2 text-warning">
                <CircleAlert aria-hidden="true" className="size-4" />
                {t("home.warning")}
              </li>
              <li className="flex items-center gap-2 text-danger">
                <CircleX aria-hidden="true" className="size-4" />
                {t("home.danger")}
              </li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
