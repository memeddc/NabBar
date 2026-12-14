import { WifiOff } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default async function OfflinePage() {
  const t = await getTranslations("foundation.offline");

  return (
    <main className="mx-auto max-w-lg px-4 py-6 md:px-6">
      <Card className="gap-0 bg-surface py-0 shadow-card dark:shadow-none">
        <CardContent className="space-y-4 p-4 md:p-5">
          <WifiOff aria-hidden="true" className="size-6 text-primary" />
          <h1 className="text-h1 font-semibold">{t("title")}</h1>
          <p className="text-muted">{t("description")}</p>
          <Button asChild className="min-h-11">
            {/* Retry the top-level navigation so it works without the client router. */}
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a href="/">{t("retry")}</a>
          </Button>
        </CardContent>
      </Card>
    </main>
  );
}
