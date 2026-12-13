# SAS Platform 2.0 — Foundation / سجل 01A–01C

Date: 2026-12-13. Historical implementation journal; latest verification below and in the handoff. Engineering continuation eligible; NOT production-accepted, merged, or deployed.

## Verified reference

- main: `482e8da2578793f8e4de994f4f102d63aecce9af`, merged PR #92; push CI run 45420856547 reported completed/success at inspection time.
- Repository: public, default branch main; connector reports push/admin permission.
- Recursive Git tree: 479 entries including directories; 62 component files; 14 migration files.
- Existing CI runs 30 named source regression scripts, typecheck, and production build. Preserve them.
- No open PRs at initial inspection.
- Existing three legacy-import node tests and live public-content smoke script are not listed in current CI step. Evaluate separately; do not blindly execute all check scripts (some require live origin).
- Local clone failed: container could not resolve github.com. No local build, browser test, package installation, or live performance measurement claimed.

## Architecture and risk inventory

| Layer | Observed | Foundation action |
|---|---|---|
| Public products | /briefings, /insights, /visual-knowledge, /programs; /search and detail routes | Preserve routes and Arabic rendering; browser baseline before redesign |
| Admin | requireAdmin in dynamic admin layout; proxy matches admin/login/auth | No permission changes; test anonymous redirect; later test authenticated workflows with authorized isolated account |
| Public data | server client reads cookies; home and briefing archive force-dynamic | Cache design deferred to Performance; first separate session-free read path |
| Design | Root layout imports 13 CSS files in order, global animated components | Record CSS order/sizes; no deletion before visual regression baseline |
| PWA | Arabic RTL manifest, generated SW and icons ignored by git | Preserve existing generation and regression tests |
| Supabase | 14 migration files, existing SSR and JS clients | No live writes, migration or RLS change |
| SEO | root metadataBase points at old domain | Resolve with target environment and domain in later package; no premature canonical switch |
| Hosting | Vercel current; Firebase App Hosting candidate | No rollout, DNS, billing or secrets changes. Verify framework version and build/runtime compatibility; minInstances 0 and maxInstances 1 are proposed, not deployed |

## Work introduced

- `npm run foundation:inventory`: deterministic tracked-file inventory, dependency versions, CSS order/sizes, route rendering modes, cookie-reference paths and CI coverage. No secret values or environment dump.
- `npm run foundation:check`: dependency/lockfile consistency, four product routes, Arabic RTL, admin authorization boundary, existing CI checks and inventory unit test. Static source checks are not proof of runtime security.
- Isolated `qa/foundation` candidate browser and Lighthouse configurations; not part of application dependencies. Explicit authorized QA origin required. Browser baseline checks 360/1440, screenshots, axe findings, Arabic search, anonymous admin boundary. Lighthouse thresholds are warnings during baseline; no public report upload.
- QA dependencies are exact candidate versions only. Registry install/lockfile generation and vulnerability/license verification remain pending; do not merge the QA package without reviewed lockfile and tests.
- Main application source and dependency versions intentionally unchanged.

## Runbook

From a clean review worktree at the package branch:

```powershell
npm ci --no-audit --no-fund
npm run foundation:inventory
npm run foundation:check
npm run typecheck
npm run build
```

Use existing approved development environment values; do not paste secrets. Use a local or authorized preview with actual readable public content for visual checks. Dummy Supabase variables in CI can establish compilation, not live data acceptance.

After the final committed lock (01C), use the reviewed lock; the former one-time resolution step is historical and must not be rerun routinely:

```powershell
Set-Location qa/foundation
node verify-lock.mjs
npm audit --package-lock-only --audit-level=high
npm ci --ignore-scripts --no-audit --no-fund
npm run browser:install
$env:SAS_QA_BASE_URL = 'http://localhost:3000'
npm test
npm run lighthouse:collect
npm run lighthouse:assert
```

Keep reports local (ignored paths); do not send credentials or private content in reports. The server must already be running. Lighthouse scores are lab observations; field INP and Core Web Vitals are not established by these checks.

## Acceptance still open

- CI on exact branch head (existing regressions, new source checks, typecheck/build).
- Isolated QA dependency lock and license/security audit.
- Browser/mobile/dark-mode and real PWA tests, visual screenshots, accessibility results, real published content and admin role verification.
- Baseline performance, bundle sizes and request counts with a live authorized preview. No numbers fabricated.
- Firebase compatibility, safe environment configuration and actual cost measurement; do not activate billing or deploy without approval.
- Final acceptance and merge only with user approval.

Rollback: no production mutation. Abandon or revert the review branch without changing main. Preserve the base commit and existing deployments.

## 01B — automated verification and isolated QA

- CI run [49088281343](https://github.com/dinobahkam-wq/SAS_Platform/actions/runs/49088281343) completed successfully on PR #93's merge test ref, head `37012f8169b90633449b45c68d3ddb3ba8e22d11`. All existing regression checks, Foundation source tests, legacy fixtures, TypeScript and production build passed. Inventory reported 413 tracked files, 16 public and 18 admin page paths; source CSS includes 167600 bytes in globals.css.
- Added a separate read-only CI job using a localhost-only synthetic empty backend, never production credentials. It installs isolated QA tools, records all emitted static assets, runs Chromium and Lighthouse, reports the two results separately, and leaves reports local. A synthetic baseline is not a populated-content or live hosting acceptance test.
- One-time lock generation prints only the compact public npm lock data for review and subsequent commit. Remove bootstrap logic once lock is committed. No automatic Git writes from CI, no artifact upload, no billing.
- Dependency audit warnings are recorded, not waived. Browser and Lighthouse results are pending until observed.

### 01B first QA run correction

Run [49088676999](https://github.com/dinobahkam-wq/SAS_Platform/actions/runs/49088676999) resolved and installed the initial candidate dependencies but npm audit reported 19 vulnerabilities (13 high); the old Lighthouse CI dependency chain was flagged. Chromium install failed because Playwright 1.58.2 does not support the runner's Ubuntu 26.04. Reject this candidate lock. Use Ubuntu 24.04, test @lhci/cli 0.17.0 (audit's suggested breaking upgrade), and require the high-severity lock audit to pass before installing QA packages. No automatic audit fix, no weakening browser isolation, and no claim that the corrected version passes until results are observed.

## 01C — verified baseline

[Detailed measured baseline and lock provenance](sas-2.0-foundation-baseline-2026-12-13.md). Corrected QA passed 16/16 browser tests; audit 0 vulnerabilities; performance targets unmet (46–73). Lock committed from successful run; locked replay and bounded live baseline are pending. No merge or production changes.


## Verified continuation handoff — 2026-12-13

The three workflows succeeded on `90e1532d224f58fb235ca5d2511f6404abcce0a0`. Locked replay and live anonymous baseline now passed. See the [final numeric evidence](sas-2.0-foundation-baseline-2026-12-13.md#01c--التحقق-النهائي-13-ديسمبر-2026) and [consolidated handoff](project-memory/HANDOFF_2026-12-13_SAS_2_0_FOUNDATION.md). Earlier pending statuses above are historical. Engineering continuation to Design System is recommended; real-device PWA, authenticated roles, Firebase runtime and performance targets remain open. No production acceptance or merge.
