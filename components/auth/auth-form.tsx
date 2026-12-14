"use client";

import { useActionState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { submitAuth } from "@/server/actions/auth";
import type { AuthMode } from "@/lib/validation/auth";

export function AuthForm({ mode, token }: { mode: AuthMode; token?: string }) {
  const locale = useLocale();
  const t = useTranslations();
  const [result, formAction, pending] = useActionState(
    submitAuth.bind(null, locale, mode),
    null,
  );
  const showEmail =
    mode === "login" || mode === "register" || mode === "forgot";
  const showPassword =
    mode === "login" || mode === "register" || mode === "reset";
  const input =
    "min-h-11 w-full rounded-md border border-text-muted bg-surface-muted px-3 text-base";

  return (
    <form action={formAction} className="space-y-4">
      {token && <input type="hidden" name="token" value={token} />}
      {showEmail && (
        <label className="block space-y-1">
          <span className="block font-semibold">{t("auth.fields.email")}</span>
          <input
            className={input}
            type="email"
            name="email"
            autoComplete="email"
            maxLength={254}
            required
          />
        </label>
      )}
      {showPassword && (
        <label className="block space-y-1">
          <span className="block font-semibold">
            {t("auth.fields.password")}
          </span>
          <input
            className={input}
            type="password"
            name="password"
            autoComplete={
              mode === "login" ? "current-password" : "new-password"
            }
            minLength={mode === "login" ? undefined : 10}
            maxLength={mode === "login" ? 256 : 72}
            required
          />
        </label>
      )}
      {result && !result.ok && (
        <p role="alert" className="text-danger">
          {t(result.error.messageKey)}
        </p>
      )}
      <Button type="submit" disabled={pending} className="min-h-11 w-full">
        {pending ? t("auth.fields.pending") : t(`auth.buttons.${mode}`)}
      </Button>
    </form>
  );
}
