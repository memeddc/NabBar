import { z } from "zod";

export const signupSchema = z.strictObject({
  locale: z.enum(["en", "id"]),
  email: z.email().max(254).trim(),
  password: z.string().min(10).max(128),
});

export const confirmationSchema = z.strictObject({
  locale: z.enum(["en", "id"]),
  tokenHash: z.string().regex(/^[a-f0-9]{64}$/i),
});
