# Recon map: خطوة - حساب السعرات الحرارية (iOS) → clone as a web/PWA app

Scope: the core loop (log a meal in your own Arabic words → calories and
macros → daily budget), plus water, workouts, weight, saved meals, history.
For: Arabic speakers who want to track food without subscriptions or AI
credits, on any phone (Android included), offline.
Date: 2026-12-04

## Sources

| # | source | URL | notes |
| --- | --- | --- | --- |
| 1 | App Store listing (SA, Arabic) | https://apps.apple.com/sa/app/id6781622650?l=ar | via the iTunes lookup API: description, notes, 4.5★ from 64 ratings, v1.3.4, 66 MB, iOS 17.6+, AR+EN, free with subscription |
| 2 | App Store listing (US, English) | https://apps.apple.com/us/app/id6781622650 | 4.6★ from 244 ratings; English description names the same features |
| 3 | Apple customer reviews RSS (SA, AE, EG) | https://itunes.apple.com/sa/rss/customerreviews/id=6781622650/sortBy=mostRecent/json | 10 reviews total across SA (4), AE (4), EG (2); US and KW feeds empty |
| 4 | Release notes v1.3.4 | same as 1 | offline mode, steps widget, manual workouts, faster voice notes |
| 5 | Screenshots | blocked in this session (image CDN not reachable) | layout inferred from description; no pixels copied |

No source code, private API or logged-in data was read.

## Core loop

Type what you ate the way you say it ("صحن كبسة وشاي") and get calories,
protein, carbs and fat in seconds, deducted from today's budget.

## Screens

| ID | screen | route / how to reach | purpose | key components | states seen |
| --- | --- | --- | --- | --- | --- |
| S00 | onboarding | first launch | goal (lose / maintain / learn), body data, daily budget | stepper, number inputs, goal cards | new |
| S01 | today | home tab | budget ring, meals of the day grouped (فطور/غداء/عشاء/سناك), water, quick add | progress ring, meal list, macro bars, water counter | empty day, filled, over budget |
| S02 | log a meal (chat-style) | "+" or text box on S01 | free-text Arabic input → parsed items with kcal/macros; correct with words | text input, parsed item cards, quantity chips, confirm | parsing, unknown food, corrected, saved |
| S03 | meal detail / edit | tap a meal on S01 | change portion, grams, calories, delete, move to another meal | sliders/inputs, delete | editing, deleted |
| S04 | saved meals | from S02 | log a frequent meal in one tap | list, search, one-tap add | empty, filled |
| S05 | move (نشاطي) | tab | workouts logged by hand, burned calories added back (optional) | workout list, add form | empty, filled |
| S06 | weight | tab or card | private weight check-ins and trend | number input, chart/list | empty, filled |
| S07 | history | tab | past days with totals, streak | calendar list, day totals | empty, filled |
| S08 | settings | tab | goal and budget, language, units, account, delete data, Plus | forms, toggles | - |
| S09 | plus / paywall | from S02 when credits run out | unlimited chat + photo logging, 7-day trial | plan cards | - |

## Flows

```
F01 Log a meal in words
    S01 -> S02 (type "بيضتين وخبز") -> parsed items shown -> confirm -> S01 updated
    happy path clicks: 3
    edge: unknown food, dialect spelling (كبسه/كبسة), quantity words (نص صحن، حبتين),
          mixed Arabic/English, a whole day in one message, correction by words

F02 Correct a logged item
    S01 -> S03 -> change grams or kcal or delete -> S01
    edge: label says 83 kcal but estimate says 93 (reviewer complaint) → exact entry

F03 Water and workouts
    S01 water +1 cup ; S05 add workout (type, minutes, kcal) -> budget adjusts if enabled

F04 Weight check-in
    S06 -> enter weight -> trend updates ; private, never shared

F05 Saved meal in one tap
    S02 -> saved -> pick -> logged

F06 Review history
    S07 -> pick a day -> S01 for that day (read-only or editable)
```

## Components

| component | variants | states | used on |
| --- | --- | --- | --- |
| Progress ring | budget, macro | under, near, over | S01 |
| Meal card | breakfast/lunch/dinner/snack | empty, filled | S01, S07 |
| Item row | parsed, logged | editable, deleted | S02, S03 |
| Chat input | text | idle, parsing, error | S02 |
| Quantity chips | ½, 1, 2, grams | selected | S02, S03 |
| Water counter | cups | 0..n | S01 |
| Tab bar | 5 tabs | active | all |
| Sheet / modal | form | open, closed | S03, S05, S06 |
| Toast | info | shown | all |

## Inferred data model

```
Profile   goal (lose|maintain|learn), sex, age, height_cm, weight_kg, activity,
          daily_kcal, macro targets, water_goal_cups, lang
          evidence: description "ما فيه نظام غذائي مفروض عليك، سواء هدفك تنزل وزن أو تثبّته أو بس تعرف أكلك"
          confidence: high
Food      id, name_ar, aliases (dialect spellings), name_en, unit (صحن|حبة|كوب|...),
          grams_per_unit, kcal/protein/carbs/fat per 100 g
          evidence: "يعرف الأكلات الشعبية من كل الدول العربية", "كانت 125 غرام"
          confidence: high (fields), medium (structure)
Entry     id, date, meal (breakfast|lunch|dinner|snack), food_id or free name,
          qty, unit, grams, kcal, protein, carbs, fat, source (text|saved|manual|photo)
          evidence: "عدّل أي شي بكلمة", "خلها 300 سعرة"
          confidence: high
SavedMeal id, name, items[]           evidence: "احفظ وجباتك المتكررة"   confidence: high
Water     date, cups                   evidence: "تتبع شرب الماء"          confidence: high
Workout   id, date, type, minutes, kcal, source (manual|health)
          evidence: "سجّل تمارينك", v1.3.4 notes                      confidence: high
Weight    date, kg                     evidence: "تسجيل وزن خاص فيك"     confidence: high
Credits   daily free AI messages, plus flag   evidence: "رصيد مجاني من رسائل الذكاء الاصطناعي"  confidence: high
```

Relationships: Profile 1-n Entry, Entry n-1 Food, SavedMeal 1-n items, one Water
and many Workout/Weight rows per date.

## Feature matrix

See `features.csv`. Must: 11, should: 9, could: 3, skip: 5.

## Out of scope (cannot or should not be cloned)

- The LLM chat and photo recognition themselves (a server-side AI service with
  the developer's keys). A static site cannot hold an API key, so the clone
  parses meals with an on-device Arabic food dictionary and dialect rules
  instead. Honest trade: fewer foods understood, zero credits, zero cost, offline.
- Apple Health, the steps widget and Sign in with Apple: iOS platform features.
- The paid Plus subscription and its 7-day trial: the clone is free.
- The original's name, icon, copy and food data.

## Size

Screens 10, flows 6, entities 8. Hard parts: the Arabic meal parser (dialect
spellings, quantity words, mixed scripts), a food database with believable
numbers, budget maths (BMR/TDEE), offline PWA. Size: M.
