import "server-only";
import type { SupabaseConfig } from "./config";

export class SupabaseConnectionError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "SupabaseConnectionError";
  }
}

export async function checkSupabaseConnection(
  config: SupabaseConfig,
  fetcher: typeof fetch = fetch,
): Promise<void> {
  const endpoints = [
    { path: "/auth/v1/health", label: "Auth API" },
    {
      path: "/rest/v1/__phase04_connection_probe__?select=id&limit=0",
      label: "Data API",
    },
  ];
  for (const endpoint of endpoints) {
    let response: Response;
    try {
      response = await fetcher(`${config.url}${endpoint.path}`, {
        method: "GET",
        headers: {
          apikey: config.publishableKey,
          Accept: "application/json",
        },
        cache: "no-store",
        credentials: "omit",
        redirect: "error",
        signal: AbortSignal.timeout(10_000),
      });
    } catch {
      throw new SupabaseConnectionError(
        `${endpoint.label} tidak dapat dijangkau. Periksa koneksi, status project, dan konfigurasi URL.`,
      );
    }
    if (
      !response.ok &&
      !(endpoint.label === "Data API" && response.status === 404)
    ) {
      throw new SupabaseConnectionError(
        `${endpoint.label} menolak pemeriksaan (HTTP ${response.status}). Periksa URL/key dari project yang sama dan status layanan.`,
      );
    }
    let body: unknown;
    try {
      body = await response.json();
    } catch {
      throw new SupabaseConnectionError(
        `${endpoint.label} tidak mengembalikan JSON yang diharapkan.`,
      );
    }
    const record =
      body && typeof body === "object"
        ? (body as Record<string, unknown>)
        : null;
    // No schema is created for this probe. PGRST205 specifically means the table is absent.
    // The zero-row query also stays read-only if that reserved name ever exists.
    const valid =
      endpoint.label === "Auth API"
        ? record &&
          record.name === "GoTrue" &&
          typeof record.version === "string"
        : (response.status === 404 && record?.code === "PGRST205") ||
          (response.ok && Array.isArray(body) && body.length === 0);
    if (!valid) {
      throw new SupabaseConnectionError(
        `${endpoint.label} tidak cocok dengan respons Supabase yang diharapkan.`,
      );
    }
  }
}
