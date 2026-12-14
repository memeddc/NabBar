import { AuthScreen } from "@/components/auth/auth-screen";

export default async function Login({
  searchParams,
}: PageProps<"/[locale]/login">) {
  const { verified, reset } = await searchParams;
  return (
    <AuthScreen
      mode="login"
      notice={
        verified === "1"
          ? "verified"
          : reset === "1"
            ? "passwordSet"
            : undefined
      }
    />
  );
}
