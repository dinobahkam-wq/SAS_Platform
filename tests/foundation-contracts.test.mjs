import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";

const read = path => readFileSync(resolve(path), "utf8");

test("application manifest and lockfile agree on direct dependencies", () => {
  const pkg = JSON.parse(read("package.json"));
  const lock = JSON.parse(read("package-lock.json"));
  assert.deepEqual(pkg.dependencies, lock.packages[""].dependencies);
  assert.deepEqual(pkg.devDependencies, lock.packages[""].devDependencies);
});

test("all four editorial destinations and public search are present", () => {
  for (const path of ["briefings", "insights", "visual-knowledge", "programs", "search"]) {
    assert.ok(existsSync("src/app/" + path + "/page.tsx"), path);
  }
  assert.match(read("src/app/layout.tsx"), /<html\s+lang=["']ar["']\s+dir=["']rtl["']/);
});

test("admin layout continues to require authorization and dynamic rendering", () => {
  const layout = read("src/app/admin/layout.tsx");
  assert.match(layout, /await\s+requireAdmin\(\)/);
  assert.match(layout, /export\s+const\s+dynamic\s*=\s*["']force-dynamic["']/);
  assert.match(read("proxy.ts"), /\/admin\/:path\*/);
});

test("existing CI regression references resolve and have no duplicates", () => {
  const ci = read(".github/workflows/ci.yml");
  const checks = ci.match(/scripts\/check-[\w-]+\.mjs/g) ?? [];
  assert.ok(checks.length >= 30, "preserve established regression checks");
  assert.equal(new Set(checks).size, checks.length);
  for (const path of checks) assert.ok(existsSync(path), path);
  assert.match(ci, /npm ci\b/);
  assert.match(ci, /npm run typecheck\b/);
  assert.match(ci, /npm run build\b/);
});
