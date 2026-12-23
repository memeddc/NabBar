import { NextRequest, NextResponse } from "next/server";
import { acceptsAuthRequest, readAuthBody } from "../../../../lib/auth/http";
import { logoutSchema } from "../../../../lib/auth/validation";
import { createAuthClient } from "../../../../lib/supabase/server";

export async function POST(request: NextRequest) {
  if (!acceptsAuthRequest(request))
    return NextResponse.json({ code: "requestRejected" }, { status: 403 });
  if (!logoutSchema.safeParse(await readAuthBody(request)).success)
    return NextResponse.json({ code: "requestRejected" }, { status: 400 });
  try {
    // Logout must also work when a user no longer has profile access.
    const { error } = await (
      await createAuthClient()
    ).auth.signOut({ scope: "local" });
    if (error)
      return NextResponse.json({ code: "unavailable" }, { status: 503 });
    return NextResponse.json({ code: "signedOut" });
  } catch {
    return NextResponse.json({ code: "unavailable" }, { status: 503 });
  }
}
