# Build log: لقمة (calorie counter clone)

App lives in `luqma/` of the GitHub Pages repo. Vanilla HTML/CSS/JS, no build
step, hash routing, one JSON document in `localStorage` (`luqma.v1`).

## Order built

1. App shell: `luqma/index.html`, `luqma/css/app.css` (tokens from
   `replica/calories/design/tokens.json` as CSS variables), tab bar, topbar,
   toast, modal, FAB.
2. Vertical slice: S00 welcome (Mifflin-St Jeor budget) → S01 today (ring,
   macros, water, four meals) → S02 log (text → parser → pending list → confirm).
3. Food database `luqma/js/foods.js`: 203 rows with Arabic names, dialect
   aliases, English names, household unit and grams per unit, macros per 100 g.
4. Parser `luqma/js/parser.js`: normalisation (eastern digits, tashkeel,
   hamza/ta-marbuta/alif-maqsura folding), dialect numerals (نص, ربع, حبتين,
   كوبين…), dual/plural stems, unit words → grams, meal keywords that split one
   message into breakfast/lunch/dinner/snack, correction commands (خلها 300
   سعرة, كانت 125 غرام, احذفها), suggestions while typing.
5. Remaining screens: entry editor (quantity, unit, grams, exact calories, move,
   delete with undo), saved meals, S05 move (MET estimate, add-back toggle),
   S06 weight (chart + list), S07 history (streak, weekly average), S08 settings
   (profile, budget, water goal, language, backup/restore/wipe).
6. PWA: `manifest.webmanifest`, `sw.js` (cache-first, `luqma-v1`), SVG/PNG icons.

## Walkthrough (Playwright, 390×844 and 1366×900)

Welcome → budget 2110 for a 30-year-old 175 cm 85 kg man losing weight →
today → log «بيضتين وخبز ونص صحن كبسة وشاي بسكر» → 4 items 781 kcal →
«خلها 300 سعرة» corrected the last item → unknown item with manual 120 kcal →
saved as a meal → confirmed → ring 999 remaining → 3 cups of water → exact-kcal
edit of an entry → saved meal re-logged in one tap → 45-minute workout estimated
at 223 kcal and added back → weight entries drawn on the chart → history row →
English switch flips `dir` to ltr → back to Arabic. Zero console errors.

## Not built, and why

- AI chat, photo estimation, Apple Health, accounts, subscription: need a
  server or a native app; marked `skip` in `features.csv`.
- Steps widget: no pedometer API on the web. Steps can be logged as a workout.
- Mixed-language messages: English food names resolve, English quantity words
  do not (partial).
- Screenshot layout diff against the original: the store's image CDN is blocked
  from this environment, so no original screenshots were captured.
