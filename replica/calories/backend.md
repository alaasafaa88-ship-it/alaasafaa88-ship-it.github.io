# Backend: لقمة

Static hosting (GitHub Pages) has no server, so the backend stage becomes a
local data layer plus backup and restore, as `architecture.md` says.

## Data layer

- One JSON document in `localStorage` under `luqma.v1`:
  `{ profile, entries[], saved[], water{date:cups}, workouts[], weights{date:kg}, settings }`.
- `load()` merges whatever is stored over `defaults()`, so a document written
  by an older version, or a hand-edited one, still opens (tested with a partial
  document holding only `profile` and `entries`).
- Every write goes through `save()`; a full `localStorage` quota throws and is
  caught, the in-memory document stays usable.
- IDs are `Date.now().toString(36)` plus a random suffix; dates are local
  `YYYY-MM-DD`, never UTC, so a meal logged at 23:30 lands on the right day.

## Backup and restore

- Backup: downloads `luqma-backup-<date>.json` (the whole document, pretty
  printed). Tested: the file holds every entry.
- Restore: reads a JSON file, rejects anything without an `entries` array
  («الملف غير صالح»), asks for confirmation, then replaces the document and
  re-renders in the file's language.
- Delete all data: confirmation, then the key is removed and the app returns
  to onboarding. Tested: storage is `null` afterwards.

## Skipped rows and why

| row | reason |
| --- | --- |
| Sign in with Apple, account deletion | no accounts; the data never leaves the device, "delete all data" is the deletion |
| Plus subscription, 7-day trial | the clone is free; no Stripe, no webhooks |
| AI chat credits, photo estimation | need a server-side model key; replaced by the on-device parser |
| Apple Health import | iOS only; burned calories are entered as workouts |

## Security checklist (static app)

- [x] no secrets anywhere: no keys, no `.env`, nothing to leak
- [x] no network calls except the Google Fonts stylesheet and the service worker cache
- [x] input validated client-side: numbers clamped, unknown foods need a manual calorie value
- [x] no user data in URLs (routes carry only the date and the meal name)
- [x] restore validates the file shape before writing
- [x] no third-party scripts, no analytics
- [ ] privacy page: written in the launch stage (`replica/calories/launch/`)
- n/a auth, rate limits, webhooks, uploads, `npm audit` (no dependencies)
