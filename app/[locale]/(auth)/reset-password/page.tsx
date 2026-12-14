import { AuthScreen } from "@/components/auth/auth-screen";
import { authSchemas } from "@/lib/validation/auth";

export default async function ResetPassword({
  searchParams,
}: PageProps<"/[locale]/reset-password">) {
  const { token_hash } = await searchParams;
  const parsed = authSchemas.confirm.safeParse({ token: token_hash });
  return (
    <AuthScreen
      mode="reset"
      token={parsed.success ? parsed.data.token : undefined}
    />
  );
}
