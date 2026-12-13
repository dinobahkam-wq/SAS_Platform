# مراجع SAS 2.0 — 13 ديسمبر 2026

- [PR #93](https://github.com/dinobahkam-wq/SAS_Platform/pull/93)؛ [رأس الكود المختبر](https://github.com/dinobahkam-wq/SAS_Platform/commit/90e1532d224f58fb235ca5d2511f6404abcce0a0).
- [التسليم الهندسي وخارطة الاستئناف](HANDOFF_2026-12-13_SAS_2_0_FOUNDATION.md).
- [سجل تنفيذ Foundation](../sas-2.0-foundation-2026-12-13.md)؛ [القياسات النهائية](../sas-2.0-foundation-baseline-2026-12-13.md).
- [CI](https://github.com/dinobahkam-wq/SAS_Platform/actions/runs/49089737218)؛ [QA](https://github.com/dinobahkam-wq/SAS_Platform/actions/runs/49089737250)؛ [Live](https://github.com/dinobahkam-wq/SAS_Platform/actions/runs/49089737145).
- أدوات الجرد: scripts/foundation-inventory.mjs؛ اختبارات: tests/foundation-*.test.mjs؛ QA: qa/foundation/؛ قياس الحزم: scripts/foundation-build-metrics.mjs؛ workflows: ci.yml وfoundation-qa.yml وfoundation-live-baseline.yml.

---

# المراجع وروابط التنفيذ

**اقرأ الوثيقة المرجعية من الفرع الذي يحتويها.** فروع الميزات مفتوحة فوق `main`، لذلك قد لا يتوفر كل ما يلي على `main` بعد.

## مصدر الكود والقرارات

- [المستودع الرئيسي](https://github.com/dinobahkam-wq/SAS_Platform)
- [كل طلبات الدمج](https://github.com/dinobahkam-wq/SAS_Platform/pulls)
- [آخر حزمة تثبيت PR #7](https://github.com/dinobahkam-wq/SAS_Platform/pull/7)
- [الواجهة التحريرية العامة PR #6](https://github.com/dinobahkam-wq/SAS_Platform/pull/6)
- [النظام B PR #5](https://github.com/dinobahkam-wq/SAS_Platform/pull/5)

## الوثائق الهندسية والتصميمية الموجودة في فروع التنفيذ

- `docs/editorial-database-design.md`: النموذج التحريري الموحد، جدول `content_items`، صلاحيات النشر.
- `docs/development-workflow.md`: تطوير GitHub وSupabase CLI والمراجعة.
- `docs/brand-typography-ab-review.md`: المقارنة التاريخية A/B؛ بعض النسخ السابقة لا تسجل قرار اعتماد B النهائي.
- `docs/brand-system-b-adoption-v1.md`: المرجع النهائي لاعتماد الطباعية وتوزيع الأوزان.
- `docs/public-editorial-experience-v1.md`: المسارات العامة وربطها بالمحتوى.
- `docs/public-editorial-stability-v1.md`: تفاصيل إصلاحات Package 01 والتحقق المطلوب.

## ملفات التنفيذ الأساسية

- `src/app/globals.css`: ملفات الخطوط، الدلالات الطباعية، الواجهة العامة والإدارة.
- `src/app/page.tsx`: الصفحة الرئيسية.
- `src/app/news/page.tsx`، `analysis/page.tsx`، `research/page.tsx`، `media/page.tsx`: أقسام التحرير.
- `src/app/content/[slug]/page.tsx`: صفحة المادة.
- `src/components/public-site.tsx`، `section-landing.tsx`: المكونات العامة.
- `src/lib/public-content.ts`: القراءة العامة من Supabase.
- `src/app/admin/content/actions.ts`: حفظ ونشر مواد غرفة التحرير.
- `supabase/migrations/`: ملفات مخطط قاعدة البيانات والصلاحيات.
- `public/brand/`: ملفات شعار ساس.
- `public/fonts/`: الخطوط المثبتة — **وجودها لا يثبت ترخيص استخدامها العام**.

## قاعدة الاستعادة

ابدأ بهذا الدليل، ثم افتح ملفات Github الحالية حسب روابطها، ولا تستنتج وجود الملف على `main` لمجرد وروده هنا. عند اختلاف GitHub الفعلي مع هذه الصفحات، اذكر الاختلاف وحدّث الوثائق في فرع الحزمة.


---

## تحديث المراجع — 12 نوفمبر 2026

### أحدث سلسلة واجهة ومحرر

- [PR #15 — بطاقات الأخبار والنافذة المنبثقة ورأس الهاتف](https://github.com/dinobahkam-wq/SAS_Platform/pull/15)
- [PR #16 — نظام الخطين Tajarib + Thmanyah Sans](https://github.com/dinobahkam-wq/SAS_Platform/pull/16)
- [PR #17 — غرفة التحرير البنيوية v2](https://github.com/dinobahkam-wq/SAS_Platform/pull/17)
- [PR #18 — هرم الصفحة الرئيسية التحريري v2](https://github.com/dinobahkam-wq/SAS_Platform/pull/18)
- [الفرع الحالي للصفحة الرئيسية](https://github.com/dinobahkam-wq/SAS_Platform/tree/feat/public-homepage-editorial-v2)
- [توثيق تنفيذ الصفحة الرئيسية v2 داخل فرع PR #18](https://github.com/dinobahkam-wq/SAS_Platform/blob/feat/public-homepage-editorial-v2/docs/project-memory/PUBLIC_HOMEPAGE_EDITORIAL_V2_2026-11-12.md)
- [توثيق نظام الخطين داخل سلسلة التطوير](https://github.com/dinobahkam-wq/SAS_Platform/blob/feat/public-homepage-editorial-v2/docs/project-memory/ARABIC_TWO_FONT_SYSTEM_2026-11-11.md)

### ملفات مهمة في أحدث الواجهة

- `src/app/page.tsx`: تركيب الصفحة الرئيسية واختيار الخبر الرئيسي والمواد المساندة.
- `src/components/homepage-lead.tsx`: مكون الخبر الرئيسي والمواد المساندة.
- `src/components/editorial-rail.tsx`: صفوف المواد الأفقية والنافذة التفصيلية.
- `src/app/globals.css`: قواعد الخطوط والبطاقات والصفوف والنافذة والواجهة المتجاوبة.
- `src/components/content-form.tsx` و`src/app/admin/content/actions.ts`: محرر المادة وحفظ بنية المتن.
- `docs/project-memory/HOMEPAGE_HERO_VISUAL_DIRECTION_2026-11-12.md`: مواصفات صورة الهوية الثابتة؛ التنفيذ ما زال معلقًا إلى حين التحقق من مسار الصورة.

### حالة الذاكرة بين الفروع

- ملفات الذاكرة التنفيذية الأساسية موجودة في `main` منذ PR #8، عند الرأس `c7e6a04bc5623457889cbbd9c8563ce05d900370`.
- سلسلة PR #15–#18 متتابعة فوق فروع ميزات أقدم، ولا تفترض أن كل وثائق `main` انتقلت تلقائيًا إلى فرع PR #18.
- عند بدء محادثة جديدة، اقرأ ملفات الذاكرة من `main` أو أحدث PR توثيق مدمج، ثم اقرأ وثائق التنفيذ من فرع PR #18، وتحقق من SHA الحالي مباشرة.


### تحديث الذاكرة الحالية

- [PR #19 — تحديث الذاكرة التنفيذية ومواصفات صورة الهوية](https://github.com/dinobahkam-wq/SAS_Platform/pull/19)
- [فرع تحديث الذاكرة](https://github.com/dinobahkam-wq/SAS_Platform/tree/docs/project-memory-refresh-2026-11-12)


---

## تحديث المراجع — 12 نوفمبر 2026: استوديو الصور والإحاطة اليومية

### استوديو الصور الإخبارية

- [PR #28 — دمج محرك التخطيط ومساحة العمل التفاعلية](https://github.com/dinobahkam-wq/SAS_Platform/pull/28) — مدمج في فرع التكامل.
- [Commit دمج PR #28](https://github.com/dinobahkam-wq/SAS_Platform/commit/20f57b10df1c3712d572de832b94bde71f7c4235).
- [PR #29 — مزامنة أصل الشعار من main إلى التكامل](https://github.com/dinobahkam-wq/SAS_Platform/pull/29) — مدمج.
- [توثيق قبول الاستوديو](../news-studio-completion-2026-11-12.md).

### الإحاطة اليومية V1

- [مواصفات المنتج وخطة النقل](../daily-briefing-v1.md).
- [الفرع النشط](https://github.com/dinobahkam-wq/SAS_Platform/tree/feat/daily-briefing-v1).
- [النموذج القديم في مستودع SAS](https://github.com/dinobahkam-wq/SAS/tree/feature/daily-briefing-v1) — مرجع فقط، وليس مصدرًا للكود أو المخطط الجديد.
- [الصفحة العامة القديمة](https://github.com/dinobahkam-wq/SAS/blob/feature/daily-briefing-v1/app/briefings/page.tsx).
- [محرر الإحاطة القديم](https://github.com/dinobahkam-wq/SAS/blob/feature/daily-briefing-v1/app/admin/briefings/page.tsx).
- [SQL القراءة العامة القديم](https://github.com/dinobahkam-wq/SAS/blob/feature/daily-briefing-v1/docs/database/sas_public_briefing_latest_v1.sql).

### نقطة التنفيذ الحالية

- لا يوجد في فرع تكامل SAS_Platform مسارا `/briefings` أو `/admin/briefings` حتى تاريخ هذا التحديث.
- لا توجد Migrations خاصة بالإحاطة في `supabase/migrations/`.
- يجب تدقيق مخطط `public.content_items` و`public.content_sources` وعلاقاتها قبل تقرير نموذج البيانات.

- [PR #30 — تجهيز مرحلة الإحاطة اليومية V1 (Draft، توثيق فقط)](https://github.com/dinobahkam-wq/SAS_Platform/pull/30).


### تسليم الإحاطة اليومية — 12 نوفمبر 2026

- [وثيقة استئناف العمل والخطة التنفيذية](../DAILY_BRIEFING_HANDOFF_2026-11-12.md).
- [PR #31 — تجربة الإحاطة والتدقيق المعماري](https://github.com/dinobahkam-wq/SAS_Platform/pull/31) — Draft.
- [فرع تجربة الإحاطة](https://github.com/dinobahkam-wq/SAS_Platform/tree/feat/daily-briefing-experience-v1).
- [PR #30 — تأسيس مواصفات الإحاطة](https://github.com/dinobahkam-wq/SAS_Platform/pull/30) — Draft.

### Package 1 — Data Model & Security Design

- [وثيقة نموذج البيانات والأمن](../daily-briefing-data-model-security-v1.md).
- [مسودة SQL للمراجعة فقط](../sql/daily_briefing_package1.draft.sql) — ليست Migration مطبقة.
- [استعلامات التحقق المحلي](../sql/daily_briefing_package1_verification.sql).
- [فرع Package 1](https://github.com/dinobahkam-wq/SAS_Platform/tree/feat/daily-briefing-data-model-security-v1).
- [PR #32 — Package 1 Data Model & Security Design](https://github.com/dinobahkam-wq/SAS_Platform/pull/32) — Draft، مكدس فوق PR #31.
- [فرع Package 1](https://github.com/dinobahkam-wq/SAS_Platform/tree/feat/daily-briefing-data-model-security-v1).


### Package 1 — Data Model & Security

- [فرع نموذج البيانات والأمان](https://github.com/dinobahkam-wq/SAS_Platform/tree/feat/daily-briefing-data-model-security-v1).
- [تصميم البيانات والأمان](https://github.com/dinobahkam-wq/SAS_Platform/blob/feat/daily-briefing-data-model-security-v1/docs/daily-briefing-data-model-security-v1.md).
- [مسودة SQL للمراجعة](https://github.com/dinobahkam-wq/SAS_Platform/blob/feat/daily-briefing-data-model-security-v1/docs/sql/daily_briefing_package1.draft.sql).
- [استعلامات التحقق](https://github.com/dinobahkam-wq/SAS_Platform/blob/feat/daily-briefing-data-model-security-v1/docs/sql/daily_briefing_package1_verification.sql).
- الحالة: لم تُطبق Migration محليًا أو بعيدًا حتى إكمال المراجعة والاختبارات.


- [PR #32 — Package 1: Data Model & Security (Draft)](https://github.com/dinobahkam-wq/SAS_Platform/pull/32).


### Package 1 production migration

- [Migration `20261112211738_daily_briefing_package1`](https://github.com/dinobahkam-wq/SAS_Platform/blob/feat/daily-briefing-data-model-security-v1/supabase/migrations/20261112211738_daily_briefing_package1.sql).
