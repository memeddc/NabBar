import { getLocale } from "next-intl/server";
import { redirect } from "next/navigation";
import { requireUser } from "@/lib/auth/guard";
import { AppError } from "@/lib/auth/result";

export default async function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const locale = await getLocale();
  try {
    await requireUser();
  } catch (error) {
    if (!(error instanceof AppError)) throw error;
    redirect(
      `/${locale}/${error.code === "not_verified" ? "verify-email" : "login"}`,
    );
  }
  return children;
}
