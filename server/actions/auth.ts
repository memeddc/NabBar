"use server";

import "server-only";

import { redirect } from "next/navigation";
import { requireUser } from "@/lib/auth/guard";
import { requireAppOrigin } from "@/lib/auth/origin";
import { action, AppError, type Result } from "@/lib/auth/result";
import { createClient } from "@/lib/supabase/server";
import {
  authSchemas,
  localeSchema,
  type AuthMode,
} from "@/lib/validation/auth";
import { z } from "zod";

const authMode = z.enum([
  "register",
  "login",
  "forgot",
  "confirm",
  "reset",
  "logout",
]);
const formKeys = ["email", "password", "token"];

export async function submitAuth(
  requestedLocale: string,
  requestedMode: AuthMode,
  _previous: Result<never> | null,
  form: FormData,
): Promise<Result<never>> {
  const result = await action(async () => {
    const locale = localeSchema.parse(requestedLocale);
    const mode = authMode.parse(requestedMode);
    const fields = Object.fromEntries(
      [...form.entries()].filter(([key]) => !key.startsWith("$ACTION_")),
    );
    for (const key of formKeys) {
      if (form.getAll(key).length > 1) throw new AppError("invalid_input");
    }

    const origin = await requireAppOrigin();
    const callback = `${origin}/${locale}/callback`;
    const auth = (await createClient({ writable: true }))?.auth;
    if (!auth) throw new AppError("internal");

    switch (mode) {
      case "register": {
        const credentials = authSchemas.register.parse(fields);
        const { error } = await auth.signUp({
          ...credentials,
          options: { emailRedirectTo: callback, data: { locale } },
        });
        if (
          error &&
          !["user_already_exists", "over_email_send_rate_limit"].includes(
            error.code ?? "",
          )
        ) {
          throw new AppError("internal");
        }
        return `/${locale}/verify-email`;
      }
      case "login": {
        const credentials = authSchemas.login.parse(fields);
        const { data, error } = await auth.signInWithPassword(credentials);
        if (error?.code === "email_not_confirmed")
          throw new AppError("invalid_credentials");
        if (error || !data.user?.email_confirmed_at)
          throw new AppError("invalid_credentials");
        return `/${locale}/dashboard`;
      }
      case "forgot": {
        const { email } = authSchemas.forgot.parse(fields);
        // Keep the same response for unknown accounts, throttled requests and delivery outcomes.
        await auth.resetPasswordForEmail(email, { redirectTo: callback });
        return `/${locale}/verify-email?purpose=recovery`;
      }
      case "confirm": {
        const { token } = authSchemas.confirm.parse(fields);
        const { error } = await auth.verifyOtp({
          token_hash: token,
          type: "email",
        });
        if (error) throw new AppError("invalid_link");
        await auth.signOut({ scope: "local" });
        return `/${locale}/login?verified=1`;
      }
      case "reset": {
        const { token, password } = authSchemas.reset.parse(fields);
        const { error: verifyError } = await auth.verifyOtp({
          token_hash: token,
          type: "recovery",
        });
        if (verifyError) throw new AppError("invalid_link");
        const { error: updateError } = await auth.updateUser({ password });
        if (updateError) {
          await auth.signOut({ scope: "local" });
          throw new AppError("recovery_failed");
        }
        const { error: signOutError } = await auth.signOut({ scope: "global" });
        if (signOutError) {
          await auth.signOut({ scope: "local" });
          throw new AppError("recovery_failed");
        }
        return `/${locale}/login?reset=1`;
      }
      case "logout": {
        authSchemas.logout.parse(fields);
        const { supabase } = await requireUser({ writable: true });
        const { error } = await supabase.auth.signOut({ scope: "local" });
        if (error) throw new AppError("internal");
        return `/${locale}/login`;
      }
    }
  });
  if (!result.ok) return result;
  redirect(result.data);
}
