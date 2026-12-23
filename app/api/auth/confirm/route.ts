import { NextRequest, NextResponse } from "next/server";
import { acceptsAuthRequest, readAuthBody } from "../../../../lib/auth/http";
import { confirmationSchema } from "../../../../lib/auth/validation";
import { createAuthClient } from "../../../../lib/supabase/server";

export async function POST(request: NextRequest) {
  if (!acceptsAuthRequest(request))
    return NextResponse.json({ code: "requestRejected" }, { status: 403 });
  const parsed = confirmationSchema.safeParse(await readAuthBody(request));
  if (!parsed.success)
    return NextResponse.json({ code: "invalidLink" }, { status: 400 });
  try {
    const client = await createAuthClient();
    const { error } = await client.auth.verifyOtp({
      token_hash: parsed.data.tokenHash,
      type: "email",
    });
    if (error)
      return NextResponse.json({ code: "invalidLink" }, { status: 400 });
    const {
      data: { user },
      error: userError,
    } = await client.auth.getUser();
    const { data: profile, error: profileError } = user
      ? await client
          .from("profiles")
          .select("id, is_blocked")
          .eq("id", user.id)
          .maybeSingle()
      : { data: null, error: null };
    if (
      userError ||
      !user?.email_confirmed_at ||
      profileError ||
      !profile ||
      profile.is_blocked
    ) {
      await client.auth.signOut({ scope: "local" });
      return NextResponse.json({ code: "unavailable" }, { status: 503 });
    }
    return NextResponse.json({ code: "confirmed" });
  } catch {
    return NextResponse.json({ code: "unavailable" }, { status: 503 });
  }
}
