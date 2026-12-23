import "server-only";
import { createServerClient, type CookieMethodsServer } from "@supabase/ssr";
import { authCookieOptions } from "../auth/cookie-options";
import { getSupabaseConfig } from "./config";
import type { Database } from "./database.types";

// One client per request; all adapters share the same cookie security policy.
export function createCookieClient(cookies: CookieMethodsServer) {
  const config = getSupabaseConfig();
  return createServerClient<Database>(config.url, config.publishableKey, {
    cookieOptions: authCookieOptions(config.appUrl),
    cookies,
  });
}
