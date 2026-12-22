import { existsSync, readFileSync } from "node:fs";
import { parseEnv } from "node:util";
import { fileURLToPath } from "node:url";
import {
  configKeys,
  getSupabaseConfig,
  SupabaseConfigError,
} from "../lib/supabase/config.ts";
import {
  checkSupabaseConnection,
  SupabaseConnectionError,
} from "../lib/supabase/check-connection.ts";

if (process.argv.length > 2) {
  console.error(
    "supabase:check tidak menerima argumen. Atur tiga variabel di .env atau environment proses.",
  );
  process.exitCode = 1;
} else {
  try {
    const root = fileURLToPath(new URL("../", import.meta.url));
    const mode = process.env.NODE_ENV ?? "development";
    const files = [
      `.env.${mode}.local`,
      ...(mode === "test" ? [] : [".env.local"]),
      `.env.${mode}`,
      ".env",
    ];
    const env = Object.fromEntries(
      configKeys.map((key) => [key, process.env[key]]),
    );
    for (const file of files) {
      const path = root + file;
      if (!existsSync(path)) continue;
      const parsed = parseEnv(readFileSync(path, "utf8"));
      for (const key of configKeys) env[key] ??= parsed[key];
    }
    const config = getSupabaseConfig(env);
    await checkSupabaseConnection(config);
    console.log(
      "Konfigurasi valid. Auth API sehat dan Data API merespons probe GET tanpa mengambil baris atau mengubah data.",
    );
    console.log(
      "Probe Data API menerima hanya PGRST205 (tabel probe tidak ada) atau hasil nol baris; bukan bukti akses ke tabel aplikasi.",
    );
    console.log(
      "Pemeriksaan ini tidak membuktikan akses SQL migration. Tidak ada credential atau isi respons yang dicetak.",
    );
  } catch (error) {
    console.error(
      error instanceof SupabaseConfigError ||
        error instanceof SupabaseConnectionError
        ? error.message
        : "Pemeriksaan Supabase gagal. Periksa file env dan konfigurasi lokal tanpa membagikan credential.",
    );
    process.exitCode = 1;
  }
}
