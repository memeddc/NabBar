import { defineRouting } from "next-intl/routing";
import { createNavigation } from "next-intl/navigation";

export const routing = defineRouting({
  locales: ["en", "id"],
  defaultLocale: "en",
  localePrefix: "always",
  localeCookie: { sameSite: "lax" },
});

export type Locale = (typeof routing.locales)[number];
export const { Link, getPathname } = createNavigation(routing);
