# Brand: لقمة (Luqma)

Angle (from `fixes.md`): for Arabic speakers tired of calorie apps that do not
know their food, لقمة understands «نص صحن كبسة» on the device, free, offline.

## Name

20 candidates, five kept:

| name | style | why | risk |
| --- | --- | --- | --- |
| **لقمة / Luqma** | metaphor | a bite of food; two syllables; reads the same in every dialect; says "food" not "steps" | common word, so the trademark would rest on the logo and the combined mark |
| صحني / Sahni | descriptive | "my plate"; matches the صحن unit the parser uses | "Sahni" is also a surname |
| حصّة / Hissa | descriptive | "portion"; the thing the app measures | also a female given name |
| ميزانك / Mizanak | compound | "your balance", budget and scale in one word | longer, harder for non-Arabic speakers |
| سعراتي / Suaarati | descriptive | "my calories"; obvious | generic, close to several existing apps |

Cut: خطوتي, خطى, ستيب (sound or meaning close to the original), كالوري (generic),
فتنس (English loan), ريجيم (negative), ديلي (generic), ماي كال, كاونت, نيوتري,
فوديز, أكلتي, طبقي, مائدة, وزني.

**Recommended: لقمة (Luqma).** It is the only one that names the angle (food
in words, one bite at a time) and sounds nothing like the original. The app
ships under it now; renaming later is a one-line change in `luqma/js/app.js`,
the manifest and the folder name.

### Checks (screening only, not legal clearance)

| check | لقمة / Luqma | صحني | حصّة | ميزانك | سعراتي |
| --- | --- | --- | --- | --- | --- |
| US trademark (tmsearch.uspto.gov, classes 9, 42) | to run | to run | to run | to run | to run |
| EU trademark (euipo eSearch / TMview) | to run | to run | to run | to run | to run |
| GCC / Saudi (saip.gov.sa) and UAE (tm.gov.ae) | to run | to run | to run | to run | to run |
| WIPO Global Brand Database | to run | to run | to run | to run | to run |
| domain luqma.app / .com | to run | to run | to run | to run | to run |
| App Store and Google Play exact name | to run | to run | to run | to run | to run |
| handles (X, Instagram, TikTok, GitHub) | to run | to run | to run | to run | to run |
| web search "name + سعرات" | to run | to run | to run | to run | to run |

None of these could be run from this environment (the registries and
registrars are not reachable here). Run them before buying a domain; a
trademark lawyer in your country does the real clearance.

## Palette

Primary hue moved away from the original's family: teal `#0f766e` (the
original's store icon reads as a green/blue gradient; teal is a different
family and the macro colours are warm). Tokens in
`replica/calories/design/tokens.json`; contrast check 14 pairs, 0 AA failures
(run 2026-12-04).

| role | value |
| --- | --- |
| accent | #0f766e |
| on-accent | #ffffff |
| protein | #1f7a4d |
| carbs | #9a5b00 |
| fat | #8a3ffc |
| danger | #c62f2f |
| bg / surface | #f6f7f9 / #ffffff |

## Logo brief

- Idea: one bite. A round plate seen from above with a single bite-shaped
  notch taken out of its rim, in accent teal on white; the notch doubles as
  the dot of the ل in the wordmark.
- Mark type: symbol plus Arabic wordmark «لقمة» (Tajawal Extra Bold), Latin
  «Luqma» secondary.
- Must work at 16 px (the notch alone) and as a 1024 px icon (plate + notch).
- Deliverables: SVG, app icon 1024×1024 opaque, favicon set, social image
  1200×630 with the hero line.
- Must not resemble the original's mark: no footprint, no step, no gradient
  pill, no green/blue blend. Put the original's icon next to the drafts and
  check.
- Current placeholder: `luqma/icons/icon.svg` (teal circle with a salad
  emoji). Replace before a store launch.

## Voice

Three words: **plain** (not dumbed down), **dialect** (not slang), **calm**
(not preachy).

| do | don't |
| --- | --- |
| «اكتب ما أكلت» | «أدخل بيانات وجبتك» |
| «تقدر تعدّل بكلمة: خلها 300 سعرة» | «استخدم نظام التصحيح الذكي» |
| «المتبقي 999» | «تحذير: تجاوزت الحد» |
| «القيم تقديرية من جداول عامة» | «دقة مضمونة» |
| «مجاني. بدون حساب. يعمل بدون إنترنت.» | «قوة الذكاء الاصطناعي» |

Ten most-seen strings, as shipped: welcome tagline «اكتب ما أكلت بكلامك،
واعرف السعرات فوراً. بدون اشتراك، بدون حساب، ويعمل بدون إنترنت.»; main
button «احسب»; confirm «سجّل N عناصر»; empty meal «لم تسجّل شيئاً هنا بعد»;
toast «تم التسجيل»; unknown item «ما عرفته. اكتب السعرات من العلبة»; budget
hint «محسوب بمعادلة Mifflin-St Jeor. عدّله كما تريد.»; weight note «خاص بك،
لا يُشارك مع أحد»; wipe «مسح كل الوجبات والأوزان والإعدادات نهائياً؟»;
about «لقمة مجاني ومفتوح المصدر. القيم الغذائية تقديرية من جداول عامة.»

## Sweep

`python3 .claude/skills/replica-brand/sweep.py luqma --config replica/calories/brand.json`
