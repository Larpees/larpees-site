import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",
  testMatch: "*.spec.ts",
  workers: 1,
  timeout: 30000,
  use: {
    baseURL: "http://127.0.0.1:4178",
    browserName: "chromium",
    channel: process.env.PLAYWRIGHT_CHANNEL || "chromium",
  },
  webServer: {
    command: "bun scripts/serve-out.mjs",
    url: "http://127.0.0.1:4178",
    env: { PORT: "4178" },
    reuseExistingServer: false,
  },
});
