import { readdirSync, readFileSync, statSync, existsSync } from "node:fs";
import { join } from "node:path";
import { gzipSync } from "node:zlib";

const root = ".next/static";
if (!existsSync(root)) throw new Error("Run npm run build first");
function walk(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    const path = join(dir, entry.name);
    return entry.isDirectory() ? walk(path) : entry.isFile() ? [path] : [];
  });
}
const groups = { javascript: [], css: [], fonts: [], other: [] };
for (const path of walk(root).sort()) {
  const kind = /\.(m?js)$/.test(path) ? "javascript" : /\.css$/.test(path) ? "css" : /\.(woff2?|ttf|otf)$/.test(path) ? "fonts" : "other";
  const bytes = statSync(path).size;
  groups[kind].push({ path, bytes, ...(kind === "javascript" || kind === "css" ? { gzipBytes: gzipSync(readFileSync(path)).length } : {}) });
}
const totals = Object.fromEntries(Object.entries(groups).map(([kind, files]) => [kind, {
  files: files.length,
  bytes: files.reduce((sum, file) => sum + file.bytes, 0),
  ...(kind === "javascript" || kind === "css" ? { gzipBytes: files.reduce((sum, file) => sum + file.gzipBytes, 0) } : {}),
  largest: [...files].sort((a,b) => b.bytes-a.bytes).slice(0,5),
}]));
console.log(JSON.stringify({ note: "All emitted static assets, NOT per-page transfer or production billing.", totals }, null, 2));
