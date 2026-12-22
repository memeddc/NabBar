import localFont from "next/font/local";

export const jakarta = localFont({
  src: "./plus-jakarta-sans.ttf",
  variable: "--font-jakarta",
  display: "swap",
  weight: "200 800",
  fallback: ["system-ui"],
});
