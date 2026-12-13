import { defineConfig } from "@playwright/test";
import { getQaBaseUrl } from "./target.mjs";

export default defineConfig({
  testDir: "./specs",
  outputDir: "./test-results",
  fullyParallel: false,
  workers: 1,
  retries: 0,
  timeout: 45000,
  reporter: [["list"], ["html", { open: "never", outputFolder: "./playwright-report" }]],
  use: { baseURL: getQaBaseUrl(), browserName: "chromium", screenshot: "only-on-failure", trace: "retain-on-failure", reducedMotion: "reduce" },
  projects: [
    { name: "mobile-360", use: { viewport: { width: 360, height: 800 }, isMobile: true, hasTouch: true } },
    { name: "desktop-1440", use: { viewport: { width: 1440, height: 900 } } },
  ],
});
