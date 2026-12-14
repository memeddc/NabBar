import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { getLocale, getTranslations } from "next-intl/server";
import { headers } from "next/headers";
import { ThemeProvider } from "next-themes";
import { appColors } from "./app-presentation";
import "./globals.css";

const jakarta = localFont({
  src: "./fonts/plus-jakarta-sans.ttf",
  weight: "200 800",
  display: "swap",
  variable: "--font-jakarta",
});

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("foundation.app");
  return {
    title: t("name"),
    description: t("description"),
    manifest: "/manifest.webmanifest",
    icons: { apple: "/icons/apple-touch-icon.png" },
    appleWebApp: { capable: true, title: t("shortName") },
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: appColors.light.theme },
    { media: "(prefers-color-scheme: dark)", color: appColors.dark.theme },
  ],
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const locale = await getLocale();
  const nonce = (await headers()).get("x-nonce") ?? undefined;

  return (
    <html lang={locale} suppressHydrationWarning className={jakarta.variable}>
      <body>
        <ThemeProvider attribute="class" nonce={nonce}>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
