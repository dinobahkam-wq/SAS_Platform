import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const routes = ["/", "/briefings", "/insights", "/visual-knowledge", "/programs", "/search"];

for (const path of routes) {
  test("public baseline " + path, async ({ page }, testInfo) => {
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    const response = await page.goto(path, { waitUntil: "domcontentloaded" });
    expect(response?.status()).toBe(200);
    await expect(page.locator("html")).toHaveAttribute("lang", "ar");
    await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
    await expect(page.locator("main")).toBeVisible();
    await page.evaluate(() => document.fonts.ready);
    const width = await page.evaluate(() => ({
      scroll: document.documentElement.scrollWidth, viewport: document.documentElement.clientWidth,
    }));
    expect(width.scroll).toBeLessThanOrEqual(width.viewport + 2);
    const screenshot = await page.screenshot({ fullPage: true, animations: "disabled" });
    await testInfo.attach("visual-baseline", { body: screenshot, contentType: "image/png" });
    const results = await new AxeBuilder({ page }).analyze();
    await testInfo.attach("axe-findings", { body: JSON.stringify(results.violations, null, 2), contentType: "application/json" });
    expect(results.violations.filter(v => v.impact === "critical").map(v => v.id)).toEqual([]);
    expect(errors).toEqual([]);
  });
}

test("search is operable with an Arabic query", async ({ page }) => {
  await page.goto("/search");
  const query = page.getByRole("searchbox");
  await query.fill("حضرموت");
  await page.getByRole("button", { name: "بحث", exact: true }).click();
  await expect(page).toHaveURL(/\/search\?q=/);
  await expect(page.getByRole("searchbox")).toHaveValue("حضرموت");
});

test("anonymous admin navigation must not render the admin workspace", async ({ page }) => {
  await page.goto("/admin", { waitUntil: "domcontentloaded" });
  await expect(page).toHaveURL(/\/login(?:[/?#]|$)/);
});
