import "server-only";

export const configKeys = [
  "NEXT_PUBLIC_SUPABASE_URL",
  "NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY",
  "NEXT_PUBLIC_APP_URL",
] as const;

type Environment = Readonly<Record<string, string | undefined>>;

export type SupabaseConfig = Readonly<{
  url: string;
  publishableKey: string;
  appUrl: string;
}>;

export class SupabaseConfigError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "SupabaseConfigError";
  }
}

function readOrigin(value: string, key: string): string {
  let url: URL;
  try {
    url = new URL(value);
  } catch {
    throw new SupabaseConfigError(`${key} harus berisi URL yang valid.`);
  }
  const loopback = ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname);
  if (
    (url.protocol !== "https:" && !(url.protocol === "http:" && loopback)) ||
    url.username ||
    url.password ||
    url.pathname !== "/" ||
    url.search ||
    url.hash
  ) {
    throw new SupabaseConfigError(
      `${key} harus berupa origin HTTPS tanpa path, query, atau credential. HTTP hanya untuk loopback lokal.`,
    );
  }
  return url.origin;
}

export function getSupabaseConfig(
  env: Environment = process.env,
): SupabaseConfig {
  const missing = configKeys.filter((key) => !env[key]?.trim());
  if (missing.length) {
    throw new SupabaseConfigError(
      `Konfigurasi belum lengkap: ${missing.join(", ")}. Salin .env.example ke .env lalu isi nilainya; jangan kirim credential ke chat.`,
    );
  }
  const publishableKey = env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!.trim();
  if (!/^sb_publishable_[A-Za-z0-9_-]+$/.test(publishableKey)) {
    throw new SupabaseConfigError(
      "NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY harus memakai publishable key sb_publishable_. Jangan gunakan secret key, service role, atau legacy JWT.",
    );
  }
  return {
    url: readOrigin(
      env.NEXT_PUBLIC_SUPABASE_URL!.trim(),
      "NEXT_PUBLIC_SUPABASE_URL",
    ),
    publishableKey,
    appUrl: readOrigin(env.NEXT_PUBLIC_APP_URL!.trim(), "NEXT_PUBLIC_APP_URL"),
  };
}
