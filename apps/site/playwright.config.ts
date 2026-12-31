import { defineConfig } from "@playwright/test";

const url = "http://localhost:4182";

export default defineConfig({
  testDir: "tests",
  testMatch: "*.spec.ts",
  fullyParallel: true,
  outputDir: "tests/.results",
  reporter: "list",
  use: { baseURL: url, colorScheme: "light", locale: "en-GB" },
  webServer: { command: "pnpm run build && vp preview --port 4182 --strictPort", url },
});
