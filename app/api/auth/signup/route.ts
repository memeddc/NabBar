import { NextRequest, NextResponse } from "next/server";
import { acceptsAuthRequest, readAuthBody } from "../../../../lib/auth/http";
import { signupSchema } from "../../../../lib/auth/validation";
import { getSupabaseConfig } from "../../../../lib/supabase/config";
import { createAuthClient } from "../../../../lib/supabase/server";

export async function POST(request: NextRequest) {
  if (!acceptsAuthRequest(request))
    return NextResponse.json({ code: "requestRejected" }, { status: 403 });
  const parsed = signupSchema.safeParse(await readAuthBody(request));
  if (!parsed.success)
    return NextResponse.json({ code: "invalid" }, { status: 400 });
  try {
    const { email, password, locale } = parsed.data;
    const client = await createAuthClient();
    const { data, error } = await client.auth.signUp({
      email,
      password,
      options: {
        data: { locale },
        emailRedirectTo: `${getSupabaseConfig().appUrl}/${locale}/confirm`,
      },
    });
    if (data.session) {
      await client.auth.signOut({ scope: "local" });
      return NextResponse.json({ code: "unavailable" }, { status: 503 });
    }
    if (error) {
      return NextResponse.json(
        { code: error.status === 429 ? "rateLimited" : "unavailable" },
        { status: error.status === 429 ? 429 : 503 },
      );
    }
    return NextResponse.json({ code: "checkEmail" });
  } catch {
    return NextResponse.json({ code: "unavailable" }, { status: 503 });
  }
}
