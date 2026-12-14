import { execFileSync } from "node:child_process";
import { writeFileSync } from "node:fs";

const types = execFileSync(
  "supabase",
  ["gen", "types", "typescript", "--local"],
  {
    encoding: "utf8",
    maxBuffer: 16 * 1024 * 1024,
    stdio: ["ignore", "pipe", "inherit"],
  },
);
writeFileSync(
  new URL("../lib/supabase/database.types.ts", import.meta.url),
  types,
);
