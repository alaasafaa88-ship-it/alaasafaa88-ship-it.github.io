# Pricing: لقمة

## What the market charges (read 2026-12-04)

| app | public pricing | source |
| --- | --- | --- |
| the original | free with in-app purchases; a "Plus" tier (photo logging, more AI credits) with a 7-day trial. The exact price is shown only inside the store app, not in the public lookup data read here | https://apps.apple.com/us/app/id6781622650 |
| MyFitnessPal | free with ads and a Premium subscription | public pricing page, not reachable from this environment; verify before quoting a number |
| Cal AI | subscription after a trial | same |
| Yazio | free with a Pro subscription | same |

Numbers were deliberately left out where they could not be read today. Fill
them in from the store pages before publishing any comparison.

## What reviewers said about price

From `feedback.md`: 0 complaints about the original's price. 6 of 29 reviews
praise that it is free («مجاني بشكل تام», «بيكفي انو مجاني», «free and
realistic»), and one says every other app has «اشتراكات فلكية». Free is the
category's expectation for Arabic users, and the original's own moat.

## The model

**One tier, free, forever.** No ads, no credits, no trial. Reasons:

- The clone has no server cost: no model API, no database, no auth. There is
  nothing to recoup.
- Free is the top praise in the research. Charging anything hands the
  advantage back.
- A paid tier would need a backend (accounts, payments, sync), which the
  static hosting rules out for now.

If a paid tier is ever added, it should be for things that cost money to run
(cloud sync across devices, photo logging), priced annually with two months
free, cancellable in one tap through the store, never for the parser or the
food database. No Stripe products to create today.
