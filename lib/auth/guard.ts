import "server-only";

import { createClient } from "@/lib/supabase/server";
import { AppError } from "./result";

export async function requireUser({ writable = false } = {}) {
  const supabase = await createClient({ writable });
  if (!supabase) throw new AppError("not_authenticated");
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();
  if (error || !user) throw new AppError("not_authenticated");
  if (!user.email_confirmed_at) throw new AppError("not_verified");
  return { user, supabase };
}

// Authorization fails closed until the corresponding schema and policies exist.
export async function requireMember(): Promise<never> {
  await requireUser();
  throw new AppError("forbidden");
}

export async function requireAdmin(): Promise<never> {
  await requireUser();
  throw new AppError("forbidden");
}
