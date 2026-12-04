# Parity: لقمة vs. the original

Feature parity is the score that matters (does the same job). Layout diff was
not run: the original's screenshots live on a store image CDN that this
environment cannot reach, and no account-level screens are public. Colour would
be ignored anyway, since the brand changes on purpose.

## Parity: 97.1 / 100

features 97.1  (22 counted, must-haves 11 of 11 done)

## By area, weakest first
- platform                      83.3  (3 features)
- logging                       97.8  (10 features)
- onboarding                   100.0  (1 features)
- today                        100.0  (2 features)
- tracking                     100.0  (4 features)
- history                      100.0  (1 features)
- settings                     100.0  (1 features)

## Missing, in build order
- [could] platform: Steps widget, no  (no pedometer API on the web; count steps as a workout instead)
- [could] logging: Mixed Arabic and English in one message, partial  (English food names in the database resolve; English quantity words do not)

## Left out on purpose (not scored)
- AI chat with daily credits: needs a server-side key; replaced by the on-device parser
- Photo calorie estimation (Plus): needs an AI service
- Apple Health import of active calories: iOS only
- Sign in with Apple and account deletion: no accounts; data stays on device
- Plus subscription and 7-day trial: the clone is free

## Layout diff

Not run (no original screenshots available offline). To run later: save the
store screenshots at 390×844 into `replica/calories/screens/`, take the clone's
with `luqma/e2e` at the same size, then
`python3 .claude/skills/replica-diff/imgdiff.py screens/S01.png clone-screens/S01.png`.

## Behaviour differences

| flow | original does | clone does | fix or keep |
| --- | --- | --- | --- |
| F01 log | sends the sentence to an AI model, spends a daily credit, needs internet | parses on the device, instantly, offline, unlimited | keep (the angle) |
| F01 unknown food | the model guesses a number | asks for the calories from the label | keep; add more foods over time |
| F01 photo | Plus users photograph the plate | not available | keep out (needs a model service) |
| F02 correct | edit or chat | edit sheet with exact grams/kcal, or chat commands («خلها 300 سعرة») | keep |
| F03 workouts | manual entry, Apple Health import | manual entry with a MET estimate | keep |
| onboarding | account (Sign in with Apple), paywall after trial | no account, no paywall, data on device | keep |
| data | synced to their servers | local only; backup/restore JSON | keep; note the risk of clearing browser data in the listing |
| platform | iOS only | web PWA: Android, iOS Safari, desktop | keep |
| clicks to log a meal | 3 | 3 (FAB, type, confirm) | same |

## Verdict

Shippable: all 11 must-haves done, 97.1 overall, no S1/S2 bugs open, 36/36 e2e
passing. The two gaps are could-haves (steps widget, English quantity words).
