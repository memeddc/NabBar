import { getLocale, getTranslations } from "next-intl/server";
import { NotFoundContent } from "../../components/not-found-content";

export default async function NotFound() {
  const locale = await getLocale();
  const t = await getTranslations("notFound");
  return (
    <NotFoundContent
      title={t("title")}
      description={t("description")}
      backLabel={t("back")}
      href={`/${locale}`}
    />
  );
}
