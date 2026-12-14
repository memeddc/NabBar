import "server-only";

import { createServerClient, type CookieMethodsServer } from "@supabase/ssr";
import { cookies } from "next/headers";
import { resolveTenant } from "@/lib/tenant";

export const sessionCookieName = "nabbar-session";

export function createRequestClient(cookieMethods: CookieMethodsServer) {
  const { supabaseUrl, supabaseAnonKey } = resolveTenant();
  if (!supabaseUrl || !supabaseAnonKey) return null;

  return createServerClient(supabaseUrl, supabaseAnonKey, {
    cookieOptions: {
      name: sessionCookieName,
      httpOnly: true,
      secure: true,
      sameSite: "lax",
      path: "/",
    },
    cookies: cookieMethods,
  });
}

export async function createClient({ writable = false } = {}) {
  const store = await cookies();
  return createRequestClient({
    getAll: () => store.getAll(),
    ...(writable && {
      setAll: (updates) => {
        for (const { name, value, options } of updates)
          store.set(name, value, options);
      },
    }),
  });
}
