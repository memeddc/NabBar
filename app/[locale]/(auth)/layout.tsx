import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/routing";
import { Card, CardContent } from "@/components/ui/card";

export default async function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const t = await getTranslations("foundation.app");
  return (
    <main className="mx-auto max-w-lg space-y-4 px-4 py-6 md:px-6">
      <Link
        href="/"
        className="inline-flex min-h-11 items-center gap-3 text-h3 font-semibold text-primary"
      >
        <svg
          aria-hidden="true"
          width="36"
          height="36"
          viewBox="0 0 36 36"
          fill="none"
          className="rounded-md bg-primary-soft"
        >
          <path
            d="M10 17a8 8 0 0 1 16 0v4a8 8 0 0 1-16 0v-4Z"
            stroke="currentColor"
            strokeWidth="2"
          />
          <path
            d="M15 17h.01M21 17h.01M15 22q3 3 6 0"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
        {t("name")}
      </Link>
      <Card className="gap-0 bg-surface py-0 shadow-card dark:shadow-none">
        <CardContent className="space-y-4 p-4 md:p-5">{children}</CardContent>
      </Card>
    </main>
  );
}
