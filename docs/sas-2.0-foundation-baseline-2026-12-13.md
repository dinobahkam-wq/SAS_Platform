# Foundation 01C — verified baseline evidence (2026-12-13)

- PR #93, tested head 6d9653464532aeb9773aab15236b27809a423710.
- Standard CI run [49088778712](https://github.com/dinobahkam-wq/SAS_Platform/actions/runs/49088778712): all tests, TypeScript and build passed.
- QA run [49088778728](https://github.com/dinobahkam-wq/SAS_Platform/actions/runs/49088778728): zero npm audit findings, Chromium installed, 16/16 Playwright tests passed across mobile 360 and desktop 1440. Lighthouse collected 15 reports (3 for each of 5 pages); warning-only performance targets not achieved.
- Baseline: synthetic empty backend, Ubuntu 24.04, Node 24, Next production build, no production secrets or database changes. Accessibility gate checks critical axe violations only.

| Route | Lighthouse performance reported |
|---|---:|
| / | 46 |
| /briefings | 71 |
| /insights | 71 |
| /visual-knowledge | 73 |
| /programs | 46 |

Mean of displayed scores: 61.4. Goal 90+ remains a Performance package target, not a passed gate. Scores are the values reported by LHCI assertions, not field metrics. Synthetic data makes comparison repeatable but not representative of all real content.

| Compiled static asset group | Files | Bytes | Gzip bytes |
|---|---:|---:|---:|
| JavaScript | 32 | 1166036 | 359142 |
| CSS | 21 | 361384 | 71250 |

All emitted assets, not per-page bandwidth. Source CSS 278934 bytes (globals.css 167600). Fonts under public/ are excluded from .next/static metrics. Next build route report shows public dynamic routes and 13 static generation tasks; no blanket caching change in this package.

## Lock provenance

Exact registry-generated lock reconstructed from 31 ordered log chunks, compact JSON length 91038 characters, SHA-256 9427e31f5538391400c80b49821af4ba6ecbc55fe32c3b150f94e45e27220475. 260 package entries excluding root; all registry URLs HTTPS npmjs with integrity; recorded licenses: MPL-2.0, MIT, Apache-2.0, BSD-3-Clause, ISC, PSF-2.0, BSD-2-Clause, MIT OR CC0-1.0, BlueOak-1.0.0, 0BSD. License metadata reviewed for inventory; not a legal compliance certification. Lock verifier validates digest in CI before install. Bootstrap removed.

## Live verification and host readiness

Vercel production deployment dpl_DAZB3CxvryTDCzwFed2xGJq7MY46 was READY at inspection, with commit 482e8da2578793f8e4de994f4f102d63aecce9af and public alias sas-platform-ivory.vercel.app. The live test is bounded anonymous read-only and checks real published briefing, source attribution, dark mode, overflow and manifest/SW delivery; no write, auth bypass, deployment or screenshot upload. Actual live results pending. Real device install and authenticated roles remain separate acceptance tests.

Firebase: still not deployed; no billing activation, domain change, or secret transfer. Confirm adapter support for exact Next.js version, Node runtime, Sharp, SSR/session behavior, storage/audio, PWA, cache invalidation, and invite redirect. Required public values NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY; SAS_SITE_URL for invite redirects; server-only SUPABASE_SECRET_KEY or SUPABASE_SERVICE_ROLE_KEY if member administration is enabled. Do not expose secret values or use production service keys in CI. Test environment must remain isolated. No cloud cost measured.

## Next acceptance

Re-run QA with reviewed lock, capture LCP/CLS/TBT and transfer metrics, inspect live baseline and record known defects. Real device PWA, authenticated role tests and Firebase deployment require appropriate authorized environments; no claim of completion. No main merge until explicit approval.

## 01C follow-up

- Committed-lock CI run [49089578305](https://github.com/dinobahkam-wq/SAS_Platform/actions/runs/49089578305) passed; lock provenance and audit also passed in QA run [49089578350](https://github.com/dinobahkam-wq/SAS_Platform/actions/runs/49089578350).
- Live run [49089578459](https://github.com/dinobahkam-wq/SAS_Platform/actions/runs/49089578459) failed at Playwright collection (testInfo belongs to the second callback parameter); no site assertions ran. Fixed signature and scoped theme-menu locator. Replay pending.
- QA baseline now triggers for application source/assets/config/dependency changes, not only edits to QA itself.
- Public asset tree: 77 tracked files, 25,841,359 bytes; PNGs 21,807,914 bytes; OTFs 2,746,176 bytes. Six hero rotator image files (sa.webp.png, 12–16.webp.png) total 18,255,897 bytes by Git tree sizes. They are referenced by the rotator; program cover uses unoptimized remote PNG. Audit actual per-route network transfers and preserve visual identity before optimizing. These are source assets, not measured visitor bandwidth.
- Firebase official framework schedule reviewed 2026-12-13: https://firebase.google.com/docs/app-hosting/frameworks-tooling lists Next.js 15.2.x as active; versions newer are preview, and 16.4.5 is not listed as actively supported. Node.js 22+ supported; verify exact adapter behavior in isolated environment before switching. Configuration reference: https://firebase.google.com/docs/app-hosting/configure (minInstances/maxInstances and BUILD/RUNTIME availability). No cloud rollout, billing or DNS change.


## 01C — التحقق النهائي (13 ديسمبر 2026)

**هذا القسم يتقدم على حالات «pending» والأرقام الأولية التاريخية أعلاه.** الرأس المختبر `90e1532d224f58fb235ca5d2511f6404abcce0a0` في PR #93. تم التحقق مجدداً من نتائج التشغيل والسجلات؛ لا دمج.

| Run | الحالة |
|---|---|
| [CI 49089737218](https://github.com/dinobahkam-wq/SAS_Platform/actions/runs/49089737218) | success |
| [QA 49089737250](https://github.com/dinobahkam-wq/SAS_Platform/actions/runs/49089737250) | success، 16/16، 0 ثغرات مكتشفة، القفل 260 |
| [Live 49089737145](https://github.com/dinobahkam-wq/SAS_Platform/actions/runs/49089737145) | success، 4/4 |

| Route | Performance | SEO | Accessibility | LCP ms | CLS | TBT ms | FCP ms | Transfer bytes |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| / | 45 | 100 | 96 | 15471.721 | 0.001 | 4538 | 696.688 | 20869749 |
| /briefings | 70 | 100 | 96 | 654.202 | 0.005 | 3922 | 654.202 | 664448 |
| /insights | 70 | 100 | 96 | 1156.771 | 0 | 4159.5 | 1156.771 | 666043 |
| /visual-knowledge | 71 | 100 | 96 | 703.126 | 0 | 2871.811 | 703.126 | 630446 |
| /programs | 45 | 100 | 96 | 12538.246 | 0.001 | 4150 | 660.773 | 2590915 |

15 قياساً؛ وسيط ثلاثة لكل مسار؛ المتوسط 60.2. قياسات اصطناعية وليست إنتاجية أو ميدانية. هدف 90+ لم يتحقق. TBT ليس INP. لا تخلط كل أصول البناء مع نقل صفحة بعينها. الرئيسية 20.87 MB في المختبر.

Live mobile-360 وdesktop-1440: 24 تطوراً و24 اسم مصدر، lightOverflowPx=0، darkOverflowPx=0، critical=[] وallAxeIds=[] في الصفحة المفحوصة؛ اختبار تقديم PWA ناجح. لا يثبت تثبيتاً حقيقياً على هاتف أو صلاحيات حساب مصادق عليه.

**الحكم الهندسي:** مؤهل للانتقال إلى تطوير 02؛ القبول الإنتاجي والدمج معلقان. تحسين الصور والخلفيات أولوية مقترحة مبكرة في 02. راجع [التسليم المحدث](project-memory/HANDOFF_2026-12-13_SAS_2_0_FOUNDATION.md) لبقية الطريق، المخاطر، الاسترداد والتشغيل.
