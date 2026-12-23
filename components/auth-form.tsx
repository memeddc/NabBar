"use client";

import { useRef, useState, type FormEvent } from "react";
import { useLocale, useTranslations } from "next-intl";
import { useRouter } from "next/navigation";

type Props = { mode: "signup" | "confirm" | "login" };

export function AuthForm({ mode }: Props) {
  const t = useTranslations("auth");
  const locale = useLocale();
  const router = useRouter();
  const token = useRef("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<
    | "invalid"
    | "invalidLink"
    | "loginFailed"
    | "rateLimited"
    | "requestRejected"
    | "unavailable"
    | null
  >(null);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    setPending(true);
    setError(null);
    const form = new FormData(event.currentTarget);
    if (mode === "confirm" && !token.current) {
      token.current =
        new URLSearchParams(window.location.hash.slice(1)).get("token_hash") ??
        "";
      window.history.replaceState(null, "", window.location.pathname);
    }
    const body =
      mode === "confirm"
        ? { locale, tokenHash: token.current }
        : { locale, email: form.get("email"), password: form.get("password") };
    try {
      const response = await fetch(`/api/auth/${mode}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
        cache: "no-store",
      });
      const result: { code?: string } = await response.json();
      if (response.ok) {
        if (mode === "login") {
          // Start a new document so private router state belongs to this session.
          window.location.replace(`/${locale}/account`);
          return;
        }
        router.replace(
          `/${locale}/${mode === "signup" ? "check-email" : "confirmed"}`,
        );
        return;
      }
      setError(
        result.code === "invalid" ||
          result.code === "loginFailed" ||
          result.code === "requestRejected" ||
          result.code === "invalidLink" ||
          result.code === "rateLimited"
          ? result.code
          : "unavailable",
      );
    } catch {
      setError("unavailable");
    } finally {
      setPending(false);
    }
  }

  return (
    <form
      method="post"
      action={`/api/auth/${mode}`}
      onSubmit={submit}
      aria-busy={pending}
      className="mt-6 space-y-5"
    >
      {mode !== "confirm" && (
        <>
          <div>
            <label
              htmlFor="email"
              className="mb-2 block text-body font-semibold"
            >
              {t("email")}
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              maxLength={254}
              className="min-h-12 w-full rounded-control border border-muted bg-background px-3 text-body outline-none focus-visible:ring-2 focus-visible:ring-primary"
            />
          </div>
          <div>
            <label
              htmlFor="password"
              className="mb-2 block text-body font-semibold"
            >
              {t("password")}
            </label>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete={
                mode === "login" ? "current-password" : "new-password"
              }
              required
              minLength={10}
              maxLength={128}
              aria-describedby={mode === "signup" ? "password-hint" : undefined}
              className="min-h-12 w-full rounded-control border border-muted bg-background px-3 text-body outline-none focus-visible:ring-2 focus-visible:ring-primary"
            />
            {mode === "signup" && (
              <p id="password-hint" className="mt-2 text-small text-muted">
                {t("passwordHint")}
              </p>
            )}
          </div>
        </>
      )}
      {error && (
        <p role="alert" className="text-body text-celebrate">
          {t(error)}
        </p>
      )}
      <button
        type="submit"
        disabled={pending}
        className="min-h-12 w-full rounded-control bg-primary px-4 py-3 text-body font-semibold text-primary-foreground outline-none transition-opacity focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface disabled:opacity-60 motion-reduce:transition-none"
      >
        {pending
          ? t("working")
          : t(
              mode === "signup"
                ? "signupButton"
                : mode === "login"
                  ? "loginButton"
                  : "confirmButton",
            )}
      </button>
      <noscript>
        <p className="text-small text-muted">{t("javascript")}</p>
      </noscript>
    </form>
  );
}
