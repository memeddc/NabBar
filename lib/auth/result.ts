import "server-only";

import { ZodError } from "zod";

const messageKeys = {
  invalid_input: "validation.invalid",
  invalid_email: "validation.email",
  invalid_password: "validation.password",
  not_authenticated: "auth.errors.notAuthenticated",
  not_verified: "auth.errors.notVerified",
  forbidden: "auth.errors.forbidden",
  invalid_credentials: "auth.errors.credentials",
  invalid_link: "auth.errors.link",
  recovery_failed: "auth.errors.recovery",
  internal: "auth.errors.unavailable",
} as const;

export type ErrorCode = keyof typeof messageKeys;
export type Result<T> =
  | { ok: true; data: T }
  | {
      ok: false;
      error: { code: ErrorCode; messageKey: (typeof messageKeys)[ErrorCode] };
    };

export class AppError extends Error {
  constructor(readonly code: ErrorCode) {
    super(code);
  }
}

export async function action<T>(
  operation: () => Promise<T>,
): Promise<Result<T>> {
  try {
    return { ok: true, data: await operation() };
  } catch (error) {
    let code: ErrorCode = "internal";
    if (error instanceof AppError) code = error.code;
    else if (error instanceof ZodError) {
      const field = error.issues[0]?.path[0];
      if (field === "email") code = "invalid_email";
      else if (field === "password") code = "invalid_password";
      else code = "invalid_input";
    } else {
      console.warn("Auth action failed unexpectedly");
    }
    return { ok: false, error: { code, messageKey: messageKeys[code] } };
  }
}
