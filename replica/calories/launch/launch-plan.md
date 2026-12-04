# Launch plan: لقمة

## Before launch

- [ ] Run the name checks in `brand.md`; buy the domain only after them.
- [ ] Replace the placeholder icon with a mark from the logo brief.
- [ ] Do the three manual cases in `test-plan.md` on a real phone over https
      (voice, offline reload, add to home screen).
- [ ] Privacy-friendly analytics, if any: a pageview counter that sets no
      cookie (so no banner). Error tracking: a `window.onerror` hook that
      shows the user a copyable message is enough for a client-only app.
- [ ] A small beta list: 10 people who log food in Arabic daily. Ask them to
      log one real day and send the sentence the parser got wrong. Every miss
      becomes a food row or an alias.

## Where the original's users talk

The research reached only App Store reviews. The communities to read by hand
(not reachable from this environment): r/loseit and r/Saudi, r/Egypt threads on
calorie apps; Arabic X/Twitter searches for «تطبيق سعرات» and «حساب السعرات
بالعربي»; Telegram and WhatsApp diet groups; TikTok comments under Arabic
calorie-counting videos. Do not post the original's name; post the problem
(«تطبيق يفهم نص صحن كبسة») and the link.

## Launch day

- Product Hunt or Hacker News are English-first; the audience is Arabic. Lead
  on X and TikTok in Arabic with a 15-second clip: type «نص صحن كبسة وكوب
  لبن», watch it parse, correct one number by words.
- One post per community above, in the community's dialect, leading with the
  fix: it knows our food, it is free, it works offline.
- Store listing (`listing.json`) is ready for the day a native wrapper
  (Capacitor) is built; the PWA needs no store.

## The first 10 users

Talk to each one. Ask for: the three sentences they typed most, anything the
parser missed, and whether the daily number felt believable. Fix within the
week; add their foods by name.

## First week to watch

- Parser misses (the sentences users correct). Add foods and aliases.
- The ratio of corrections by words vs. by sheet.
- Backup downloads (a sign people worry about losing data; cloud sync would
  be the first paid feature).
