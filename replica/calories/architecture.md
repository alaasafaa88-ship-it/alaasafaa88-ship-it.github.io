# Architecture: Arabic calorie counter (a rebuild of خطوة's core features)

Hosting is GitHub Pages (static files, no server). So the "backend" is an
on-device data layer with backup/restore, and deploy is a push to the
Pages branch. The app lives in its own folder of the site (`/<slug>/`)
beside the other apps in this repository.

## Stack

| layer | choice | why |
| --- | --- | --- |
| web | vanilla HTML/CSS/JS, one page, hash routing | no build step on GitHub Pages; same pattern as the other apps here |
| styling | CSS custom properties from `replica/calories/design/tokens.json` | tokens only, replica-brand swaps values |
| database | localStorage (JSON document, versioned key) | zero users, zero cost, offline by default; export/import JSON |
| food data | a static JSON dictionary shipped with the app (`data/foods.json`) | ~200 Arab and common foods with per-100 g macros and unit weights |
| parser | on-device rules: normalise Arabic, split on و/،, quantity words, unit words, alias lookup | replaces the LLM; deterministic, offline, no credits |
| auth | none | data never leaves the phone; "delete everything" wipes it |
| payments | none | the fixes list says free is the angle |
| email | none | - |
| jobs | none | - |
| hosting | GitHub Pages | already live for this site |

## Schema

Tables: 7, as keys of one JSON document `calories.v1` in localStorage.
Access rules: single user, single device; no sharing.

```sql
-- documented as SQL for clarity; stored as JSON on device
create table profile (
  id text primary key default 'me',
  goal text not null check (goal in ('lose','maintain','learn')),
  sex text check (sex in ('m','f')),
  age int, height_cm int, weight_kg real,
  activity text check (activity in ('low','mid','high')),
  daily_kcal int not null,              -- computed (Mifflin-St Jeor) or typed
  protein_g int, carbs_g int, fat_g int, -- targets
  water_goal_cups int not null default 8,
  add_burned boolean not null default false,
  lang text not null default 'ar',
  created_at timestamptz not null, updated_at timestamptz not null
);
create table foods (                     -- read-only, shipped with the app
  id text primary key, name_ar text not null, name_en text, aliases text[] not null,
  unit text not null, grams_per_unit real not null,
  kcal real not null, protein real not null, carbs real not null, fat real not null, -- per 100 g
  tags text[]
);
create table entries (
  id text primary key, date date not null, meal text not null
    check (meal in ('breakfast','lunch','dinner','snack')),
  food_id text references foods(id) on delete set null,
  name text not null, qty real not null, unit text not null, grams real not null,
  kcal real not null, protein real not null, carbs real not null, fat real not null,
  source text not null check (source in ('text','saved','manual','voice')),
  created_at timestamptz not null
);
create index on entries (date, meal);
create table saved_meals (id text primary key, name text not null, items jsonb not null, created_at timestamptz not null);
create table water (date date primary key, cups int not null default 0);
create table workouts (id text primary key, date date not null, type text not null, minutes int, kcal int not null, created_at timestamptz not null);
create index on workouts (date);
create table weights (date date primary key, kg real not null);
```

Hard constraints: one water row per date (keyed by date); entries always
carry a snapshot of the macros so editing the food table never rewrites
history; grams is the source of truth, kcal is derived unless the user typed
an exact calorie figure (`source='manual'`, then kcal wins).

## API (in-page functions, same signatures a server would have)

| function | does | input | output | flow |
| --- | --- | --- | --- | --- |
| parseMeal(text) | Arabic text → candidate items | string | [{food, qty, unit, grams, macros, confidence}] | F01 |
| logEntries(date, meal, items) | append entries | date, meal, items | entries | F01, F05 |
| updateEntry(id, patch) | change grams/kcal/meal/delete | patch | entry | F02 |
| dayTotals(date) | sums + remaining | date | {kcal, p, c, f, burned, remaining} | F01, F06 |
| addWater(date, delta) | cups ±1 | | cups | F03 |
| addWorkout(date, w) | | | workout | F03 |
| addWeight(date, kg) | | | weights | F04 |
| exportJSON() / importJSON(file) | backup | | | settings |

Webhooks: none. Jobs: none (the service worker caches assets only).

## The parts that bite

- Arabic normalisation: أ/إ/آ → ا, ة ↔ ه, ى ↔ ي, strip tashkeel and tatweel;
  "كبسه" must match "كبسة". Dialect: "نص" = ½, "ربع" = ¼, "حبتين" = 2 of unit
  "حبة", "صحنين" = 2 plates, "بيضتين" = 2 eggs, "كوبين".
- Eastern Arabic digits (٢) and Latin digits both accepted; fractions "1.5" and "١,٥".
- Unknown foods: never silently drop. Show "لم أتعرف على: X" with a manual
  entry row (name + kcal) so the day stays complete.
- Dates: local calendar day, not UTC, so a meal at 23:30 belongs to today.
- Budget maths: Mifflin-St Jeor × activity factor, then −500 for "lose",
  floor at 1200; the user can override the number.
- Offline: service worker caches the app and the food dictionary; all writes
  are local so nothing queues.
- Storage limits: localStorage ~5 MB; a year of entries is well under 1 MB.

## Build order

1. Vertical slice: S00 onboarding → S01 today → S02 log "بيضتين وخبز" →
   totals update. Tables: profile, foods, entries.
2. Must-haves: S03 edit/exact kcal, meals grouping, water, S07 history,
   RTL + language switch.
3. Should-haves: S04 saved meals, whole-day messages, S05 workouts and
   add-back, S06 weight trend, offline, delete all, regional foods.
4. Could: voice input (Web Speech API), mixed-script input.
5. Fixes from replica-entrepreneur: exact label entry (done in 2), free
   forever with no credits, Android/web availability.
