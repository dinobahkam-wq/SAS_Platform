### 2026-12-13 — SAS 2.0 Foundation 01A–01C verified / documentation handoff
- Tested source head `90e1532d224f58fb235ca5d2511f6404abcce0a0`; [PR #93](https://github.com/dinobahkam-wq/SAS_Platform/pull/93) draft, not merged. CI 49089737218, QA 49089737250, live 49089737145 all succeeded.
- 16/16 synthetic browser and 4/4 live tests; QA lock provenance verified, 260 packages, zero audit findings. Published briefing test: 24 developments and named sources, no overflow at 360/1440 light/dark; PWA delivery passed.
- Final 15-run lab baseline scores 45/70/70/71/45; SEO 100 and access 96. Home 20,869,749 transferred bytes; LCP 15.47s. Full numeric evidence preserved. Performance warning targets not passed; no field INP claim.
- Engineering continuation eligible; no production acceptance. Real devices, authenticated roles, font rights and Firebase runtime pending. Recommend advancing image/motion mitigation within Design System while preserving identity.
- [Handoff and five-package plan](HANDOFF_2026-12-13_SAS_2_0_FOUNDATION.md); [evidence](../sas-2.0-foundation-baseline-2026-12-13.md). Documentation-only update; no runtime or data changes.

### 2026-12-13 — Foundation 01C
- Verified corrected QA run 49088778728; 16 browser tests passed, zero audit findings, performance warnings 46–73.
- Committed reviewed QA dependency lock; removed bootstrap, added digest verification, numeric Lighthouse reports and bounded live read-only tests. Replay and live results pending.
- [Evidence](../sas-2.0-foundation-baseline-2026-12-13.md). No production mutations.

### 2026-12-13 — SAS 2.0 Foundation 01B (PR #93)
- Initial CI passed: run 49088281343, head 37012f8169b90633449b45c68d3ddb3ba8e22d11 (PR merge test).
- Added isolated synthetic QA workflow, asset measurement, lock bootstrap and diagnostics. New results pending; no deployment or database writes.

### 2026-12-13 — SAS 2.0 Foundation 01A (review branch)
- Branch `feat/sas-2.0-foundation`, base `482e8da2578793f8e4de994f4f102d63aecce9af`; baseline CI run 45420856547 success.
- Added inventory and source checks, isolated candidate Playwright/axe/Lighthouse setup, and audit/runbook. No application dependency changes or production writes.
- Browser, build on branch, QA lockfile, Firebase compatibility and acceptance are pending. See `docs/sas-2.0-foundation-2026-12-13.md`.

### 2026-11-24 — Mobile shortcuts, headline cadence, repeatable slogan (review branch)
- `feat/mobile-four-tabs-ticker-slogan-replay-v1` is based on post-PWA `main`, **not yet merged or deployed**.
- The public header's four destinations use individual icon-led mobile surfaces in **one four-column row** rather than the old 2×2 bordered container; retains real RTL links, keyboard states, reduced-motion preferences, and desktop layout.
- Main briefing's «أهم الأنباء» title advances with a shorter 3.6–7.2 second content-adaptive reading interval (previously 6.5–12 seconds), while hover/keyboard focus still pauses it. Copy transition adjusted to 480ms.
- The Arabic slogan's existing glyph-safe stroke CSS resets only when its title leaves the viewport, and restarts upon returning. Reduced-motion preference and JS-off access remain safe.
- Regression checks in `scripts/check-home-mobile-refresh-v1.mjs`, updated the legacy `scripts/check-sas-pill-nav-v1.mjs` assumption and CI registration.
- PWA installation **not confirmed** as WebAPK on Samsung: a browser's accepted install UI can create a shortcut instead. Device-side Chrome/Google Play Services verification and actual presence in Android Settings > Apps are still required.

### 2026-11-24 — PWA install and conservative caching package (PR #91 draft)
- Based on still-unmerged PR #90; branch `feat/sas-pwa-install-and-performance-v1`; **no main merge or Vercel deployment**.
- Next.js App Router manifest: Arabic/RTL standalone app, icon generation from approved black-backed `sas-logo-512.png`, including correct maskable dark background.
- Client installer: Chromium Android native prompt when supplied; fallback guidance; iOS Safari/home-screen guide and in-app browser guidance; hides on standalone and private routes.
- Production-only service worker: offline fallback for nonrestricted navigations, versioned cache for static assets, bounded image cache, no caching of HTML, API, briefings, login/admin, audio/video.
- Manual opt-in service worker update; no forced reload during reading. CI includes new PWA regression and icon build.
- Before acceptance: final CI, real Android/iOS HTTPS preview tests, install icons review, and Lighthouse performance audit.
- See `docs/PWA_RELEASE_2026-11-24.md`.

### 2026-11-24 — Homepage video tile correction
- Fixed omitted homepage integration: home previously drew the media section from `EditorialRail` and had no published media rows, so it showed an empty state while `/programs` had a branch-only preview video.
- Centralized staged first-episode data and deduplication in `src/lib/programs-catalog-data.ts`; both home and `/programs` now use `ProgramsCatalog` and the same data source.
- Added a regression assertion that the homepage displays the video tile and uses the same source as the catalog. This is a review-branch preview; no publication to production database, merge, or deployment.

### 2026-11-24 — Video & Programs external-link catalog (review branch)
- Confirmed Supabase public object in `sas-public-media/programs/political-minutes/mohammed-salem-bafaqir-cover.png.png` (actual double `.png` suffix retained).
- Built a responsive 9:16 poster catalog for `/programs`, with direct link navigation to the original video and no on-page provider label, embed, video upload, or playback bandwidth.
- Added validated HTTPS video URL to the existing admin content form; links are stored as `body.external_video_url` for formats video/interview/podcast without changing database schema.
- Staged first `دقائق سياسية | محمد سالم بافقير` poster as a code-level fallback on this PR only. Published canonical content records take precedence to avoid duplicates.
- No direct write to production `content_items` before UI review and release approval; no change to `main` or Vercel. CI adds `check-programs-external-video-v1.mjs`.
- Follow-up for release: create the canonical editorial record and attach the uploaded asset through Media Library, then remove the staging fallback if no longer needed.

### 2026-11-24 — Full-width briefing audio player
- Removed the audio card's 780px max-width and applied border-box sizing so it aligns with the reference indicator panel within the same briefing content container.
- Added an audio regression check to guard full-width sizing and preserve the published-edition placement; no Supabase changes, main merge, or Vercel deployment.

### 2026-11-24 — Product navigation architectural correction v4
- After desktop and narrow-window visual failure, replaced header-only reuse of animated `SasPillNav` with dedicated semantic product links (`sas-product-nav`), without touching briefing filters.
- Desktop uses an intrinsic-width compact link group, not stretched columns; <=760px switches to a fully visible 2x2 grid without horizontal clipping or hidden product destinations.
- Header stays non-sticky. The separation is based on Adobe Spectrum compact/overflow guidance and Google Chrome responsive site navigation principles. Require fresh CI and 360/390/600/768/1440 visual checks before merge.
- No production deploy, no main merge.

### 2026-11-24 — Header visual correction, iteration 3
- Screenshot review rejected the previous tab presentation: the fourth item was clipped and the rail appeared visually unbalanced.
- Rebuilt `unified-glass-header.css` as a simpler scoped design: four equal grid columns for standard widths, overflow-safe horizontal tabs only under 520px, balanced padding, restrained surfaces and an explicit active state; public header remains non-sticky.
- CSS content reviewed structurally; automated GitHub CI and visual acceptance remain required. No main merge or deployment.

### 2026-11-24 — PR #90 CSS build repair
- رُصد فشل Next.js/PostCSS محليًا وعلى CI بسبب selector معطوب عند السطر 172 في `src/app/unified-glass-header.css` بعد إزالة قواعد scroll.
- أصلح الالتزام `b7a019fd9bfb4f62a2a748f9676f11fa918687f4` المقطع المعيب وأغلق @media بنحو صحيح. لا دمج إلى main ولا نشر.

### 2026-11-24 — PR #90 visual review adjustment
- استجابة لصورة فحص D: أُعيد الهيدر إلى `position: relative`، ولم يعد sticky أو يتقلص بالتمرير، للمحافظة على كامل ارتفاع نافذة القراءة.
- أُلغي مستمع التمرير ومكوّنه، وحُدّث التنقل الرئيسي لتوزيع الأعمدة الأربعة بالتساوي داخل الحاوية مع هوامش متوازنة وoverflow أفقي عند الحاجة.
- الاحتفاظ بالشفافية الضبابية والأدوات المتناسقة والهوية؛ دون تعديل `main` أو Vercel.

### 2026-11-24 — Unified Glass Header & Product Navigation v1 (review branch)
- الفرع: `feat/unified-glass-header-nav-v1` مبني من `main` عند `22dca76387a67fe4e89255f98504491d86a23797`.
- أضيف `src/app/unified-glass-header.css` لتحسين الحاوية الزجاجية، وتوحيد التنقل/الأدوات، وتجاوب عرض الشاشة، والوضع الداكن والاختزال الحركي.
- أضيف `SasHeaderScrollState` للاستجابة الخفيفة للتمرير (passive listener + requestAnimationFrame) مع إلغاء الاشتراك عند فك التركيب.
- ربط `PublicHeader` بالطبقة الموحدة وأُدخل CSS بعد ملفات الثيم والتجاوب لتجنب تعارض قواعد الهيدر القديمة.
- لا تغييرات في المحتوى أو Supabase أو نظام الإدارة، ولا دمج `main` أو نشر Vercel. يلزم فحص CI والمعاينة المحلية 360/390/768/1280px قبل اعتماد الدمج.

> **24 نوفمبر 2026 — إعداد إصدار الإحاطة اليومية والصوت:** إضافة شريط «أهم الأنباء» بعرض كامل وعناوين غير مبتورة وخلفية تتمدد/تنكمش حسب النص، وتحديث SVG التحكم في المشغّل وتخصيص شكل الصوت بالذكاء الاصطناعي، وتجهيز صفحة رفع/مراجعة/نشر الصوت، وقاعدة بيانات وStorage/RPC مع سياسات وصول. توثيق تسليم [24 نوفمبر](HANDOFF_2026-11-24_BRIEFING_AUDIO_TICKER_RELEASE.md)، والتحقق من CI قبل الدمج. لا يعتبر الدمج نشرًا على Vercel.

> **21 نوفمبر 2026 — صورة المكلا في مساحة السلوقن:** تحديث في فرع `feat/home-mukalla-photo-responsive-v1`، ملف `public/Mukalla.webp` موجود مسبقاً، إضافة CSS مخصص لتدرج سطح المكتب ومشهد علوي للجوال مع المحافظة على السلوقن وتباين النص والأزرار، واختبار انحدار مرتبط بـ CI؛ دون تغيير Supabase. [التوثيق](../HOMEPAGE_MUKALLA_PHOTO_HERO_2026-11-21.md).

> **21 نوفمبر 2026 — تصحيح الحوكمة التحريرية والإطلاق:** [PR #80](https://github.com/dinobahkam-wq/SAS_Platform/pull/80) أدخل v1.5 والمصادر الرسمية والسعر المؤرخ وشعار واس وإلغاء قائمة «أهم التطورات» من الكود؛ وصُحّح العدد الرابع إلى مراجعة منشورة رقم 2. أضيفت الحزمة التالية مرجعية v1.6 موحدة وإلزام قراءة المدخل `AGENTS.md` وحماية إضافية لفصل الناشر (واس/سبأ الحكومية) عن هوية الدولة. **لا يستدل من نجاح CI على إتمام نشر Vercel؛ يلزم تطابق SHA.**

> **20 نوفمبر 2026 — صقل الواجهة الهاتفية (الحزمة A):** معالجة هيدر الهاتف ومناطق اللمس والأحجام الطباعية والهوامش وبطاقات الإحاطة والدراسة والمعرفة البصرية وحالة الفيديو الفارغة، وتقليل كثافة الخلفية المتحركة وكلفة WebGL على شاشات 760px فأقل. اختبار انحدار مضاف؛ فرع تجريبي غير مدمج. [التفاصيل](../mobile-experience-package-a-2026-11-20.md).

> **20 نوفمبر 2026 — نظام أعضاء بإدارة المدير العام:** بوابة إدخال الأعضاء عبر البريد وقبول الدعوة وتعيين كلمة مرور، ومنح صلاحيات الإدارة التحريرية مع بقاء إدارة العضويات حصرية للمدير العام. ملف ترحيل أمان للملكية وRLS لم يُطبق بعد، وفرع غير مدمج. [التفاصيل](../admin-team-members-owner-v1-2026-11-20.md).

> **20 نوفمبر 2026 — غرفة تحرير المنتجات الجديدة:** أعيدت واجهة الإدارة والتنقل وتصنيف المحتوى لتوافق منتجات ساس الأربعة، وأُضيف سجل إداري للأعداد والتطورات المنشورة مع إجراء «تصميم بطاقة» لكل تطور إلى News Studio، وبقيت المواد القديمة في أرشيف دون حذف أو تحويل قسري. اختبار انحدار مضاف إلى بوابة الإصدار؛ فرع مسودة غير مدمج. [الوثيقة](../admin-product-workspace-briefing-studio-v1-2026-11-20.md).

> **20 نوفمبر 2026 — بحث الموقع وأزرار التفاعل:** أضيف اختصار بحث في هيدر الواجهة العامة ومسار `/search` مع تصفية المنشورات والإحاطات والمعرفة البصرية، وتوحيد primary/secondary CTA وحركة hover بسيطة واتجاه الأسهم في RTL. اختبارات ثابتة وبوابة الإصدار الموحّد، دون نشر أو دمج في `main`. [التوثيق](../public-search-cta-system-v1-2026-11-20.md).

> **19 نوفمبر 2026 — تأسيس الترحيل الانتقائي لأرشيف WordPress:** أداة إدارة لتصنيف WXR والرفع على دفعات (10)، وحفظ تحليل/رأي/بودكاست كمسودات، وربط المصدر الأصلي وتاريخ النشر بدون اشتقاق هوية الكاتب من حساب WordPress. أُعد جرد أولويات وموانع نشر واختبار مصدر ثابت. **ترحيل المحتوى نفسه معلق على ملف WXR حقيقي؛ لا نصوص أو ملفات وسائط نُسخت بعد**. فرع غير مدمج في `main`. [التفاصيل](../legacy-wordpress-migration-priorities-2026-11-19.md).

> **19 نوفمبر 2026 — تحسين أغلفة المعرفة البصرية وتخطيط الرئيسية:** مكون `VisualKnowledgeShowcase` واحد يعرض بطاقتين غير متماثلتين (رئيسية + مساندة)، مخطط أركان الدولة بديلًا عن الهرمية القديمة، وخط زمني مع محطات مرجعية، مع دعم الهاتف واختبار انحدار. فرع اختبار فوق المنتج الثاني، غير مدمج في `main`. [التفاصيل](../visual-knowledge-editorial-layout-v2-2026-11-19.md).

> **19 نوفمبر 2026 — ثاني منتج للمعرفة البصرية (قيد الاختبار):** إنشاء دليل بصري تفاعلي عن الدولة وأركانها وأشكالها ونظم الحكم، مع اختبار تعلم غير مخزن وروابط IDEA وOECD، وإبرازه في الرئيسية وقسم المعرفة البصرية، وإضافة فحص انحدار إلى الاختبارات المتكاملة. العمل متسلسل فوق مادة الخط الزمني وعلى فرع منفصل غير مدمج في `main`. [التوثيق](../visual-knowledge-state-government-civics-v1.md).

> **19 نوفمبر 2026 — إطلاق كود أول مادة معرفية بصرية:** أضيف خط زمني تفاعلي موثق لثماني محطات من الأزمة اليمنية 2014–2022، ومسار `/visual-knowledge/yemen-crisis-timeline` وبطاقة في الرئيسية والقسم، واختبار انحدار للروابط والمحتوى. الكود على فرع تجريبي فوق PR #64 دون دمج أو نشر إنتاجي. [التفاصيل](../visual-knowledge-yemen-timeline-v1.md).

> **18 نوفمبر 2026 — تكوين مرشح إصدار متكامل:** `integration/sas-briefing-studio-rc-2026-11-18` يجمع PR #60 وحزم #61–#63 (دون دمج). أضيف `scripts/verify-briefing-release.ps1` و`docs/briefing-studio-rc-verification-2026-11-18.md`. اختبار التشغيل وPNG مطلوبان قبل الدمج، ولا تغيير على Supabase أو `main`.

> **18 نوفمبر 2026 — الحزمة 3 (مكدسة وغير مدمجة):** قالب الإحاطة البصري الرسمي داخل News Studio، بطاقة نصية أو مع صورة، نسبتا 1:1 و4:5، PNG بخطوط ساس والشعار والبيانات المرجعية، وضوابط المصدر. اختبار انحدار قيد المراجعة، واختبار تجميعي بعد الحزم الثلاث وقبل الدمج. [التفاصيل](../briefing-studio-official-card-package3-2026-11-18.md).

> **18 نوفمبر 2026 — الحزمة 2 (مكدسة فوق الحزمة 1):** رابط إدارة فقط لكل تطور منشور لإرساله إلى News Studio، مع حراسة الصلاحيات، ومطابقة المراجعة وتعبئة الحقول من نسخة القراءة العامة مع الاحتفاظ بالإحالات ونسبة الادعاءات. أضيفت اختبارات انحدار وآلية نقل بين مكوّنات Next.js. لا دمج أو نشر أو Migration. ينتظر اختبار الكود المتراكم بعد الحزمة 3 وموافقة المستخدم قبل الدمج. [التفاصيل](../briefing-news-studio-three-packages-2026-11-18.md).

> **18 نوفمبر 2026 — حزمة 1 (مراجعة):** إزالة العرض العام والمطبوع لـ«قراءة ساس» بلا تغيير البيانات التاريخية، واعتماد خطوط ساس في مؤشرات الصرف والأسواق والطقس والتعداد والطباعة، مع اختبار مصدر ثابت جديد. تغييرات الحزمة الأولى مرفوعة إلى فرع مستقل ومراجعة مصدرها ناجحة؛ انتظار تشغيل Node وTypeScript والبناء محليًا قبل الدمج. لا تنفيذ لأي من الحزمتين 2 و3. [الخطة](../briefing-news-studio-three-packages-2026-11-18.md).

> **17 نوفمبر 2026 — توحيد فروع الإحاطة في `main`:** دُمجت PRs [#56](https://github.com/dinobahkam-wq/SAS_Platform/pull/56) → [#57](https://github.com/dinobahkam-wq/SAS_Platform/pull/57) → [#58](https://github.com/dinobahkam-wq/SAS_Platform/pull/58) → [#59](https://github.com/dinobahkam-wq/SAS_Platform/pull/59) بنجاح (Merge SHA الأخير: `2a5f9ad5acd8bbabe1c29f2d819aa4d94b4a21eb`). Vercel لم ينجح في معاينة الفروع بسبب `BLOCKED` وحد البناء؛ اختبارات `typecheck`/`build` محليًا لازمة. **السطور التالية توثق الحالة التاريخية قبل الدمج ولا تعكس بقاء PRs مفتوحة**.

> **14 نوفمبر 2026 — تصحيح عدد 3:** نُشرت النسخة التصحيحية الثانية (18 تطورًا، الموجز 5 بنود)، وحُفظت النسخة الأولى؛ تم فصل أسعار الصرف الاسترشادية إلى لقطة مؤشر خاصة بيوم العدد، في فرع غير مدمج يضيف تحديث عرض الويب ونسخة الطباعة واختبار البيانات. [التفاصيل](../briefing-2026-11-14-fx-correction.md).

> **14 نوفمبر 2026 — Package 3، فرع مراجعة:** `feat/briefing-editorial-signals-v1` فوق PR #57: إظهار خلاصات موثقة للمواقف والتغيرات من السجل الموجود، وتصحيح تاريخ أسعار الصرف الثابت. اختبارات منطق استخراج المواقف والحدود أُضيفت؛ لم يثبت تشغيل البناء والاختبارات محليًا. لا Migration ولا بيانات إنتاج ولا نشر. [وثيقة الحزمة](../briefing-editorial-signals-2026-11-14.md).

> **14 نوفمبر 2026 — Package 2 (فرع مراجعة):** لوحة يومية مكتنزة بأرقام محسوبة من بيانات العدد، وترتيب قراءة اليمن ثم الإقليم والدولي، مع اختبار وحدات العرض. مبنية فوق PR #56، دون Migration أو تغيير PDF/بيانات Supabase؛ تنتظر اختبارات Windows وقرار الدمج. [تفاصيل النطاق](../briefing-daily-overview-priority-2026-11-14.md).

> **14 نوفمبر 2026 — حزمة تجريبية غير مدمجة:** `feat/briefing-dense-evidence-layout-v1` لتكثيف عرض سجل الإحاطة دون تغيير البيانات أو حذف المراجع. أزيلت مرشحات الرياضة والتغريدات الرائجة من العرض العام، وأصبح التغير ظاهرًا عند وجوده والسياق اختياريًا. تحتاج `typecheck` و`build` وفحص الهاتف والمصادر قبل الدمج. لم تُغيّر Supabase أو Vercel.

> **تحديث 14 نوفمبر 2026:**
> - PR #52 دمج واجهات المعرفة والهوية وخلفية Threads إلى `main` (`22bddf87`).
> - إصلاح تشغيل سكربت المظهر عبر Next Script (`d5541b8`).
> - PR #53 دمج تصحيح رابط المحتوى العربي و404 ومحاذاة أزرار السلوغن (`4a7b00c`).
> - PR #54 دمج المنتجات العامة الأربعة وإعادة تنظيم الرئيسية والروابط (`36fae8b`).
> - أرشفة 6 مواد رأي وتحليل تجريبية في Supabase دون حذفها، والإبقاء على الدراسة المستقلة المنشورة.
> - توثيق التسليم: [HANDOFF_2026-11-14_FOUR_PRODUCTS.md](HANDOFF_2026-11-14_FOUR_PRODUCTS.md). لا تخلط دمج GitHub بنشر Vercel.

# سجل الحزم التنفيذية

**تاريخ بدء السجل الموحد:** 11 نوفمبر 2026.  
**قاعدة التوثيق:** هذا السجل يستند إلى تاريخ المشروع ووثائقه وPRs؛ هو ليس سجلًا زمنيًا كاملًا لكل Commit قديم. أضف التغييرات التالية بسجلات موقعة بتاريخ ورابط Commit/PR.

| التاريخ | الحزمة أو القرار | الحالة | الدليل |
|---|---|---|---|
| 9–10 نوفمبر 2026 | تأسيس CMS وقاعدة البيانات التحريرية والصلاحيات والوسائط | مطبق في فرع تطوير؛ الدمج مع `main` معلق | [PR #1](https://github.com/dinobahkam-wq/SAS_Platform/pull/1) |
| 10 نوفمبر 2026 | مقارنة طباعية A/B ونماذج الخبر والمقال وغلاف الدراسة | معروض ومختبر بصريًا؛ فروع تطوير غير مدمجة | [PR #2](https://github.com/dinobahkam-wq/SAS_Platform/pull/2)، [PR #3](https://github.com/dinobahkam-wq/SAS_Platform/pull/3) |
| 10 نوفمبر 2026 | اعتماد System B وترسيخ الرموز الطباعية | قرار تصميمي معتمد، تطبيقه في PR مفتوح | [PR #5](https://github.com/dinobahkam-wq/SAS_Platform/pull/5) |
| 10 نوفمبر 2026 | الواجهة العامة المرتبطة بالمواد المنشورة، أربعة أقسام وصفحة مادة | مطبق بفرع تطوير، لم يُدمج | [PR #6](https://github.com/dinobahkam-wq/SAS_Platform/pull/6) |
| 10–11 نوفمبر 2026 | Package 01: تصحيح خط الواجهة، وزن الخبر والدراسة، معالجة أخطاء Supabase، العرض الديناميكي للصفحات | مطبق على GitHub في فرع إصلاح؛ الاختبار الإنتاجي النهائي غير مثبت بعد | [PR #7](https://github.com/dinobahkam-wq/SAS_Platform/pull/7) |
| 10–11 نوفمبر 2026 | تجربة Windows: فحص TypeScript ناجح على رأس أولي، بناء فشل بسبب `cookies()`، الإصلاح رُفع لاحقًا | اختبار أولي + إصلاح يحتاج إعادة اختبار | [تفاصيل الحالة](CURRENT_STATE.md) |
| 11 نوفمبر 2026 | تأسيس ذاكرة المشروع المركزية وملف إرشاد الوكلاء | توثيق في فرع مخصص، لا يُعتبر في `main` حتى الدمج | [ملف المدخل](README.md) |

## قالب الحزمة التالية

### YYYY-MM-DD — Package XX — عنوان محدد

- **الهدف:**
- **الفرع الأساسي / SHA:**
- **فرع التنفيذ / PR:**
- **ما تغيّر (مسارات وملخصات):**
- **Supabase ومخطط البيانات:** لا تغيير / migration ورقمها.
- **الاختبارات المثبتة:** مع ذكر SHA والبيئة والنتيجة.
- **الاختبارات المفتوحة والمخاطر:**
- **حالة النشر/الدمج:** بانتظار المراجعة / مدمج / منشور.
- **الخطوة التالية:**

### 2026-11-11 — Research package: content-first editorial visual relaunch

- **الهدف:** مقارنة امتداد ومراجع إعلامية/بحثية عالمية، وتحديد ترتيب ترحيل المواد والتحسين البصري.
- **الملف:** [دراسة إعادة الإطلاق](EDITORIAL_RELAUNCH_2026-11.md).
- **المتحقق محليًا:** إعادة تشغيل المجلد الأصلي على فرع الحزمة الأولى؛ نجاح TypeScript والبناء الإنتاجي، وHTTP 200 للرئيسية وتسجيل الدخول والإدارة وفق سجل المستخدم.
- **استكشاف المصدر القديم:** موقع `www.sas-media.net` يعرض أخبار نوفمبر؛ اتصال إدارة WordPress يسجل الموقع لكن API المقالات أعاد 404/غير JSON. لم تتغير البيانات.
- **الحالة:** دراسة وتخطيط فقط، دون Import أو تعديل واجهة أو نشر؛ Package 02 المقترحة: جرد المصدر غير المتلف ثم عينة مسودات للمراجعة.

### 2026-11-11 — Package 02 (مرحلة 1): جرد عينة من محتوى ساس القديم

- **الفرع:** `docs/legacy-content-inventory-02` (مبني على فرع دراسة إعادة الإطلاق، لا على `main`).
- **المخرجات:** [تقرير الجرد](PACKAGE_02_LEGACY_AUDIT.md) + [بيانات 14 مادة](inventory/legacy-2026-09-11_2026-11-11.sample.json).
- **الفرز:** 9 مرشحة للشأن السياسي، 3 للمراجعة، 1 مؤجلة، 1 مستبعدة؛ التصنيف اقتراح فقط ويحتاج تدقيق تحرير.
- **المرفقات:** دراسة لقطة PDF بأربع صفحات وخمس صور توضيحية من «امتداد»، دون استخدام أصولها في الموقع.
- **الحدود:** لا وصول صالح لقائمة المقالات عبر WordPress CMS، لا فحص شامل أو ترحيل متن كامل، لا تغييرات في Supabase، لا نشر.
- **التالي:** اكتشاف آلية التصدير وتقديم manifest كامل ثم اختبار عينة مسودات.

### 2026-11-11 — Package 02 (مرحلة 2): أدوات معاينة مسودات غير متلفة

- **GitHub:** [PR #11](https://github.com/dinobahkam-wq/SAS_Platform/pull/11) (Draft)، فرع `feat/legacy-draft-preview-v1`.
- **التنفيذ:** Node.js CLI لتجهيز JSON مسودة للمراجعة، مع التحقق من ملاءمة القسم والنوع والوقت والتكرار والمصدر ونص المادة، وعدم إسناد الصور تلقائيًا. 5 اختبارات وحدة مضافة إلى المستودع.
- **التحقق:** نُفذت 5 اختبارات على تطبيق مكافئ في بيئة Node منعزلة ونجحت؛ لم يثبت تشغيل الاختبارات على رأس GitHub نفسه في Windows بعد.
- **لا تغيير:** Supabase أو WordPress أو Vercel أو الملفات المحلية. يلزم تصدير المصدر الكامل قبل تكوين عينات حقيقية.

### 2026-11-11 — تحقق Windows وإضافة تشخيص مصدر المحتوى

- أثبت المستخدم نجاح **5/5 اختبارات** لأداة `legacy-preview`، وكذلك TypeScript والبناء الإنتاجي.
- ضمن [PR #11](https://github.com/dinobahkam-wq/SAS_Platform/pull/11) أُضيفت أداة تشخيص عامة `scripts/legacy-origin-probe.mjs` ودليلها، للتحقق من مضيف WordPress و`/wp-json` و`/post/5816` دون بيانات اعتماد أو كتابة.
- اختبار أداة التشخيص على Windows مطلوب، ولم يُنفذ استيراد فعلي أو تغيير على قاعدة البيانات.

### 2026-11-11 — Legacy REST discovery: live probe and private inventory tool

- أثبت المستخدم أن نقاط `wp-json` و`wp/v2/posts` تُرجع JSON HTTP 200 على كلا النطاقين، رغم فشل موصل WordPress سابقًا.
- أُضيف إلى [PR #11](https://github.com/dinobahkam-wq/SAS_Platform/pull/11) `scripts/legacy-rest-inventory.mjs` و4 اختبارات ووثيقة إعداد؛ يُخرج JSON محليًا خارج المستودع ويقارن IDs المدوّنة من الموقع العام.
- **الحالة:** الكود على GitHub؛ تشغيل الجرد الحي ونتائجه غير متحققين بعد. لا ترحيل إلى Supabase.

### 2026-11-11 — نجاح استخراج 76 منشورًا من REST

- **نتيجة فحص حي من جهاز المستخدم:** 76 منشورًا / 76 مُبلّغًا عنها، جميع المعرفات الأربعة المرجعية متطابقة، لا سقف صفحات مُستنفد، 4/4 اختبارات ناجحة.
- **النطاق الفعلي:** 11 سبتمبر–11 نوفمبر؛ لا يُخلط مع طلب ترحيل آخر شهر.
- **على GitHub في PR #11:** إضافة `scripts/legacy-last-month.mjs` مع اختبارين لعزل 11 أكتوبر–11 نوفمبر من الملف الكامل، لا شبكة ولا كتابة قاعدة بيانات.
- **مرحلة تالية:** فحص المواد الأصلية والفرز السياسي ثم معاينة مسودات بلا صور؛ لا ترحيل فعلي حتى الآن.

### 2026-11-11 — مراجعة محتوى الـ38 مادة المُصدّرة من WordPress

- حُللت كامل السجلات التي رفعها المستخدم بصيغة JSON؛ 20 مقترحة للنقل كمسودات أخبار، 12 مراجعة، 6 استبعاد.
- جرى تجريد HTML إلى 94 فقرة نصية نظيفة في ملف مراجعة خاص، دون نسخ الصور ودون الكتابة إلى Supabase.
- أضيفت [وثيقة المراجعة](PACKAGE_02_38_ITEMS_REVIEW.md) إلى ذاكرة مشروع ساس.

### 2026-11-11 — تجهيز استيراد 20 مسودة وربط الصور

- تحقق اتصال Supabase بمشروع `budsfbyrdpjkobqstpyr` وحاوية `sas-public-media` العامة بحد 10MB والصيغ JPEG/PNG/WebP/AVIF.
- أُعدّ SQL خاص قابل لإعادة التشغيل مع تجنب تكرار URL/slug وربط أرشيف WordPress ومصدر الخبر، وملف CSV لربط 20 صورة اختيارية يدويًا، من دون رفع النصوص إلى المستودع العام.
- **ليس استيرادًا منفذًا:** لا يوجد تحقق من إدخال الصفوف بعد؛ يتطلب تشغيل SQL ومراجعة النتائج.
- توثيق [دليل التشغيل](PACKAGE_02_IMPORT_RUNBOOK.md).

### 2026-11-11 — ستة أخبار أرشيفية منشورة مع الصور

## 11 نوفمبر 2026 — نشر دفعة صور الأخبار الفعلية

- طلب المشغّل نشر الأخبار التي رُفعت صورها وتجربة الموقع، مع تأجيل باقي الصور والنشر لاحقًا بأخبار جديدة.
- **التحقق من Storage:** وُجدت **ست صور WebP** ضمن `sas-public-media/legacy/`، للمعرّفات `5712,5809,5816,5826,5842,5856`. أشار المشغّل إلى سبع صور، لكن الاستعلام على الحاوية لم يُظهر السابعة؛ لا نفترض رفعها.
- **النشر إلى Supabase (مُنجز ومتحقق):** نُشرت ست مواد `status=published` في `public.content_items`، وربطت جميعها بالصور `media_assets` والمصادر الأصلية `content_sources` و`content_source_links`، وأُبقيت تواريخ النشر التاريخية وفق تفسير تاريخ WordPress المحلي بتوقيت عدن `Asia/Aden` مع تدوين عدم تحقق المنطقة الزمنية الأصلية. لم تنشر مواد أخرى.
- **التحقق بعد الكتابة:** أعاد استعلام مستقل ستة سجلات وكل منها `published` وله `cover_asset_id` و`object_path` و`source_url` ونصوص `body.blocks`.
- **فهرس المواد المنشورة:** `5856` (زيارة مأرب)، `5842` (الإعلام والتماسك الوطني)، `5826` (ميناء الشحر والعقار)، `5816` (التعديل الوزاري)، `5809` (العلاقات الفرنسية)، `5712` (تصريح التحالف حول مطار الملك خالد).
- **قيد تحريري:** المواد من أرشيف الموقع القديم، وبعضها ينقل ادعاءات أو تصريحات سياسية/عسكرية لم تتحقق منها ساس الجديدة استقلاليًا؛ نُسبت إلى مصدرها، ويُستحسن إجراء مراجعة مصادر رسمية قبل إبرازها في منتجات تحليلية لاحقة.
- **واجهة الموقع:** كود `src/app/page.tsx` و`src/app/news/page.tsx` يقرأ المواد المنشورة ديناميكيًا عبر `getPublishedContent` ويضيف الصورة عبر `media_assets`. لم أتمكن من اختبار `localhost:3000` في متصفح المستخدم مباشرة؛ تبويب localhost في Browser connector أعاد error page. يحتاج المشغّل تشغيل `npm run dev` ثم معاينة الرئيسية و`/news` وتقديم لقطة.
- لا تغييرات برمجية محلية، ولم تُدمج فروع PRs أو تُنشر نسخة جديدة على Vercel ضمن عملية ترحيل البيانات.

### 2026-11-11 — PR #13: إعادة هيكلة البطاقات في صفوف أفقية

- [PR #13](https://github.com/dinobahkam-wq/SAS_Platform/pull/13) (Draft) يضيف صفوف الأخبار المصنفة بحسب نوع المادة، بطاقات صور 16:9، ونوافذ منبثقة للنص الكامل والمصادر، مع ضبط تجاوب الهاتف والحركة.
- مقاسات موصى بها للصور الإخبارية: 1200×675 WebP، الرئيسية 1600×900؛ لم يُنفذ اختبار البناء المحلي بعد.

---

## 12 نوفمبر 2026 — تحديثات التنفيذ والقرارات

### Package — Editorial Surface Polish v1 (PR #15)

- **الفرع:** `feat/editorial-surface-polish-v1`
- **الحالة:** مرفوع على GitHub، PR مفتوح Draft، غير مدمج.
- **المخرجات الموثقة:** بطاقات خبر أكثر اتساقًا، نافذة قراءة مطورة، رأس متجاوب للهاتف، وحقوق تذييل معرّبة.
- **التحقق المطلوب:** typecheck/build على Windows، ومراجعة 360/390/768/1440px. لا تغييرات على Supabase أو الصور أو النشر وفق وصف الحزمة.

### Package — Arabic Two-Font Editorial System (PR #16)

- **الفرع:** `feat/two-font-editorial-system-v1`
- **الحالة:** مرفوع على GitHub، PR مفتوح Draft، غير مدمج.
- **المخرجات:** إلغاء استدعاء Thmanyah Serif Display في CSS الفعّال؛ توحيد العناوين على Tajarib Taweel والواجهة والمتن على Thmanyah Sans؛ إضافة سياسة تشكيل عربي محدود.
- **التحقق المطلوب:** فحص الخطوط على الصفحة الرئيسية والأخبار وصفحة المادة والمعاينة الداخلية، مع مراجعة أوزان الخطوط والتفاف العناوين على الهاتف وسطح المكتب.
- **ملاحظة:** الترخيص التجاري للخطوط لا يزال بوابة إطلاق مستقلة.

### Package — SAS Editorial Studio v2 (PR #17)

- **الفرع:** `feat/editorial-studio-v2-foundation`
- **الحالة:** مفتوح وغير Draft، غير مدمج.
- **المخرجات:** محرر متن بنيوي يدعم الفقرات والعناوين والاقتباسات والقوائم، ويحفظ بنية JSONB بإصدار 1، مع تحقق من المدخلات وتوافق مع المحتوى القديم.
- **حدود الحزمة:** لا Migration ولا مكتبات جديدة ولا تعديل في المحتوى المنشور أو مفاتيح الخدمة.
- **التحقق المطلوب:** typecheck/build، وإنشاء مسودة متعددة الكتل ثم حفظها وإعادة فتحها وإعادة ترتيب الكتل ومعاينة الصفحة العامة.

### Package — Public Homepage Editorial v2 (PR #18)

- **الفرع:** `feat/public-homepage-editorial-v2`
- **الرأس وقت التوثيق:** `a2931cbc22678145e52da2237466496375f3be99`
- **الحالة:** مفتوح Draft، غير مدمج.
- **المخرجات:** خبر رئيسي ومادتان مساندتان من المنشور فقط، تفضيل `is_featured`، منع التكرار في صفوف الأخبار، وتحسين ترتيب الصفحة الرئيسية واستجابتها.
- **حدود الحزمة:** لا تعديل على Supabase أو RLS أو الصور أو المواد المنشورة أو المصادقة أو النشر.
- **التحقق:** فحوص Windows والمراجعة البصرية لم تُثبت بعد على هذا الرأس. حالة Vercel كانت failure عند التحقق؛ سببها لم يُحسم.

### تشغيل المحتوى الفعلي

- أفاد المستخدم بنجاح نشر ستة أخبار في تجربة سابقة وربط صورها من مكتبة الوسائط. هذه إفادة تشغيلية من المستخدم؛ لم تُجرَ مطابقة جديدة مع سجلات Supabase في هذا التحديث.
- جرد WordPress المحلي بلغ 76 مادة في ملف خاص خارج المستودع، مع أربعة أرقام تاريخية متطابقة مبدئيًا (5816 و5762 و5788 و5599). لا يعني الجرد أن المحتوى استورد أو نُشر في قاعدة ساس.
- مسار الاستيراد المفضل: موصل WordPress لسحب النصوص، مع رفع المستخدم الصور إلى Supabase Storage وربطها يدويًا بكل مادة.

### المهمة التالية غير المنفذة

إضافة صورة الهوية التي حددها المستخدم بالاسم `ChatGPT 12 نوفمبر 2026، 10_27_45 ص-6` إلى يسار نص الهوية في مقدمة الصفحة، مع تشكيل خفيف وانتقائي لعبارة الشعار. لم يُعثر على مسار موثق لها في البحث على `main`، ولم تتضمن تغييرات PR #18 أصلًا بصريًا جديدًا؛ لذلك يبدأ التنفيذ بتحديد الملف على GitHub ثم تنفيذ التعديل واختباره محليًا.


### Package — Project Memory Refresh (PR #19)

- **الفرع:** `docs/project-memory-refresh-2026-11-12`
- **PR:** [#19](https://github.com/dinobahkam-wq/SAS_Platform/pull/19)
- **الحالة:** مفتوح، غير مدمج.
- **المخرجات:** تحديث الحالة والقرارات وسجل الحزم والمراجع، وإضافة موجز تنفيذ صورة الهوية الثابتة للصفحة الرئيسية.
- **النطاق:** توثيق فقط؛ لا تعديل على الكود أو Supabase أو Storage أو Vercel.

---

## 12 نوفمبر 2026 — توحيد الوثائق والأصل البصري في فرع التكامل

- **الفرع:** `integration/sas-mainline-2026-11-12`.
- **نقطة الأساس:** `bdbdee17e82b846a705030514617fcbfa3525035`.
- **Commit التوحيد:** `11cfd07512660f7b749c854ec8ced3731c0d02b5` (الفرع تحرك إليه fast-forward).
- **المصادر:** محتوى التوثيق من PR #10 وPR #19، مع الاحتفاظ بتاريخ Commit المصدر لكليهما في تاريخ Git.
- **المخرجات:** إدراج دراسة إعادة الإطلاق، ووثائق Package 02 (جرد الأرشيف ومراجعة 38 مادة ودليل التشغيل والعينة المنظمة)، وتحديثات القرارات والمراجع، ومواصفات صورة الهوية الثابتة.
- **الأصل البصري:** أضيفت صورة واحدة فقط من أصل ست صور في فرع PR #7، وهي `public/brand/صورة ChatGPT 12 نوفمبر 2026، 10_27_45 ص-6.png`. لم تُنقل الصور الخمس الأخرى.
- **حدود التغيير:** لا تعديل على كود التطبيق أو مخطط Supabase أو بيانات المحتوى أو Storage أو إعدادات Vercel. وجود صورة الهوية في المستودع لا يعني أنها رُبطت بعد بالصفحة الرئيسية.
- **حالة التحقق:** لم تُشغّل اختبارات على شجرة التوحيد الجديدة بعد. يلزم تشغيل `node --test` و`npm run typecheck` و`npm run build` ومراجعة الصورة على أحجام الشاشات المستهدفة.
- **النشر:** لم يتغير `main` ولم يحدث نشر إنتاجي. هذه نقطة تكامل للمراجعة المحلية قبل إعداد PR نهائي مستقل.

---

## 12 نوفمبر 2026 — دمج PR #20 إلى main وتحديث نقطة الاستئناف

- **PR:** [#20 — Integration/sas mainline 2026 11 12](https://github.com/dinobahkam-wq/SAS_Platform/pull/20).
- **الحالة:** مدمج؛ `merged_at=2026-11-12T11:50:12Z`.
- **Commit الدمج على main:** `697a1eb9cdde11537a45ef9e24dba969343bff53`.
- **الآباء:** `c7e6a04bc5623457889cbbd9c8563ce05d900370` وCommit التوحيد `11cfd07512660f7b749c854ec8ced3731c0d02b5`.
- **النتيجة:** أصبح `main` يحتوي حزم التكامل والوثائق المختارة وصورة الهوية السادسة.
- **ما بعد الدمج:** تقدم فرع التكامل بتحديثين توثيقيين فقط لتسجيل Commit التوحيد ودمج PR #20: `78991cb5bccc511de356eb7e4d7af7d91e15ec70` و`f44dd11c5cc575d02da899fe8703af2dcf5b40a3`. المقارنة الحالية بين `main` والتكامل تُظهر اختلاف ملفي `CURRENT_STATE.md` و`CHANGELOG.md` فقط، ولا تظهر تغييرات في كود التطبيق.
- **التحقق:** لم يُعثر على GitHub Actions Workflow Run للرأس `f44dd11`، وحالة Vercel المبلّغ عنها لذلك الرأس `failure`. لا تُعد هذه الحزمة مختبرة أو جاهزة للنشر حتى مراجعة السبب وإعادة الاختبارات محليًا.


---

### 2026-11-12 — إغلاق استوديو الصور الإخبارية ودمج النسخة الموحدة

- **الفروع المصدرية:** `feat/news-studio-controls-v1` و`feat/news-studio-layout-engine-v2` و`feat/news-studio-live-workspace-v1`.
- **التجميع:** PR #28 على `feat/news-studio-consolidated-v1`، ثم دُمج في `integration/sas-mainline-2026-11-12`.
- **Commit الدمج:** `20f57b10df1c3712d572de832b94bde71f7c4235`.
- **الوظائف:** المقاسات والألوان والقوالب، إعدادات الخط والصورة والهوامش، استيراد JSON/Markdown/TXT، حد موجز 250 كلمة وتعدد الصفحات، تحديد وتحريك وتحجيم العنوان والموجز والصورة بطبقة SVG فوق Canvas، والحفاظ على نسبة أبعاد الصورة.
- **تسوية PRs:** أُغلقت PRs #25 و#26 و#27 بعد استيعابها في #28؛ لا تُعد عمليات دمج مستقلة مطلوبة.
- **اختبار المستخدم:** نجاح `npm run typecheck` و`npm run build` محليًا على رأس `2fcd4ad9bdcfcde240f4755e00c59f0c6edff22c`، ثم أكد المستخدم نجاح اختبارات الاستيراد والتحريك والتحجيم وتصدير PNG.
- **الحدود:** لا Migration أو تغيير Supabase ضمن PR #28. لا يُسجل نشر إنتاجي. وظائف Layers وUndo/Redo والمساطر والتحرير النصي المباشر المتقدم تبقى عناصر لاحقة غير مثبتة ضمن قبول هذه الحزمة.
- **الوثيقة:** [استكمال استوديو الصور](../news-studio-completion-2026-11-12.md).

### 2026-11-12 — مزامنة أصل الشعار من main إلى التكامل

- **PR:** [#29](https://github.com/dinobahkam-wq/SAS_Platform/pull/29).
- **النتيجة:** دمج ملف الشعار الأبيض الخلفية الذي كان موجودًا في main فقط إلى فرع التكامل.
- **Commit:** `d06f769db0e76cecb2e315dc535c8cc1b9a4ea92`.
- **حدود التغيير:** مزامنة أصل بصري؛ لا تعديل في كود التطبيق أو مخطط Supabase.

### 2026-11-12 — تأسيس مرحلة الإحاطة اليومية V1

- **الفرع:** `feat/daily-briefing-v1`، مبني على فرع التكامل بعد PR #29.
- **الوثائق:** `docs/daily-briefing-v1.md` و`docs/news-studio-completion-2026-11-12.md`، مع تحديث الحالة والقرارات والمراجع وسير العمل.
- **النطاق الحالي:** توثيق المنتج وتدقيق النقل فقط؛ لا صفحة عامة أو لوحة إدارة أو Migration جديدة في هذه الحزمة.
- **المرجع القديم:** `dinobahkam-wq/SAS` / `feature/daily-briefing-v1`؛ مرجع وظيفي لا يُنسخ مباشرة.
- **الخطوة التالية:** تدقيق نموذج البيانات القديم ومقارنته بمخطط SAS_Platform، ثم قرار مستقل حول وحدة التطور والعلاقات والصلاحيات قبل أي تنفيذ.

- **PR #30:** [تجهيز مرحلة الإحاطة اليومية V1](https://github.com/dinobahkam-wq/SAS_Platform/pull/30) — Draft، توثيق فقط، غير مدمج.


### 2026-11-12 — Package: Daily Briefing Experience & Architecture Audit

- **الفرع:** `feat/daily-briefing-experience-v1`، مبني على `feat/daily-briefing-v1`.
- **المخرجات:** مواصفة تجربة بصرية وتفاعلية للإحاطة، وتدقيق معماري يقارن النموذج القديم بمخطط SAS_Platform الحالي.
- **قرارات التصميم المقترحة:** وثيقة رقمية نصية بلا صور إخبارية؛ Evidence-first؛ بطاقة المصدر بجوار كل معلومة؛ فصل واضح بين FACT / POSITION / CLAIM / ANALYSIS؛ GPT للمحرر فقط داخل غرفة التحرير.
- **النتيجة المعمارية:** الاستفادة من `content_sources` و`content_source_links` دون إنشاء مكتبة مصادر موازية؛ سجل التطور مستقل عن `content_items` لأن التطور لا يشترط أن يكون مادة منشورة.
- **الحدود:** توثيق فقط؛ لا كود واجهة، ولا SQL/Migration، ولا تعديل Supabase، ولا تكامل GPT، ولا نشر.
- **التحقق:** فحص ساكن لملفات GitHub في المستودع الرئيسي والمرجع القديم؛ لم تُشغّل اختبارات أو قاعدة بيانات.
- **الخطوة التالية:** مراجعة واعتماد نموذج البيانات والصلاحيات ثم تصميم ERD وMigration مراجعة.


### 2026-11-12 — Daily Briefing Handoff for New Session

- أضيفت [وثيقة التسليم](../DAILY_BRIEFING_HANDOFF_2026-11-12.md) لتثبيت السياق والخطة التنفيذية وتعليمات الاستئناف.
- **الحالة الحية وقت التوثيق:** PR #30 وPR #31 مفتوحان Draft وغير مدمجين؛ PR #31 مكدس فوق فرع PR #30.
- **التالي:** Package 1 — Data Model & Security Design قبل أي واجهة أو Migration.
- **لا تغيير:** لا Supabase، لا كود تشغيل، لا GPT، لا نشر.

---

### 2026-11-12 — Package 1: Daily Briefing Data Model & Security Design

- **الفرع:** `feat/daily-briefing-data-model-security-v1`.
- **الأصل:** رأس PR #31 `8b0da6fb28e7e4a5ef88b0bed7c1b66f4bb6e8ef)، مع الحفاظ على تكديس PR #30 وPR #31 كما هو.
- **المخرجات:** `docs/daily-briefing-data-model-security-v1.md`، `docs/sql/daily_briefing_package1.draft.sql`، `docs/sql/daily_briefing_package1_verification.sql`.
- **التصميم:** هوية عدد مستقلة، نسخ تحريرية وتصحيحات منفصلة، سجل تطورات مستقل، ربط مصادر مشترك، عناصر لكل نسخة، علاقات سياقية، وسجل تدقيق append-only.
- **الأمن:** RLS للجداول الجديدة؛ عدم منح anon وصولًا مباشرًا؛ RPCs قراءة عامة محدودة؛ RPCs دورة العمل SECURITY INVOKER؛ قيود على الانتقالات والنسخ المنشورة وهوية العدد؛ حراس بيانات الإنشاء وسجل التدقيق.
- **تحسينات على المسودة الأولية:** إضافة checked_at؛ ضمان أن نقاط الموجز التنفيذي مرتبطة بتطورات سجل التطورات؛ مؤشر أرشيف مركب يدعم الإصدارات الخاصة في التاريخ نفسه؛ منع مسح مؤشر النسخة المنشورة؛ منع تعديل metadata الإنشاء وملاحظات المراجعة خارج انتقال الحالة.
- **مراجعة قاعدة البيانات:** تأكيد وجود private.has_any_role(text[]) وأنها تتحقق من المستخدم النشط؛ تأكيد أن public.user_roles يحتوي admin/editor/author وأن admin واحدًا نشط وقت الفحص؛ لم تكن هناك أدوار editor نشطة.
- **اختبارات:** فحص ساكن للبنية النصية لمسودة SQL فقط. لا ادعاء باجتياز PostgreSQL parser أو تطبيق Migration أو اختبار RLS محلي.
- **الحدود:** لا كتابة إلى Supabase البعيد؛ لا بيانات اختبار؛ لا نشر Vercel؛ لا دمج PRs السابقة.
- **التالي:** مراجعة PR الحزمة، ثم توليد ملف Migration بواسطة `supabase migration new daily_briefing_package1` محليًا، واختباره عبر `supabase db reset` واستعلامات التحقق قبل طلب موافقة منفصلة على أي تطبيق بعيد.

- **PR #32:** [مراجعة Package 1](https://github.com/dinobahkam-wq/SAS_Platform/pull/32) — مفتوح Draft، غير مدمج؛ مكدس فوق PR #31.
- **حالة الفحص:** GitHub compare: ahead 13 / behind 0 وmergeable=true. Vercel status: failure على رأس PR وقت الفحص؛ لم يُستنتج السبب ولم يُنفذ نشر.


### 2026-11-12 — Package 1: Daily Briefing Data Model & Security (Draft)

- **فرع التنفيذ:** `feat/daily-briefing-data-model-security-v1`، متفرع من رأس PR #31 `8b0da6fb28e7e4a5ef88b0bed7c1b66f4bb6e8ef`.
- **الوثائق:** `docs/daily-briefing-data-model-security-v1.md`.
- **SQL:** `docs/sql/daily_briefing_package1.draft.sql` — مسودة مراجعة وليست Migration قابلة للتطبيق.
- **التحقق:** `docs/sql/daily_briefing_package1_verification.sql`.
- **ما يغطيه التصميم:** 7 جداول جديدة، توسيع مكتبة المصادر بثلاثة حقول، دورة مراجعة واعتماد ونشر، تصحيحات بإصدارات مستقلة، snapshot ثابت، سجل تدقيق، RLS وواجهات قراءة عامة محدودة.
- **فحص قاعدة البيانات:** استعلامات قراءة فقط على مشروع Supabase لتأكيد أسماء الأعمدة والأدوار والدالة المساعدة والامتيازات. لم تتغير قاعدة البيانات.
- **الاختبارات:** فحص lexical لنص SQL فقط؛ لا PostgreSQL parser، ولا db reset محلي، ولا RLS behavior tests. لا TypeScript/Build لأن الحزمة لا تغيّر التطبيق.
- **الحالة:** مرفوعة على فرع مستقل؛ بانتظار المراجعة واختبار Windows المحلي. لم تُدمج ولم تُطبق على Supabase البعيد ولم تُنشر.
- **الخطوة التالية:** توليد Migration محلية من CLI، تطبيقها على Supabase المحلي، إصلاح أخطاء parser/constraints/RLS، ثم إعادة توثيق النتائج قبل أي قرار تطبيق بعيد.


### 2026-11-12 — Package 1 PR #32 status update

- [PR #32](https://github.com/dinobahkam-wq/SAS_Platform/pull/32) مفتوح Draft وغير مدمج، فوق PR #31.
- أضيفت تشديدات لمسودة SQL: إنشاء العدد بحالة active فقط، تثبيت هوية العدد بعد أول نسخة، منع تفريغ مؤشر النسخة المنشورة، حماية metadata، وسجل تدقيق append-only.
- أضيفت اختبارات يدوية تغطي هذه القيود.
- Vercel check: failure بسبب `build-rate-limit` وفق الرابط المرفق؛ لا يثبت وجود خطأ في التطبيق، ولا يثبت نجاح البناء.
- الحالة: بانتظار اختبار PostgreSQL محلي ومراجعة بشرية؛ لا تطبيق بعيد ولا دمج.


### 2026-11-12 — Package 1 source visibility hardening

- مطابقة مسودة الحزمة مع مخطط وسياسات `content_sources` الحقيقية.
- إضافة عرض المصادر للعامة باختيار صريح لكل ارتباط تطوير/مصدر، مع افتراضية خاصة.
- قصر Snapshot العام على المصادر النشطة التي اختيرت للعرض، وفرض وجود مصدر عام صالح عند النشر.
- إزالة تعديل امتيازات الجداول الأساسية من Migration لتضييق نطاق التغيير.
- التحديثات على فرع الحزمة فقط؛ لا DDL على Supabase البعيد.


### 2026-11-13 — Package 1 applied to production

- Applied Supabase migration `20261112211738_daily_briefing_package1` to project `budsfbyrdpjkobqstpyr`.
- Created canonical migration file `supabase/migrations/20261112211738_daily_briefing_package1.sql` on the package branch.
- Verified seven briefing tables with RLS enabled, 23 RLS policies, no direct anon SELECT grants, audit table SELECT-only for authenticated, and public read RPC behavior on empty/unknown editions.
- Verified `content_sources` metadata fields and opt-in public source visibility defaulting false.
- No test records inserted; no production content created.
- Advisor notes: two intentional public SECURITY DEFINER read RPC warnings; one existing Auth leaked-password-protection warning; 13 unindexed FK INFO findings and unused indexes expected for empty new tables.
- Package remains in open Draft PR #32; no merge or Vercel deployment.


- Regenerated `src/types/database.types.ts` from the live Supabase schema after Package 1 migration, including all briefing tables and RPC signatures.


### 2026-11-13 — Public Daily Briefing Experience V1

- Added `/briefings` public archive and `/briefings/[slug]` public reader.
- Added server-side data access through the existing public read RPCs only; no direct public table reads or write operations.
- Added a source-first development register, evidence type and verification labels, publication/occurrence times, per-development source cards, source index, methodology disclosure, and a collapsed secondary SAS analysis section.
- Added Daily Briefing to the public navigation and responsive styles.
- Verified production database currently has zero editions and zero published revisions; archive RPC returns an empty array. Empty state is intentional; no demo content inserted.
- User's updated editorial direction prioritizes the development ledger and reduces SAS analysis. Package 1 still enforces a required 400–650 word analysis; a follow-up schema amendment is needed and requires approval before production application.
- Local typecheck/build not yet run. No merge or deployment.


- Opened Draft PR #33 from `feat/daily-briefing-public-experience-v1` to `feat/daily-briefing-data-model-security-v1`; implementation code checkpoint `a178b8a7782f67fbaa38005f8c279913ea7fce95`, mergeable at last check. Subsequent commits updated documentation.
- No GitHub Actions runs were reported for this commit. Vercel status failed with `build-rate-limit` (account/plan build limit), not a code test result. No manual deployment.


### 2026-11-13 — First real Daily Briefing edition published

- Applied `20261113074127_briefing_analysis_optional_source_first_v1` to production: optional SAS commentary; no 400–650-word analysis gate.
- Published briefing edition #1 for 2026-11-12 at slug `daily-briefing-2026-11-12` with **24 verified-source-linked developments, 5 executive points, 24 distinct public source URLs**.
- Persisted source dossier to `docs/briefings/2026-11-12.verified.json`.
- Verified public archive/detail RPC output and audit events. Six of the 24 records represent sourced claims, explicitly attributed rather than independently confirmed facts.
- Regenerated Supabase TypeScript types after the production migration.
- No Vercel deployment or merge; PR #33 remains a draft.


### 2026-11-13 — Public Briefing mobile visual V2

- Introduced compact, clickable source citations with responsive popovers and original-source links.
- Removed public display of verification notes while retaining verification-status labels.
- Replaced the five summary cards with a single connected executive-summary paragraph retaining each source citation.
- Added restrained semantic color to type badges and numeric highlights.
- Increased titles, body copy, metadata and tap targets for mobile-first reading.
- Reduced duplicate source-index bulk to a compact source count.
- Verified via read-only Supabase query that the published issue has 24 distinct headline/order pairs. PDF capture exhibits visual repetition that is not in the database snapshot.
- No DB writes, deployment, or merge. Windows typecheck/build and responsive UI inspection still pending.


- Opened Draft PR #34 (https://github.com/dinobahkam-wq/SAS_Platform/pull/34), stacked on PR #33. GitHub reported mergeable=true at last check. Code presence checks passed; local typecheck/build not yet run.


### 2026-11-13 — Briefing V2.1 editorial layout and tab filters

- Removed static public disclaimer notice and decorative English section overlines, including archive headings.
- Removed executive summary card background/border to create a formal continuous text block; retained inline citation disclosures.
- Strengthened inter-development separators and changed the numbered-event connector into a dotted vertical flow.
- Added interactive in-edition filters (All/Yemen/International/Official Statements/Economy/Sports/Trending Tweets), with per-filter counts and explicit empty states.
- Clarified the filters use existing published snapshot data only; Trending Tweets is currently based on X/Twitter source URLs, **not** actual trending analytics.
- No content/SQL changes, no Vercel deployment. Local typecheck/build and mobile UX verification pending.


### 2026-11-13 — Daily Briefing visual V3

- Introduced monochrome visual identity for the public reader and hierarchically split edition headline.
- Removed large coverage-window publication metadata card, retaining dates in the underlying immutable snapshot.
- Made executive summary collapsible and removed its duplicate source controls; citations remain on developments.
- Added source-dated server-side context indicator table (Brent, global spot gold, modeled temperatures in Mukalla/Sana'a/Aden) with source links and unavailable states.
- Gold and Open-Meteo have keyless fetch paths; Brent requires optional server-only OILPRICEAPI_KEY and confirmed public display rights.
- Confirmed provider licensing review is required before launching a commercial/public production product.
- No SQL, no changes to news content, no merge or Vercel deployment. Local typecheck/build and browser verification remain outstanding.


- Opened [Draft PR #35](https://github.com/dinobahkam-wq/SAS_Platform/pull/35) stacked on PR #34. GitHub reports mergeable=true; no local code build or browser test claimed.


### 2026-11-13 — Daily Briefing Compact Intelligence V4

- Replaced live commodity display with edition-dated, source-linked historic Brent futures close ($95.82) and spot XAU/USD gold close ($3,876.75) for 2026-11-12, saved to versioned JSON.
- Separated current 3-city Open-Meteo weather into compact strip explicitly marked as live rather than an historic reading.
- Added four attributed front entries with non-assertive `unverified` territorial-change classification and a collapsed approximate location schematic (not a control map).
- Removed repeated edition number above headline, reduced empty header space, and used Google Material Symbols Rounded and grayscale presentation.
- No production database or published edition snapshot mutation. Source licenses, typecheck/build and browser QA remain pending.


- Opened [Draft PR #36](https://github.com/dinobahkam-wq/SAS_Platform/pull/36) stacked on PR #35, mergeable at last GitHub check. File-level integrity checks confirmed 2 dated market quotes, 4 unverified front entries, a collapsible schematic, and removed duplicate edition number. No local compilation or browser tests yet.


### 2026-11-13 — Source-dated Frontline Map V1

- Added "$" prefix to historical Brent and gold amounts, preserving LTR numeric ordering.
- Replaced executive-summary disclosure text chevron with Material Symbols Rounded arrow.
- Enhanced schematic frontline map with green government, red Houthi and gray unresolved legend, plus dated source-backed prior reported gains.
- Added five front activity records for 12 November and two separately dated earlier reports; no territorial gain is asserted for 12 November without evidence.
- Preserved public source links and clear distinction between reports and independently verified territorial boundaries.
- No Supabase changes, merge or deployment; local compilation and mobile UX testing pending.

- Opened Draft PR #37 stacked on PR #36; GitHub comparison reports 9 commits ahead and no divergent base commits. No build or deployment claimed.


### 2026-11-13 — Exchange rate indicator V5

- Replaced frontline display and schematic map with dated USD/SAR buy/sell comparisons between Sana'a and Aden.
- Versioned 12 Nov 2026 YER quotes with cited price-board sources: Sana'a USD 530/533, SAR 139.50/140.20; Aden USD 1,568/1,579, SAR 410/413.
- Refactored dated context types and compact exchange-rate UI, preserving existing historical oil/gold quotes, live weather, dollar prefix, and Material Symbols summary toggle.
- No new Supabase migration or edits, no merge or Vercel deployment. Local typecheck/build and responsive inspection pending.


### 2026-11-13 — Daily Briefing PDF print/export V1

- Added `تصدير PDF` link beside published edition metadata.
- Added dedicated `/briefings/[slug]/print` A4 RTL route, with native browser PDF save workflow.
- Print route includes every published development, source titles and clickable URLs, the executive summary irrespective of its collapsed web state, dated markets and exchange rates, methodology and correction metadata.
- Suppressed page navigation, interactive popovers and live weather from the print edition.
- Added print-specific pagination, legible text and optional print page footer.
- No Supabase changes, Git merges or Vercel release; local typecheck/build and PDF screenshot review still pending.

- Opened Draft [PR #39](https://github.com/dinobahkam-wq/SAS_Platform/pull/39). File-level verification passed for the print route, complete developments, original citations, dated context, A4 styles, page counters and print action. No local PDF rendering/build was claimed.


### 2026-11-13 — Colored SAS brand in PDF print masthead
- Reused the existing approved full-color `BrandLogo` component in `src/app/briefings/[slug]/print/page.tsx` instead of the wordmark rendered as text.
- Adjusted `print.css` image dimensions for A4 and preserved print colors; removed duplicate caption text because the source logo contains the full brand mark.
- No DB/content modifications, PR merge or deployment; local re-export QA required.


### 2026-11-13 — Selective color accents and Arabic FX currency names

- Replaced USD and SAR visual abbreviations with full Arabic names in website and A4 PDF exchange-rate tables.
- Added muted teal and bronze accents to significant market figures, section titles and summary highlights, preserving monochrome SAS foundations.
- Matched print CSS to the approved full-color original logo; did not alter source data or published snapshots.
- No database changes, PR merge, deployment, or local build claimed.


### 2026-11-13 — Main release consolidation (GitHub)

- Merged [PR #41](https://github.com/dinobahkam-wq/SAS_Platform/pull/41): complete approved SAS Platform/News Studio/Daily Briefing line into `main`; merge commit `3728a5c13863831874f30b320dfcfc6cc4df9f5b`.
- Source had 204 commits ahead and zero behind main when PR was opened. GitHub confirmed merged, and the last source commit is an ancestor of main.
- Closed superseded Daily Briefing PRs #30–#40; historical branches were **not deleted**.
- Did not manually deploy to Vercel, run a new Supabase migration, modify published editorial data, or delete Windows changes.
- Vercel last observed `BLOCKED` / `live=false`, with failed Vercel commit check. No new verified clean build from CI in this session. A local Windows `typecheck` and `build` remains required for final acceptance.
