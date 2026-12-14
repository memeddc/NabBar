import "client-only";

import { createClient } from "@supabase/supabase-js";

// Pass only the tenant's public URL and anon key. Authenticated access uses the
// server client so the browser never reads the HttpOnly session.
export function createBrowserClient(url: string, anonKey: string) {
  return createClient(url, anonKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false,
    },
  });
}
