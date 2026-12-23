import { NextRequest, NextResponse } from "next/server";
import { acceptsAuthRequest, readAuthBody } from "../../../../lib/auth/http";
import { loginSchema } from "../../../../lib/auth/validation";
import { readAccountAccess } from "../../../../lib/auth/access";
import { createAuthClient } from "../../../../lib/supabase/server";

export async function POST(request: NextRequest) {
  if (!acceptsAuthRequest(request))
    return NextResponse.json({ code: "requestRejected" }, { status: 403 });
  const parsed = loginSchema.safeParse(await readAuthBody(request));
  if (!parsed.success)
    return NextResponse.json({ code: "loginFailed" }, { status: 400 });
  try {
    const client = await createAuthClient();
    const { error } = await client.auth.signInWithPassword({
      email: parsed.data.email,
      password: parsed.data.password,
    });
    if (error)
      return NextResponse.json(
        { code: error.status === 429 ? "rateLimited" : "loginFailed" },
        { status: error.status === 429 ? 429 : 400 },
      );
    if ((await readAccountAccess(client)).status !== "allowed") {
      await client.auth.signOut({ scope: "local" });
      return NextResponse.json({ code: "loginFailed" }, { status: 400 });
    }
    return NextResponse.json({ code: "signedIn" });
  } catch {
    return NextResponse.json({ code: "unavailable" }, { status: 503 });
  }
}
