import { readdirSync, readFileSync } from "node:fs";
const dir = ".lighthouseci";
const groups = new Map();
for (const file of readdirSync(dir).filter(x => /^lhr-.*\.json$/.test(x))) {
  const lhr = JSON.parse(readFileSync(dir + "/" + file, "utf8"));
  if (lhr.runtimeError) throw new Error("Lighthouse runtime error: " + lhr.runtimeError.code);
  const path = new URL(lhr.finalDisplayedUrl || lhr.finalUrl || lhr.requestedUrl).pathname;
  const audits = lhr.audits;
  const item = {
    performance: lhr.categories.performance.score * 100,
    seo: lhr.categories.seo.score * 100,
    accessibility: lhr.categories.accessibility.score * 100,
    lcpMs: audits["largest-contentful-paint"]?.numericValue,
    cls: audits["cumulative-layout-shift"]?.numericValue,
    tbtMs: audits["total-blocking-time"]?.numericValue,
    fcpMs: audits["first-contentful-paint"]?.numericValue,
    transferBytes: audits["total-byte-weight"]?.numericValue,
  };
  const items = groups.get(path) ?? [];
  items.push(item);
  groups.set(path, items);
}
const expected = ["/", "/briefings", "/insights", "/visual-knowledge", "/programs"];
for (const path of expected) {
  const runs = groups.get(path);
  if (runs?.length !== 3) throw new Error("Expected three Lighthouse reports for " + path);
  const medians = {};
  for (const key of Object.keys(runs[0])) {
    const nums = runs.map(x => x[key]).filter(Number.isFinite).sort((a,b) => a-b);
    medians[key] = nums.length === 3 ? Math.round(nums[1] * 1000) / 1000 : null;
  }
  console.log("SAS_LH_BASELINE " + JSON.stringify({ path, runs: runs.length, medians }));
}
console.log("Synthetic lab measurements only; TBT is not field INP.");
