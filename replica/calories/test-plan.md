# Test plan: لقمة

Build: 0f8cbdd  Date: 2026-12-04  Env: local static server (`python3 -m http.server 8766`), fresh localStorage per test

Run: `npx playwright test -c luqma/e2e/playwright.config.js` (needs `@playwright/test` and `@axe-core/playwright`).
Two projects: phone (Pixel 7, Chromium) and desktop (1366×900). Every spec fails on a
console error, a page error or a 5xx, and most screens get an axe WCAG 2.1 A/AA scan.

| case | flow | type | steps | expected | auto | result |
| --- | --- | --- | --- | --- | --- | --- |
| F01-H1 | log a meal in words | happy | onboard, type «بيضتين وخبز», confirm | 2 items, 403 kcal, ring shows remaining, 2 entries under lunch | e2e | pass |
| F01-E1 | | edge: dialect and quantity words | «نص صحن كبسه وحبتين تمر وكوبين لبن» | كبسة 175 g, تمر 16 g, لبن 480 g | e2e | pass (after BUG-002) |
| F01-E2 | | edge: unknown food | «طبق غريب جداً», enter 250 kcal | logged with 250 kcal | e2e | pass |
| F01-E3 | | edge: whole day in one message | «الفطور … الغداء … العشاء …» | 5 items split 2/1/2 across meals | e2e | pass |
| F01-E4 | | edge: correction by words | «كانت 125 غرام», «خلها 300 سعرة», «احذفها» | grams 125, kcal 300, item removed | e2e | pass |
| F01-E5 | | edge: empty, 200-word, emoji input | | no crash, items parsed, pizza found | e2e | pass |
| F01-E6 | | edge: mixed Arabic/English | «banana و كوب حليب» | موز + حليب | e2e | pass |
| F01-E7 | | edge: double submit | click confirm twice | one set of entries | e2e | pass |
| F01-E8 | | edge: keyboard only | type, press Enter | parsed | e2e | pass |
| F02-H1 | correct a logged item | happy | open entry, exact kcal 83 | entry shows 83, ring updates | e2e | pass |
| F02-H2 | | happy: move and delete with undo | move to dinner, delete, undo | item under dinner, back after undo | e2e | pass |
| F03-H1 | water and workouts | happy | +2 −1 cups, 30-min workout, add-back on | 1/8 cups, budget raised by the estimate | e2e | pass |
| F04-H1 | weight check-in | happy | save 84.5, add a past weight | 2 rows, chart drawn | e2e | pass |
| F05-H1 | saved meal | happy | save «بيضتين وخبز», reuse from the sheet | 2 pending items in one tap | e2e | pass (after BUG-001) |
| F06-H1 | history | happy | log, open history, open the day | row with badge, day view with the entry | e2e | pass |
| F06-E1 | | edge: time zone / midnight | clock fixed at 23:30 local, log | entry dated the local day | e2e | pass |
| S08-H1 | settings | happy | switch to English, refresh | ltr, English title, data kept | e2e | pass |
| A11Y | all screens | axe scan | welcome, today, log, move, weight, history, settings | no WCAG A/AA violations | e2e | pass |
| F01-M1 | voice input | manual | tap 🎤 on Chrome Android, say a meal | text appears in the box | manual | not run (no microphone here) |
| PWA-M1 | offline | manual | open once on https, go offline, reopen | app loads from cache | manual | not run (service worker needs https; verify after deploy) |
| PWA-M2 | install | manual | Chrome Android "Add to home screen" | icon and standalone window | manual | not run |

Summary: 36 automated runs (18 cases × 2 projects), 36 passed, 0 failed. Bugs found 3 (S3 ×2, S4 ×1), all fixed. 3 manual cases wait for a phone and the live https URL.
