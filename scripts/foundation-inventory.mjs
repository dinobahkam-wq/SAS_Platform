import { execFileSync } from "node:child_process";
import { readFileSync, statSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

export function summarizePaths(paths) {
  const files = [...new Set(paths)].sort();
  const pages = files.filter(p => /^src\/app\/(?:.*\/)?page\.[jt]sx?$/.test(p));
  const handlers = files.filter(p => /^src\/app\/(?:.*\/)?route\.[jt]s$/.test(p));
  const admin = pages.filter(p => p.startsWith("src/app/admin/"));
  return {
    trackedFiles: files.length,
    components: files.filter(p => p.startsWith("src/components/")).length,
    migrations: files.filter(p => /^supabase\/migrations\/.*\.sql$/.test(p)).length,
    styles: files.filter(p => /^src\/app\/[^/]+\.css$/.test(p)),
    publicPages: pages.filter(p => !admin.includes(p) && !/^src\/app\/(?:auth|login|brand-preview)\//.test(p)),
    privatePages: admin,
    otherPages: pages.filter(p => /^src\/app\/(?:auth|login|brand-preview)\//.test(p)),
    routeHandlers: handlers,
    regressionScripts: files.filter(p => /^scripts\/check-.*\.mjs$/.test(p)),
    testFiles: files.filter(p => /^tests\/.*\.test\.mjs$/.test(p)),
  };
}

export function collectInventory(root = process.cwd()) {
  const git = args => execFileSync("git", args, { cwd: root, encoding: "utf8" });
  const read = path => readFileSync(resolve(root, path), "utf8");
  const paths = git(["ls-files", "-z"]).split("\0").filter(Boolean);
  const summary = summarizePaths(paths);
  const pkg = JSON.parse(read("package.json"));
  const layout = read("src/app/layout.tsx");
  const ci = read(".github/workflows/ci.yml");
  const ciChecks = [...new Set(ci.match(/scripts\/check-[\w-]+\.mjs/g) ?? [])].sort();
  const routeFiles = [...summary.publicPages, ...summary.privatePages, ...summary.otherPages];
  const sourceFiles = paths.filter(p => /^src\/.*\.[jt]sx?$/.test(p));
  const styles = summary.styles.map(path => ({
    path, bytes: statSync(resolve(root, path)).size,
  }));
  return {
    commit: git(["rev-parse", "HEAD"]).trim(),
    dirty: Boolean(git(["status", "--porcelain"]).trim()),
    node: process.version,
    ...summary,
    dependencies: pkg.dependencies,
    devDependencies: pkg.devDependencies,
    layoutStyles: [...layout.matchAll(/import\s+["'](\.\/[^"']+\.css)["']/g)].map(m => m[1]),
    styleSizes: styles,
    forceDynamicPages: routeFiles.filter(path => /export\s+const\s+dynamic\s*=\s*["']force-dynamic["']/.test(read(path))),
    cookieReferences: sourceFiles.filter(path => /\bcookies\s*\(/.test(read(path))),
    ciChecks,
    checksNotListedInCi: summary.regressionScripts.filter(p => !ciChecks.includes(p)),
  };
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  console.log(JSON.stringify(collectInventory(), null, 2));
}
