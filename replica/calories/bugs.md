# Bugs: لقمة

### BUG-001: hidden toast blocks taps on the saved-meals sheet

- Severity: S3
- Flow / case: F05 / F05-H1
- Screen: S02
- Build: 29804e7  Browser / device: Chromium 1366px and Pixel 7

Steps
1. Log a meal, confirm (toast «تم التسجيل» shows).
2. Open «وجباتي المحفوظة» right away and tap a saved meal.

Expected: the meal is added to the pending list.
Actual: the tap lands on the faded toast, which still covers the sheet after it disappears. Playwright: "toast intercepts pointer events".
Evidence: failing test F05-H1, `luqma/e2e/f02-f06.spec.js`.
Suspected cause: `.toast` fades with `opacity:0` but keeps receiving pointer events.
Status: fixed in 0f8cbdd (`pointer-events:none` unless `.is-on`)

### BUG-002: «حبتين تمر» logs seeds instead of two dates

- Severity: S3
- Flow / case: F01 / F01-E1
- Screen: S02
- Build: 29804e7

Steps
1. Type «حبتين تمر» and submit.

Expected: تمر × 2 (16 g).
Actual: بذور 24 g plus تمر × 1. The quantity word «حبتين» was stemmed to «حب» and matched the seeds row.
Evidence: parser unit run, failing test F01-E1.
Status: fixed in 0f8cbdd (quantity words, units and sizes are never looked up as foods)

### BUG-003: pending total and today's total differ by 1 kcal

- Severity: S4
- Flow / case: F01 / F01-H1
- Screen: S02, S01
- Build: 29804e7

Steps
1. Log «بيضتين وخبز» (items shown as 155 and 248).

Expected: total 403 everywhere.
Actual: the log screen summed unrounded values (402) while items read 155 + 248.
Evidence: failing test F01-H1 on desktop.
Status: fixed in 0f8cbdd (kcal rounded per item when shown and when stored)

## To check (not reproduced)

- Voice input on iOS Safari: Web Speech API support varies by version.
- Very old backups: `load()` merges over defaults, but a backup with a future schema is written back as is.
