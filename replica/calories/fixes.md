# Fixes and angle: لقمة

Sample: 29 App Store reviews across 12 storefronts (ae, bh, de, dz, eg, jo, om,
qa, sa, us; kw and the rest returned none), fetched from Apple's public
customer-reviews RSS feed on 2026-12-04. Google Play (the app is iOS only),
Reddit and Hacker News could not be reached from this environment. 28 of 29
are five stars; 1 is one star. This is a direction, not a ranking: the
keyword ranker in `feedback.md` mis-files praise such as «بدون إعلانات» as a
complaint, so the lists below were read by hand from `reviews.csv`.

## 1. What they hate

1. **The estimate disagrees with the label.** 1 review, 1 source, 1★, the
   only negative review in the sample.
   «برنامج جدا سيئ و غير دقيق حتى لو تصور العلبة و مكتوبة عليها 83 سعرة يتوقع
   من كيفه انها 93 لو تحسب لنفسك وايد افضل»
   https://itunes.apple.com/ae/review?id=6781622650&type=Purple%20Software

That is the whole complaint list. Thin by definition.

## 2. What is missing

Nothing is asked for by name in 29 reviews. What people praise tells you what
must not be missing in a clone: free («مجاني بشكل تام», «بيكفي انو مجاني»),
Arabic typing («الكتابة بالعربية»), workouts and water tracking, no ads
(«بدون إعلانات»), steps («أكله و خطواته»).

## 3. What is unsolved

1. **Arab food in every other app.** «كل التطبيقات باشتراكات فلكيه ومع ذلك
   ماتعرف اكلاتنا العربيه وتطبيقات الذكاء الاصطناعي ماتخسب كويس» (sa, 5★)
   https://itunes.apple.com/sa/review?id=6781622650&type=Purple%20Software
   The original solves it with an AI model; the sector is still unsolved for
   people on Android, on the web, or without a daily AI credit.
2. **Android and web users.** The original is iOS only (store listing). No
   review asks for Android because Android users never saw it.

## Fix plan

| # | fix | size | evidence | skill | status |
| --- | --- | --- | --- | --- | --- |
| 1 | Exact calories from the label: an item's kcal and grams can be typed over the estimate, in the edit sheet and by words («خلها 83 سعرة») | S | the 1★ review | build | done (F02-H1) |
| 2 | Show the estimate as an estimate: per-100 g values and the unit grams next to every item, so a user sees where a number came from | S | same | build | done (pend__sub line) |
| 3 | Never a daily limit: the parser runs on the device, so logging is unlimited and offline | M | 5★ praise for free + the AI-credit model of the original | build | done |
| 4 | Android and web: PWA installable from Chrome on Android, works in Safari | S | iOS-only listing | build/deploy | done |
| 5 | No ads, no account, no subscription, ever: say it on the welcome screen | S | «بدون إعلانات», «مجاني بشكل تام» | launch | done (S00 copy) |
| 6 | Arab dish coverage: 203 foods incl. كبسة مندي منسف كشري مجبوس فول فلافل شاورما | M | «ماتعرف اكلاتنا العربيه» | build | done; grow with user requests |
| 7 | Steps as a workout type with a kcal estimate, since the web has no pedometer | S | «أكله و خطواته» | build | done (walking in S05) |

## The angle

Three options:

1. For Arabic speakers who are tired of calorie apps that do not know their
   food, لقمة understands «نص صحن كبسة» on the device, with no AI credit and
   no internet. Evidence: Arab food knowledge, 1 explicit review plus the
   original's own positioning.
2. For Android and web users locked out of the iOS-only original, لقمة is the
   same job in the browser, installable, free. Evidence: platform gap from
   the store listing.
3. For people who read labels, لقمة takes the number on the package as the
   truth, not the model's guess. Evidence: the one 1★ review.

**Recommended: 1**, with 2 as the second line of the hero. It drives the name
(a bite of food, short, Arabic) and the voice (plain dialect, no AI hype).
