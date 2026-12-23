export function authCookieOptions(appUrl: string) {
  return {
    httpOnly: true,
    secure: new URL(appUrl).protocol === "https:",
    sameSite: "lax" as const,
    path: "/",
  };
}
