import "server-only";
import type { NextRequest } from "next/server";
import { getSupabaseConfig } from "../supabase/config";

export function acceptsAuthRequest(request: NextRequest): boolean {
  return (
    request.headers.get("origin") === getSupabaseConfig().appUrl &&
    request.headers.get("content-type")?.split(";")[0].trim() ===
      "application/json"
  );
}

export async function readAuthBody(request: NextRequest): Promise<unknown> {
  // Bound the actual stream; Content-Length can be absent or falsified.
  const reader = request.body?.getReader();
  if (!reader) return null;
  const chunks: Uint8Array[] = [];
  let size = 0;
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > 4096) {
        await reader.cancel();
        return null;
      }
      chunks.push(value);
    }
    return JSON.parse(Buffer.concat(chunks).toString("utf8"));
  } catch {
    return null;
  } finally {
    reader.releaseLock();
  }
}
