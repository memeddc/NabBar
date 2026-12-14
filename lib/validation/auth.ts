import { z } from "zod";
import { routing } from "@/i18n/routing";

const email = z.email().trim().max(254);
const password = z
  .string()
  .min(10)
  .max(72)
  .refine((value) => new TextEncoder().encode(value).length <= 72);
const token = z.string().regex(/^[A-Za-z0-9_-]{16,256}$/);

export const localeSchema = z.enum(routing.locales);
export const authSchemas = {
  register: z.object({ email, password }).strict(),
  login: z.object({ email, password: z.string().min(1).max(256) }).strict(),
  forgot: z.object({ email }).strict(),
  confirm: z.object({ token }).strict(),
  reset: z.object({ token, password }).strict(),
  logout: z.object({}).strict(),
};

export type AuthMode = keyof typeof authSchemas;
