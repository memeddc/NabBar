import "server-only";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { canonicalAuthUrl } from "./canonical-url";
import { getSupabaseConfig } from "../supabase/config";

export async function canonicalizeAuthPage() {
  const incoming = await headers();
  const requestUrl = incoming.get("x-auth-url");
  if (!requestUrl) return;
  const canonical = canonicalAuthUrl(
    requestUrl,
    getSupabaseConfig().appUrl,
    incoming.get("host"),
  );
  if (canonical) redirect(canonical.href);
}
