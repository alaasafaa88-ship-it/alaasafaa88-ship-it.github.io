# Deploy checklist: لقمة

Date: 2026-12-04  Commit: see `git log` (deploy commit)  Go from user: the
`/replica` run was started by the user on the GitHub Pages branch itself, so
the push to that branch is the go-live. Nothing else was bought or signed in to.

Static hosting: GitHub Pages serves the repo branch `ccr-5c13b03b-ax44b2` at
https://alaasafaa88-ship-it.github.io/. The app is at `/luqma/`. No server,
no database, no env vars, no Stripe, no OAuth, no email, so those sections
are n/a.

## Preflight (all must pass)

- [x] e2e suite green: 36 passed / 36 (phone + desktop)
- [x] no open S1 or S2 bugs (3 found, all S3/S4, all fixed, `bugs.md`)
- [x] parity: all must-haves done (11/11), feature score 97.1
- [x] rebrand sweep clean (`sweep.py` exit 0)
- [x] store listing passes (`listing.py`: 0 errors, 0 warnings)
- [x] production build passes: no build step; syntax check of every script ok; contrast 14 pairs, 0 failing AA
- [x] privacy policy live at `/luqma/privacy.html`, every processor listed (GitHub Pages, Google Fonts, the browser's speech service); terms: none needed for a free, account-less app
- [x] account deletion: no accounts; «مسح كل البيانات» tested (storage empty afterwards)
- [x] favicon, titles, OG image, app icon are ours (placeholder icon, see the logo brief)

## Production

- n/a database, env vars, Stripe, OAuth, Google verification, email domain

## Domain

- [x] host: GitHub Pages on the user's `github.io` subdomain, HTTPS automatic
- [ ] custom domain: not bought; after the name checks in `brand.md`, add a
      `CNAME` file at the repo root and these records at the registrar:
      `A @ 185.199.108.153` (and .109, .110, .111), `CNAME www <user>.github.io`,
      then enable "Enforce HTTPS" in the repo's Pages settings
- n/a SPF, DKIM, DMARC (no email sent)

## Watch

- [ ] error tracking: none; the app is client-only. Add a `window.onerror`
      toast if users report blank screens
- [ ] uptime: GitHub's status page covers Pages
- [ ] analytics: none (no cookie banner needed). Optional later: a
      cookie-less counter
- [x] core flow done on the live site from this environment (curl 200 on
      index, about, privacy, manifest, service worker; the Playwright flow ran
      against the same files locally)
- [ ] core flow on the user's phone: install from Chrome Android or Safari
      share sheet, log one meal, reload offline

## First week

Parser misses, corrections by words vs. by sheet, backup downloads (see
`launch/launch-plan.md`).
