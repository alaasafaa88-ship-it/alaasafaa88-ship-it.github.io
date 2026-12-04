# Components

Ring (budget)
  variants  kcal budget; small macro bars (protein, carbs, fat)
  states    under (accent), near 90%+ (warning), over (danger)
  tokens    stroke accent/warning/danger on surface, number type xl
  a11y      role=img with aria-label "تبقى 850 من 1800 سعرة"
  used on   S01

Meal card
  variants  فطور, غداء, عشاء, سناك
  states    empty ("لم تسجّل شيئاً بعد" + add button), filled (rows + total)
  tokens    surface, radius lg, shadow card, title type lg
  used on   S01, S07

Item row
  variants  logged, parsed (pending confirm), unknown (manual kcal field)
  states    default, editing, deleted (toast with undo)
  tokens    text base, muted sm, kcal bold tabular
  a11y      real <button> per action, labels on inputs
  used on   S02, S03

Chat input
  states    idle, parsing (button disabled), error (unknown words listed)
  tokens    input 48px, radius pill, accent send button
  a11y      label "اكتب ما أكلت", Enter submits, Shift+Enter newline
  used on   S02

Quantity chips
  variants  ¼ ½ 1 2 3, "غرام" (opens number input)
  states    selected (accent bg), default
  used on   S02, S03

Water counter
  states    0..goal, over goal (success)
  a11y      +/- buttons with labels "كوب ماء"
  used on   S01

Tab bar
  tabs      اليوم, السجل, نشاطي, الوزن, الإعدادات
  states    active (accent), default (muted)
  a11y      <nav aria-label>, aria-current=page
  used on   all

Sheet
  variants  bottom sheet on phone, centred on desktop
  a11y      role=dialog, aria-modal, Escape closes, focus moves in and back
  used on   S03, S05, S06, saved meals

Toast
  variants  info, undo
  a11y      role=status aria-live=polite
  used on   all
