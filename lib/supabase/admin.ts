import "server-only";

import { createClient } from "@supabase/supabase-js";
import { resolveTenant } from "@/lib/tenant";

// Reserved for authorized server jobs. Request-facing code uses the user's RLS context.
export function createAdminClient() {
  const { supabaseUrl } = resolveTenant();
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!supabaseUrl || !key)
    throw new Error("Supabase admin configuration is unavailable");
  return createClient(supabaseUrl, key, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false,
    },
  });
}
