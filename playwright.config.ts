import { defineConfig } from "@playwright/test";

const executablePath = process.env.NABBAR_CHROMIUM_PATH;

export default defineConfig({
  testDir: "./tests/e2e",
  use: {
    baseURL: "http://127.0.0.1:3100",
    launchOptions: { executablePath },
  },
  webServer: {
    command: "pnpm start --hostname 127.0.0.1 --port 3100",
    url: "http://127.0.0.1:3100",
  },
});
