import { AuthScreen } from "@/components/auth/auth-screen";
import { redirect } from "next/navigation";
import { authSchemas, localeSchema } from "@/lib/validation/auth";

export default async function Callback({
  searchParams,
  params,
}: PageProps<"/[locale]/callback">) {
  const { token_hash, type } = await searchParams;
  const parsed = authSchemas.confirm.safeParse({ token: token_hash });
  const locale = localeSchema.parse((await params).locale);
  if (parsed.success && type === "recovery") {
    const query = new URLSearchParams({ token_hash: parsed.data.token });
    redirect(`/${locale}/reset-password?${query}`);
  }
  return (
    <AuthScreen
      mode="confirm"
      token={parsed.success && type === "email" ? parsed.data.token : undefined}
    />
  );
}
