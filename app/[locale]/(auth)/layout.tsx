import { getMessages, getTranslations } from "next-intl/server";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { canonicalAuthUrl } from "../../../lib/auth/canonical-url";
import { getSupabaseConfig } from "../../../lib/supabase/config";
import { NextIntlClientProvider } from "next-intl";
import type { ReactNode } from "react";
import { LanguageSwitcher } from "../../../components/language-switcher";
import { Link } from "../../../i18n/navigation";

export default async function AuthLayout({
  children,
}: {
  children: ReactNode;
}) {
  const incoming = await headers();
  const requestUrl = incoming.get("x-auth-url");
  if (requestUrl) {
    const canonical = canonicalAuthUrl(
      requestUrl,
      getSupabaseConfig().appUrl,
      incoming.get("host"),
    );
    if (canonical) redirect(canonical.href);
  }
  const app = await getTranslations("app");
  const t = await getTranslations("auth");
  const messages = await getMessages();
  return (
    <NextIntlClientProvider messages={{ auth: messages.auth }}>
      <div className="mx-auto flex min-h-svh max-w-[1200px] flex-col px-4 sm:px-6">
        <header className="flex flex-wrap items-center justify-between gap-4 py-6 sm:py-8">
          <Link
            href="/"
            className="inline-flex min-h-11 items-center rounded-control px-2 text-h3 font-semibold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
          >
            {app("brand")}
          </Link>
          <LanguageSwitcher />
        </header>
        <main className="flex flex-1 items-center justify-center py-8">
          <section className="w-full max-w-[460px] rounded-card border border-border bg-surface p-6 shadow-card sm:p-8">
            {children}
          </section>
        </main>
        <footer className="py-6 text-center text-small text-muted">
          {t("privateSpace")}
        </footer>
      </div>
    </NextIntlClientProvider>
  );
}
