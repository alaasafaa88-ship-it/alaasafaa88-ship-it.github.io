/* On-device Arabic meal parser. Turns "بيضتين وخبز ونص صحن كبسة" into items with grams and macros.
   No network, no AI. Deterministic rules + the food dictionary in foods.js. */
window.Parser = (function () {
  'use strict';
  const EASTERN = '٠١٢٣٤٥٦٧٨٩', PERSIAN = '۰۱۲۳۴۵۶۷۸۹';
  function normalize(s) {
    s = String(s || '');
    s = s.replace(/[٠-٩]/g, d => EASTERN.indexOf(d)).replace(/[۰-۹]/g, d => PERSIAN.indexOf(d));
    s = s.replace(/[ً-ْٰـ]/g, '');          // tashkeel, tatweel
    s = s.replace(/[أإآٱ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي');
    s = s.replace(/[،,؛;+\n\r]/g, ' , ').replace(/[()\[\]{}!؟?.:"'«»]/g, m => m === ':' ? ' : ' : ' ');
    s = s.replace(/(\d)([^\d\s.,])/g, '$1 $2').replace(/([^\d\s.,])(\d)/g, '$1 $2'); // "2بيض" → "2 بيض"
    return s.toLowerCase().replace(/\s+/g, ' ').trim();
  }
  const NUM = { 'نص': .5, 'نصف': .5, 'نصه': .5, 'ربع': .25, 'ثلث': 1/3, 'تلت': 1/3, 'ثلاثه ارباع': .75, 'واحد': 1, 'واحده': 1, 'وحده': 1, 'وحدة': 1,
    'اثنين': 2, 'اثنتين': 2, 'ثنتين': 2, 'اتنين': 2, 'زوج': 2, 'ثلاث': 3, 'ثلاثه': 3, 'تلات': 3, 'تلاته': 3, 'اربع': 4, 'اربعه': 4, 'خمس': 5, 'خمسه': 5,
    'ست': 6, 'سته': 6, 'سبع': 7, 'سبعه': 7, 'ثمان': 8, 'ثمانيه': 8, 'تمن': 8, 'تسع': 9, 'تسعه': 9, 'عشر': 10, 'عشره': 10, 'دزينه': 12,
    'half': .5, 'a': 1, 'an': 1, 'one': 1, 'two': 2, 'three': 3, 'four': 4, 'five': 5, 'six': 6, 'ten': 10 };
  const SIZE = { 'كبير': 1.5, 'كبيره': 1.5, 'كبار': 1.5, 'جامبو': 1.8, 'صغير': .6, 'صغيره': .6, 'صغار': .6, 'وسط': 1, 'متوسط': 1, 'متوسطه': 1, 'large': 1.5, 'big': 1.5, 'small': .6, 'medium': 1 };
  // unit word → canonical unit; grams fallback when the food's own unit differs
  const UNITS = { 'صحن': 'صحن', 'صحون': 'صحن', 'طبق': 'صحن', 'اطباق': 'صحن', 'plate': 'صحن', 'bowl': 'صحن',
    'حبه': 'حبه', 'حبات': 'حبه', 'حبتين': 'حبه', 'piece': 'قطعه', 'pieces': 'قطعه',
    'كوب': 'كوب', 'اكواب': 'كوب', 'كوبين': 'كوب', 'كاس': 'كاس', 'كاسه': 'كاس', 'كاسات': 'كاس', 'كباي': 'كاس', 'كبايه': 'كاس', 'cup': 'كوب', 'cups': 'كوب', 'glass': 'كاس',
    'ملعقه': 'ملعقه', 'ملاعق': 'ملعقه', 'معلقه': 'ملعقه', 'tbsp': 'ملعقه', 'tablespoon': 'ملعقه', 'tsp': 'ملعقه صغيره', 'teaspoon': 'ملعقه صغيره',
    'قطعه': 'قطعه', 'قطع': 'قطعه', 'رغيف': 'رغيف', 'ارغفه': 'رغيف', 'شريحه': 'شريحه', 'شرائح': 'شريحه', 'slice': 'شريحه', 'slices': 'شريحه',
    'علبه': 'علبه', 'علب': 'علبه', 'can': 'علبه', 'كيس': 'كيس', 'اكياس': 'كيس', 'bag': 'كيس', 'سيخ': 'سيخ', 'اسياخ': 'سيخ', 'فنجان': 'فنجان', 'فناجين': 'فنجان', 'فنجال': 'فنجان',
    'سكوب': 'سكوب', 'scoop': 'سكوب', 'حفنه': 'حفنه', 'handful': 'حفنه', 'مثلث': 'مثلث', 'كوز': 'كوز', 'استكانه': 'استكانه', 'بياله': 'استكانه',
    'غرام': 'غرام', 'جرام': 'غرام', 'غم': 'غرام', 'جم': 'غرام', 'غ': 'غرام', 'ج': 'غرام', 'g': 'غرام', 'gm': 'غرام', 'gram': 'غرام', 'grams': 'غرام', 'مل': 'مل', 'ml': 'مل' };
  const UNIT_GRAMS = { 'صحن': 300, 'حبه': 50, 'كوب': 240, 'كاس': 200, 'ملعقه': 15, 'ملعقه صغيره': 5, 'قطعه': 80, 'رغيف': 90, 'شريحه': 30, 'علبه': 330, 'كيس': 40, 'سيخ': 80, 'فنجان': 80, 'سكوب': 30, 'حفنه': 30, 'مثلث': 17, 'كوز': 100, 'استكانه': 100 };
  const STOP = new Set(['من', 'مع', 'و', 'في', 'على', 'عن', 'بس', 'فقط', 'كمان', 'بعد', 'قبل', 'اليوم', 'امس', 'اكلت', 'كلت', 'شربت', 'تغديت', 'تعشيت', 'فطرت', 'اخذت', 'تناولت', 'and', 'with', 'of', 'the', 'i', 'ate', 'had', 'drank', 'some', 'بالـ', 'ب', 'بـ', 'حق', 'تقريبا', 'حوالي', 'يعني', 'شوي', 'شويه', 'كثير', 'واجد', 'مره', 'ال']);
  const MEALS = [['breakfast', /^(ال)?(فطور|فطار|افطار|صبح|صباح|breakfast)$/], ['lunch', /^(ال)?(غدا|غداء|غده|ظهر|lunch)$/], ['dinner', /^(ال)?(عشا|عشاء|عشى|ليل|dinner)$/], ['snack', /^(ال)?(سناك|سناكات|سناكه|تصبيره|عصر|عصريه|snack|snacks)$/]];

  // ---- index ----
  const foods = window.FOODS.map(r => ({ id: r[0], name: r[1], aliases: r[2].split('|'), en: r[3], unit: normalize(r[4]), gpu: r[5], kcal: r[6], protein: r[7], carbs: r[8], fat: r[9], tag: r[10] }));
  const byId = {}; foods.forEach(f => byId[f.id] = f);
  const index = new Map(); let maxN = 1;
  function addKey(k, f) { if (!k) return; if (!index.has(k)) index.set(k, f); maxN = Math.max(maxN, k.split(' ').length); }
  for (const f of foods) {
    for (const a of f.aliases) { const k = normalize(a); const w = k.split(' '); if (w.length > 1 && UNITS[w[0]] && index.get(w.slice(1).join(' ')) === f) continue; addKey(k, f); }
    addKey(normalize(f.name), f);
    const en = (f.en || '').toLowerCase().replace(/\(.*?\)/g, '').split(/[\/,]/)[0].trim();
    if (en) { addKey(en, f); if (en.endsWith('s')) addKey(en.slice(0, -1), f); else addKey(en + 's', f); }
  }
  function lookup(words) {            // words: array; tries exact, then dual/plural stems on the last word
    const k = words.join(' '); if (index.has(k)) return { food: index.get(k), count: 1 };
    const last = words[words.length - 1], head = words.slice(0, -1);
    const tries = [];
    if (last.length > 4 && last.endsWith('تين')) tries.push([last.slice(0, -3) + 'ه', 2], [last.slice(0, -3), 2]);
    if (last.length > 4 && last.endsWith('ين')) tries.push([last.slice(0, -2), 2]);
    if (last.length > 4 && last.endsWith('ات')) tries.push([last.slice(0, -2) + 'ه', 1], [last.slice(0, -2), 1]);
    if (last.length > 3 && last.startsWith('ال')) tries.push([last.slice(2), 1]);
    for (const [stem, c] of tries) { const kk = head.concat(stem).join(' '); if (index.has(kk)) return { food: index.get(kk), count: c }; }
    return null;
  }
  function known(word) { return index.has(word) || NUM[word] != null || UNITS[word] || SIZE[word] != null || STOP.has(word) || /^\d/.test(word) || lookup([word]); }

  // ---- helpers ----
  function macros(f, grams) { const k = grams / 100; return { kcal: f.kcal * k, protein: f.protein * k, carbs: f.carbs * k, fat: f.fat * k }; }
  function unitGrams(f, unit) {
    if (!unit) return f.gpu;
    if (unit === f.unit) return f.gpu;
    if (unit === 'حبه' && ['قطعه', 'شريحه', 'رغيف', 'سيخ', 'كوز', 'علبه', 'كيس', 'مثلث'].includes(f.unit)) return f.gpu;
    if ((unit === 'كوب' || unit === 'كاس') && f.tag === 'drink') return UNIT_GRAMS[unit];
    if (unit === 'صحن' && ['nuts', 'sweet', 'snack'].includes(f.tag)) return 150;
    if (unit === 'كوب' && ['nuts', 'fruit', 'veg', 'grain', 'legume'].includes(f.tag)) return 150;
    return UNIT_GRAMS[unit] || f.gpu;
  }
  function splitMeals(text) {
    const t = normalize(text); const words = t.split(' '); const groups = []; let cur = { meal: null, words: [] };
    for (let i = 0; i < words.length; i++) {
      const w = words[i]; let m = null;
      for (const [meal, re] of MEALS) if (re.test(w)) { m = meal; break; }
      const prevIsOn = i > 0 && /^(على|عال|في|بال|ع|وقت)$/.test(words[i - 1]);
      if (m && (words[i + 1] === ':' || prevIsOn || groups.length || cur.words.length === 0 || i === 0 || words[i - 1] === ',')) {
        if (cur.words.length) groups.push(cur);
        if (prevIsOn && cur === groups[groups.length - 1]) cur.words.pop();
        cur = { meal: m, words: [] };
        if (words[i + 1] === ':') i++;
        continue;
      }
      cur.words.push(w);
    }
    if (cur.words.length || !groups.length) groups.push(cur);
    return groups.map(g => ({ meal: g.meal, text: g.words.join(' ') }));
  }
  function segment(t) {                // split a normalized string into item segments
    let words = t.split(' ').filter(Boolean);
    // detach a leading و when the rest is a known word ("وخبز" → "و خبز"), unless the whole token is known ("ورق عنب", "وافل")
    const out = [];
    for (let i = 0; i < words.length; i++) {
      const w = words[i];
      if (w.length > 2 && w[0] === 'و' && !index.has(w) && !index.has(w + ' ' + (words[i + 1] || '')) && !UNITS[w] && !STOP.has(w) && known(w.slice(1))) out.push('و', w.slice(1)); else out.push(w);
    }
    const segs = []; let cur = [];
    for (const w of out) { if (w === ',' || w === 'و' || w === 'مع' || w === 'and' || w === 'with' || w === ':') { if (cur.length) segs.push(cur); cur = []; } else cur.push(w); }
    if (cur.length) segs.push(cur);
    return segs;
  }
  // quantity words, units and sizes are never looked up as foods (حبتين must not stem to حب)
  function reserved(w) { return NUM[w] != null || !!UNITS[w] || SIZE[w] != null || /^\d/.test(w) || (w.endsWith('تين') && !!UNITS[w.slice(0, -3) + 'ه']) || (w.endsWith('ين') && !!UNITS[w.slice(0, -2)]); }
  function parseSegment(words) {
    const spans = []; let i = 0;
    while (i < words.length) {
      let hit = null;
      if (reserved(words[i])) { i++; continue; }
      for (let n = Math.min(maxN, words.length - i); n >= 1; n--) { const r = lookup(words.slice(i, i + n)); if (r) { hit = { ...r, start: i, end: i + n }; break; } }
      if (hit) { spans.push(hit); i = hit.end; } else i++;
    }
    const items = [];
    if (!spans.length) {
      const name = words.filter(w => !STOP.has(w)).join(' ').trim();
      if (name && !/^[\d.\s]+$/.test(name)) items.push({ unknown: true, name, qty: 1, unit: '', grams: 0, kcal: 0, protein: 0, carbs: 0, fat: 0 });
      return items;
    }
    spans.forEach((sp, k) => {
      const before = words.slice(k === 0 ? 0 : spans[k - 1].end, sp.start);
      const after = k === spans.length - 1 ? words.slice(sp.end) : [];
      const ctx = before.concat(after);
      let qty = null, unit = null, size = 1, grams = null, pendingNum = null;
      for (let j = 0; j < ctx.length; j++) {
        const w = ctx[j], nxt = ctx[j + 1];
        if (/^\d+([.,]\d+)?$/.test(w)) { pendingNum = parseFloat(w.replace(',', '.')); continue; }
        if (/^\d+\/\d+$/.test(w)) { const [a, b] = w.split('/'); pendingNum = a / b; continue; }
        if (NUM[w] != null) { if (w === 'نص' && nxt === 'صحن' && false) {} pendingNum = (pendingNum != null && NUM[w] < 1) ? pendingNum + NUM[w] : NUM[w]; continue; }
        if (SIZE[w] != null) { size = SIZE[w]; continue; }
        const u = UNITS[w] || (w.endsWith('تين') && UNITS[w.slice(0, -3) + 'ه']) || (w.endsWith('ين') && UNITS[w.slice(0, -2)]);
        if (u) {
          let c = pendingNum != null ? pendingNum : 1;
          if (w.endsWith('تين') && !UNITS[w]) c = pendingNum != null ? pendingNum : 2; else if (w.endsWith('ين') && !UNITS[w] && UNITS[w.slice(0, -2)]) c = pendingNum != null ? pendingNum : 2;
          if (w === 'حبتين' || w === 'كوبين') c = pendingNum != null ? pendingNum : 2;
          if (u === 'غرام' || u === 'مل') { grams = c; } else { unit = u; qty = c; if (unit === 'ملعقه' && nxt === 'صغيره') { unit = 'ملعقه صغيره'; j++; } else if (unit === 'ملعقه' && nxt === 'كبيره') j++; }
          pendingNum = null; continue;
        }
      }
      if (pendingNum != null && qty == null && grams == null) qty = pendingNum;
      if (qty == null) qty = sp.count;
      const f = sp.food;
      if (grams == null) grams = qty * unitGrams(f, unit) * size;
      const m = macros(f, grams);
      items.push({ foodId: f.id, name: f.name, en: f.en, qty, unit: unit || f.unit, size, grams: Math.round(grams), ...m, source: 'text' });
    });
    return items;
  }
  function command(text) {
    const t = normalize(text);
    let m;
    if ((m = t.match(/^(خلها|خليها|اجعلها|حطها|غيرها|عدلها|خلي|صيرها|سويها|make it|set it to|set)\s*(\d+(?:[.,]\d+)?)\s*(سعره|سعرات|سعر|كالوري|كيلو كالوري|كيلوكالوري|kcal|cal|calories)?\s*$/))) return { type: m[3] || /سعر|كال|cal/.test(t) ? 'kcal' : 'kcal', value: parseFloat(m[2].replace(',', '.')) };
    if ((m = t.match(/^(كانت|كانوا|كان|خلها|خليها|اجعلها|it was|make it)?\s*(\d+(?:[.,]\d+)?)\s*(غرام|جرام|غم|جم|غ|g|grams?)\s*$/))) return { type: 'grams', value: parseFloat(m[2].replace(',', '.')) };
    if ((m = t.match(/^(كانت|كانوا|كان|خلها|خليها|it was|make it)?\s*(نص|نصف|ربع|ثلث|\d+(?:[.,]\d+)?)\s*(صحن|حبه|كوب|قطعه|رغيف|شريحه|ملعقه|كاس|plate|cup|piece|slice)?\s*$/))) { const v = NUM[m[2]] != null ? NUM[m[2]] : parseFloat(m[2].replace(',', '.')); return { type: 'qty', value: v, unit: m[3] ? UNITS[m[3]] || m[3] : null }; }
    if (/^(احذف|احذفها|امسح|امسحها|شيل|شيلها|الغي|الغيها|الغ|حذف|تراجع|delete|remove|undo)(\s|$)/.test(t)) return { type: 'delete' };
    return null;
  }
  function parse(text) {
    const groups = splitMeals(text);
    const out = [];
    for (const g of groups) { const items = []; for (const seg of segment(g.text)) items.push(...parseSegment(seg)); out.push({ meal: g.meal, items }); }
    return out;
  }
  function suggest(q, limit) {
    q = normalize(q); if (!q) return [];
    const seen = new Set(), res = [];
    for (const [k, f] of index) { if (k.startsWith(q) && !seen.has(f.id)) { seen.add(f.id); res.push(f); if (res.length >= (limit || 8)) break; } }
    if (res.length < (limit || 8)) for (const [k, f] of index) { if (k.includes(q) && !seen.has(f.id)) { seen.add(f.id); res.push(f); if (res.length >= (limit || 8)) break; } }
    return res;
  }
  return { parse, command, normalize, foods, byId, macros, unitGrams, suggest, UNIT_GRAMS };
})();
