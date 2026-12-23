"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useLocale, useTranslations } from "next-intl";

export function LogoutButton() {
  const locale = useLocale();
  const t = useTranslations("auth");
  const [pending, setPending] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    // Revalidate restored documents instead of showing a previous private page.
    const revalidate = (event: PageTransitionEvent) => {
      if (event.persisted) window.location.reload();
    };
    window.addEventListener("pageshow", revalidate);
    return () => window.removeEventListener("pageshow", revalidate);
  }, []);

  async function logout(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    setPending(true);
    setFailed(false);
    try {
      const response = await fetch("/api/auth/logout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ locale }),
        cache: "no-store",
      });
      if (!response.ok) throw new Error("logout unavailable");
      // No runtime private caches or push subscriptions exist. Full navigation
      // discards React/router memory; theme and public offline assets stay.
      window.location.replace(`/${locale}/login`);
    } catch {
      setFailed(true);
      setPending(false);
    }
  }

  return (
    <form
      method="post"
      action="/api/auth/logout"
      onSubmit={logout}
      aria-busy={pending}
      className="mt-6 space-y-3"
    >
      {failed && (
        <p role="alert" className="text-body text-celebrate">
          {t("unavailable")}
        </p>
      )}
      <button
        type="submit"
        disabled={pending}
        className="min-h-12 w-full rounded-control bg-primary px-4 py-3 text-body font-semibold text-primary-foreground outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface disabled:opacity-60"
      >
        {pending ? t("working") : t("logoutButton")}
      </button>
      <noscript>
        <p className="text-small text-muted">{t("javascript")}</p>
      </noscript>
    </form>
  );
}
