---
name: replica
description: >-
  Runs the whole Replica pipeline in one go: recon, architect, design, build,
  backend, test, diff, entrepreneur, brand, launch, deploy. Give it the app's
  URL or store link and what you want built; it chains every replica-* skill
  in order, reads each one's output into the next, and only stops for the
  decisions that are the user's (scope, the name, go-live). Use when the
  user says "/replica", "clone this app end to end", "do the whole replica
  pipeline", "سوي مثل هذا التطبيق", "استنسخ التطبيق كامل", "شغّل ريبليكا
  كلها", or pastes an app link and wants the full build without running the
  eleven skills by hand.
---

# replica (the whole pipeline, one command)

Input: an app URL, store link or screenshot, plus optional notes (platform,
language, the slice wanted, who it is for). Arabic input means an Arabic
product: RTL layout, Arabic copy, regional currencies and tax.

Run the eleven skills **in this order**, each one on the files the previous
one wrote into `replica/`. Load each skill's `SKILL.md` from its sibling
folder before running that stage, and follow it; this file only sequences.

| # | stage | skill | writes |
| --- | --- | --- | --- |
| 1 | recon | replica-recon | `replica/recon.md`, `replica/features.csv` |
| 2 | architect | replica-architect | `replica/architecture.md` |
| 3 | design | replica-design | `replica/design/` |
| 4 | build | replica-build | the app, `replica/build-log.md` |
| 5 | backend | replica-backend | auth, data, payments, `replica/backend.md` |
| 6 | test | replica-test | `replica/tests/`, `replica/bugs.md` |
| 7 | diff | replica-diff | `replica/parity.md` |
| 8 | entrepreneur | replica-entrepreneur | `replica/reviews.csv`, `replica/entrepreneur.md` |
| 9 | brand | replica-brand | `replica/brand.json`, a clean sweep |
| 10 | launch | replica-launch | `replica/launch/` |
| 11 | deploy | replica-deploy | live on the user's domain |

## Rules for running unattended

- **Decide the routine things yourself** and write the decision down in the
  stage's output file: stack, schema, palette, test priorities, pricing
  draft. Pick the boring, managed option when two are close.
- **Stop and ask only at three points**, with a short list to choose from:
  1. after recon, to confirm the slice and size before building;
  2. in brand, for the final name (give three, with the checks to run);
  3. in deploy, for the go-live, which the user says explicitly.
  If the user said "do everything without asking", skip 1 and 2 with the
  recommended option and still stop at 3.
- **Hosting without a server** (a GitHub Pages or static site): backend
  becomes a local data layer plus backup/restore, and deploy becomes a
  push to the hosting branch. Say so in `replica/architecture.md` and mark
  the skipped backend rows `skip` in `features.csv` with the reason.
- **Clean room, always.** Every stage keeps the pack's rules: no code,
  assets, copy or private APIs from the original; public sources and the
  user's own account only; rebrand before launch.
- **Commit after every stage**, one commit per stage named after it
  (`recon: ...`, `build: S03 ...`). Push when the user's branch rules allow.
- **Never silently shrink the scope.** If a stage cannot be finished, write
  what is missing in that stage's file and in `replica/build-log.md`, then
  continue with the next stage.
- **Gate before deploy**: tests green, no S1/S2 bugs, parity must-haves
  done, sweep clean, listing linted. If the gate fails, fix and rerun the
  failing stage rather than shipping around it.

## Several apps in one repo

When the repo already hosts other apps (a GitHub Pages site with one folder
per app), keep each clone's planning files in `replica/<app>/` instead of
`replica/`, and build the app in its own folder (`<app>/`). Every stage then
reads and writes under `replica/<app>/`. Example: `replica/calories/` and
`luqma/`.

## Resuming

If `replica/` already has files, do not start over: find the last stage
with output, say which stage you are resuming from, and continue. The user
can also name a stage: `/replica from test` reruns from test onward.

## Output

At the end, a short report: what was built, the parity score, the three
biggest user complaints you fixed, the name and the live URL (or the exact
step the user must take to go live), and anything left undone with why.
