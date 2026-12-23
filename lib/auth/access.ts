import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "../supabase/database.types";

export async function readAccountAccess(client: SupabaseClient<Database>) {
  const {
    data: { user },
    error,
  } = await client.auth.getUser();
  if (error || !user?.email_confirmed_at || user.is_anonymous)
    return { status: "anonymous" } as const;
  const { data: profile, error: profileError } = await client
    .from("profiles")
    .select("id, is_blocked")
    .eq("id", user.id)
    .maybeSingle();
  // RLS hides blocked profiles; missing rows and query failures also deny access.
  if (profileError || !profile || profile.is_blocked)
    return { status: "denied" } as const;
  return { status: "allowed", user } as const;
}
