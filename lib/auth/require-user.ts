import "server-only";
import { redirect } from "next/navigation";
import { createAuthClient } from "../supabase/server";
import { readAccountAccess } from "./access";
import { canonicalizeAuthPage } from "./canonical-page";

export async function requireUser(locale: "en" | "id") {
  await canonicalizeAuthPage();
  const access = await readAccountAccess(await createAuthClient(true));
  if (access.status !== "allowed")
    redirect(
      `/${locale}/${access.status === "denied" ? "access-denied" : "login"}`,
    );
  return access.user;
}
