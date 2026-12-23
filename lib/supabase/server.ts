import "server-only";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { getSupabaseConfig } from "./config";

// Only used in mutation handlers, where Next permits writing refreshed cookies.
export async function createAuthClient() {
  const config = getSupabaseConfig();
  const jar = await cookies();
  return createServerClient(config.url, config.publishableKey, {
    cookieOptions: {
      httpOnly: true,
      secure: new URL(config.appUrl).protocol === "https:",
      sameSite: "lax",
      path: "/",
    },
    cookies: {
      getAll: () => jar.getAll(),
      setAll: (items) => {
        for (const { name, value, options } of items)
          jar.set(name, value, options);
      },
    },
  });
}
