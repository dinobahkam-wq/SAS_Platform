import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import assert from "node:assert/strict";
const lock = JSON.parse(readFileSync("package-lock.json", "utf8"));
const manifest = JSON.parse(readFileSync("package.json", "utf8"));
assert.deepEqual(lock.packages[""].devDependencies, manifest.devDependencies);
assert.equal(createHash("sha256").update(JSON.stringify(lock)).digest("hex"), "9427e31f5538391400c80b49821af4ba6ecbc55fe32c3b150f94e45e27220475", "QA lock differs from the reviewed registry resolution; update provenance after audit");
for (const [path, pkg] of Object.entries(lock.packages)) {
  if (!path) continue;
  assert.ok(pkg.integrity && pkg.resolved?.startsWith("https://registry.npmjs.org/"), path);
}
console.log("QA lock provenance verified; " + (Object.keys(lock.packages).length - 1) + " package entries");
