import { execFileSync, spawnSync } from "node:child_process";

const status = JSON.parse(
  execFileSync("supabase", ["status", "-o", "json"], {
    encoding: "utf8",
    stdio: ["ignore", "pipe", "ignore"],
  }),
);
const local = (value) => {
  if (!value)
    throw new Error(
      "Start local Supabase and its email inbox before running auth tests.",
    );
  const url = new URL(value);
  if (
    url.protocol !== "http:" ||
    !["127.0.0.1", "localhost"].includes(url.hostname)
  ) {
    throw new Error("Auth tests require loopback endpoints.");
  }
  return url.origin;
};
const api = local(status.API_URL);
const inbox = local(status.MAILPIT_URL ?? status.INBUCKET_URL);
const key = status.PUBLISHABLE_KEY ?? status.ANON_KEY;
if (!key) throw new Error("Local Supabase did not report a public API key.");

const run = spawnSync("playwright", ["test", ...process.argv.slice(2)], {
  env: {
    ...process.env,
    NEXT_PUBLIC_APP_URL: "http://127.0.0.1:3100",
    NEXT_PUBLIC_SUPABASE_URL: api,
    NEXT_PUBLIC_SUPABASE_ANON_KEY: key,
    NABBAR_TEST_INBOX: inbox,
    SECURITY_CONTACT_EMAIL: "security@example.com",
  },
  stdio: "inherit",
});
if (run.error) throw run.error;
process.exitCode = run.status ?? 1;
