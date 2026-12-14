import "server-only";

import { headers } from "next/headers";
import { AppError } from "./result";

export async function requireAppOrigin() {
  const configured =
    process.env.NEXT_PUBLIC_APP_URL ||
    (process.env.NODE_ENV !== "production"
      ? "http://127.0.0.1:3000"
      : undefined);
  if (!configured) throw new AppError("internal");
  const origin = new URL(configured).origin;
  if (!/^https?:/.test(origin) || (await headers()).get("origin") !== origin) {
    throw new AppError("forbidden");
  }
  return origin;
}
