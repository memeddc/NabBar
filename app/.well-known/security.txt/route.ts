import "server-only";

import { z } from "zod";

export function GET() {
  const contact = z.email().safeParse(process.env.SECURITY_CONTACT_EMAIL);
  if (!contact.success) return new Response(null, { status: 404 });
  const expires = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);
  const body = `Contact: mailto:${contact.data}\nExpires: ${expires.toISOString()}\nPreferred-Languages: en, id\n`;
  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
