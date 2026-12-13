import test from "node:test";
import assert from "node:assert/strict";
import { summarizePaths } from "../scripts/foundation-inventory.mjs";

test("inventory separates public, admin and preview routes and deduplicates tracked paths", () => {
  const summary = summarizePaths([
    "src/app/page.tsx", "src/app/page.tsx", "src/app/admin/page.tsx",
    "src/app/briefings/[slug]/page.tsx", "src/app/login/page.tsx",
    "src/app/brand-preview/page.tsx", "src/app/auth/callback/route.ts",
    "src/components/header.tsx", "supabase/migrations/001.sql",
    "src/app/globals.css", "scripts/check-briefing.mjs", "tests/a.test.mjs",
  ]);
  assert.deepEqual(summary.publicPages, ["src/app/briefings/[slug]/page.tsx", "src/app/page.tsx"]);
  assert.deepEqual(summary.privatePages, ["src/app/admin/page.tsx"]);
  assert.deepEqual(summary.otherPages, ["src/app/brand-preview/page.tsx", "src/app/login/page.tsx"]);
  assert.deepEqual(summary.routeHandlers, ["src/app/auth/callback/route.ts"]);
  assert.equal(summary.trackedFiles, 11);
  assert.equal(summary.components, 1);
  assert.equal(summary.migrations, 1);
  assert.equal(summary.styles.length, 1);
  assert.equal(summary.regressionScripts.length, 1);
});
