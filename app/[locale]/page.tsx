import { getTranslations } from "next-intl/server";
import { LanguageSwitcher } from "../../components/language-switcher";
import { ThemePicker } from "../../components/theme-picker";
import { Link } from "../../i18n/navigation";

export default async function HomePage() {
  const t = await getTranslations("home");
  const app = await getTranslations("app");
  return (
    <div className="mx-auto flex min-h-svh w-full max-w-[1200px] flex-col px-4 sm:px-6">
      <header className="flex flex-col items-start justify-between gap-4 py-6 sm:flex-row sm:items-center sm:py-8">
        <div className="flex items-center gap-3">
          <span className="flex size-10 items-center justify-center rounded-control bg-primary text-primary-foreground">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              className="size-6"
            >
              <circle cx="9" cy="12" r="5" />
              <circle cx="15" cy="12" r="5" />
            </svg>
          </span>
          <span className="text-h3 font-semibold tracking-tight">
            {app("brand")}
          </span>
        </div>
        <LanguageSwitcher />
      </header>

      <main className="flex flex-1 items-center justify-center py-6 sm:py-10">
        <section
          aria-labelledby="welcome-title"
          className="w-full max-w-[680px] rounded-card border border-border bg-surface shadow-card"
        >
          <div className="border-b border-border p-6 sm:p-10">
            <p className="mb-6 inline-flex items-center gap-2 text-small font-semibold text-celebrate">
              <span
                aria-hidden="true"
                className="size-1.5 rounded-full bg-current"
              />
              {t("eyebrow")}
            </p>
            <h1
              id="welcome-title"
              className="max-w-[24ch] text-display font-semibold tracking-tight text-text"
            >
              {t.rich("title", { br: () => <br /> })}
            </h1>
            <p className="mt-4 max-w-[45ch] text-body text-muted">
              {t("description")}
            </p>
            <Link
              href="/signup"
              className="mt-6 inline-flex min-h-12 items-center justify-center rounded-control bg-primary px-5 py-3 text-body font-semibold text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            >
              {t("signup")}
            </Link>
            <Link
              href="/login"
              className="mt-4 ml-3 inline-flex min-h-12 items-center justify-center rounded-control px-4 py-3 text-body font-semibold text-primary underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4"
            >
              {t("login")}
            </Link>
          </div>

          <div className="p-6 sm:p-10">
            <ThemePicker />
          </div>
        </section>
      </main>

      <footer className="pt-4 pb-6 text-center text-small text-muted">
        {t("footer")}
      </footer>
    </div>
  );
}
