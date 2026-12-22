import { createTranslator } from "next-intl";
import { NotFoundContent } from "../components/not-found-content";
import messages from "../messages/en.json";
import { jakarta } from "./fonts/font";
import "./globals.css";

export default function GlobalNotFound() {
  const t = createTranslator({ locale: "en", messages, namespace: "notFound" });
  return (
    <html lang="en" className={jakarta.variable}>
      <body className="font-sans antialiased">
        <NotFoundContent
          title={t("title")}
          description={t("description")}
          backLabel={t("back")}
          href="/en"
        />
      </body>
    </html>
  );
}
