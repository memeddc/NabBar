import "server-only";
import { cookies } from "next/headers";
import { createCookieClient } from "./cookie-client";

export async function createAuthClient(readOnly = false) {
  const jar = await cookies();
  // The proxy refreshes before RSC starts rendering; it owns cookie writes.
  if (readOnly) return createCookieClient({ getAll: () => jar.getAll() });
  return createCookieClient({
    getAll: () => jar.getAll(),
    setAll: (items) => {
      for (const { name, value, options } of items)
        jar.set(name, value, options);
    },
  });
}
