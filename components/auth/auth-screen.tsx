import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/routing";
import { AuthForm } from "./auth-form";
import { LanguageSwitcher } from "./language-switcher";

const screens = {
  login: { route: "/login", links: ["register", "forgot"] },
  register: { route: "/register", links: ["login"] },
  forgot: { route: "/forgot-password", links: ["login"] },
  confirm: { route: "/callback", links: ["login"] },
  reset: { route: "/reset-password", links: ["forgot"] },
} as const;
const paths = {
  login: "/login",
  register: "/register",
  forgot: "/forgot-password",
} as const;

export async function AuthScreen({
  mode,
  token,
  notice,
}: {
  mode: keyof typeof screens;
  token?: string;
  notice?: "verified" | "passwordSet";
}) {
  const t = await getTranslations("auth");
  const screen = screens[mode];
  const takesToken = mode === "confirm" || mode === "reset";
  return (
    <>
      <h1 className="text-h1 font-semibold">{t(`titles.${mode}`)}</h1>
      {notice && (
        <p role="status" className="text-success">
          {t(`notices.${notice}`)}
        </p>
      )}
      {takesToken && !token ? (
        <p role="alert" className="text-danger">
          {t("errors.link")}
        </p>
      ) : (
        <AuthForm mode={mode} token={token} />
      )}
      <nav
        aria-label={t("links.navigation")}
        className="flex flex-wrap gap-x-4"
      >
        {screen.links.map((name) => (
          <Link
            key={name}
            className="inline-flex min-h-11 items-center text-primary underline underline-offset-4"
            href={paths[name]}
          >
            {t(`links.${name}`)}
          </Link>
        ))}
        {!takesToken && <LanguageSwitcher pathname={screen.route} />}
      </nav>
    </>
  );
}
