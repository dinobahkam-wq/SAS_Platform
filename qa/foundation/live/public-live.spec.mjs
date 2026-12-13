import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("published briefing, RTL, sources and dark theme on authorized read-only live baseline", async ({ page }, testInfo) => {
  const res = await page.goto("/briefings", { waitUntil: "domcontentloaded" });
  expect(res?.status()).toBe(200);
  await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
  const link = page.locator(".briefing-archive-card--featured a.briefing-archive-open").first();
  await expect(link).toBeVisible();
  const href = await link.getAttribute("href");
  expect(href).toMatch(/^\/briefings\/[^/]+$/);
  const detail = await page.goto(href, { waitUntil: "domcontentloaded" });
  expect(detail?.status()).toBe(200);
  await expect(page.locator(".briefing-title-hierarchy")).toBeVisible();
  await expect(page.locator(".briefing-event").first()).toBeVisible();
  const count = await page.locator(".briefing-event").count();
  const sources = await page.locator(".briefing-dense-source-name").count();
  expect(sources).toBeGreaterThan(0);
  await expect(page.locator("html")).toHaveAttribute("lang", "ar");
  await page.evaluate(() => document.fonts.ready);
  const light = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  await page.getByRole("button", { name: /تغيير المظهر/ }).click();
  await page.getByRole("group", { name: "اختيار مظهر الموقع" }).getByRole("button", { name: /داكن/ }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  const dark = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  const axe = await new AxeBuilder({ page }).analyze();
  const critical = axe.violations.filter(v => v.impact === "critical").map(v => v.id);
  console.log("SAS_LIVE_BASELINE " + JSON.stringify({ project: testInfo.project.name, developments: count, namedSources: sources, lightOverflowPx: light, darkOverflowPx: dark, critical, allAxeIds: axe.violations.map(v => v.id) }));
  await testInfo.attach("published-dark-baseline", { body: await page.screenshot({ fullPage: true, animations: "disabled" }), contentType: "image/png" });
  expect(light).toBeLessThanOrEqual(2);
  expect(dark).toBeLessThanOrEqual(2);
  expect(critical).toEqual([]);
});

test("PWA manifest and service worker are served without authentication", async ({ request }) => {
  const manifestResponse = await request.get("/manifest.webmanifest");
  expect(manifestResponse.ok()).toBeTruthy();
  const manifest = await manifestResponse.json();
  expect(manifest.lang).toBe("ar");
  expect(manifest.dir).toBe("rtl");
  expect(manifest.display).toBe("standalone");
  const sw = await request.get("/sw.js");
  expect(sw.ok()).toBeTruthy();
  expect(await sw.text()).toContain("sas-pwa-");
  expect(sw.headers()["cache-control"]).toMatch(/no-cache|no-store/);
});
