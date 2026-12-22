import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("offline");
  return { title: t("title"), robots: { index: false, follow: false } };
}

export default async function OfflinePage() {
  const locale = await getLocale();
  const t = await getTranslations("offline");
  return (
    <main className="flex min-h-svh items-center justify-center px-4 py-10">
      <section
        aria-labelledby="offline-title"
        className="w-full max-w-lg rounded-card border border-border bg-surface p-6 shadow-card sm:p-10"
      >
        <h1 id="offline-title" className="text-display font-semibold">
          {t("title")}
        </h1>
        <p className="mt-4 text-body text-muted">{t("description")}</p>
        <form action={`/${locale}`} method="get">
          <button
            type="submit"
            className="mt-6 inline-flex min-h-11 cursor-pointer items-center rounded-control bg-primary px-4 text-body font-semibold text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
          >
            {t("retry")}
          </button>
        </form>
      </section>
    </main>
  );
}
