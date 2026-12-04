/* لقمة - Arabic calorie counter. All data stays on the device (localStorage). */
(() => {
'use strict';
const KEY = 'luqma.v1';
const P = window.Parser;
const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const r0 = n => Math.round(Number(n) || 0), r1 = n => Math.round((Number(n) || 0) * 10) / 10;
function localDate(d = new Date()) { const z = new Date(d.getTime() - d.getTimezoneOffset() * 60000); return z.toISOString().slice(0, 10); }
function addDays(iso, n) { const d = new Date(iso + 'T12:00:00'); d.setDate(d.getDate() + n); return localDate(d); }

/* ---------- strings ---------- */
const T = {
  ar: { app: 'لقمة', today: 'اليوم', history: 'السجل', move: 'نشاطي', weight: 'الوزن', settings: 'الإعدادات', log: 'سجّل وجبة', remaining: 'المتبقي', eaten: 'أكلت', budget: 'الهدف', burned: 'حرقت', over: 'زيادة',
    protein: 'بروتين', carbs: 'كارب', fat: 'دهون', water: 'الماء', cups: 'كوب', breakfast: 'الفطور', lunch: 'الغداء', dinner: 'العشاء', snack: 'سناك', nothing: 'لم تسجّل شيئاً هنا بعد', add: 'إضافة', kcal: 'سعرة', g: 'غرام',
    yesterday: 'أمس', tomorrow: 'غداً', typeMeal: 'اكتب ما أكلت… مثال: بيضتين وخبز ونص صحن كبسة', send: 'احسب', mic: 'تكلّم', meal: 'الوجبة', confirm: 'سجّل', confirmN: 'سجّل {n} عناصر', unknown: 'لم أتعرف عليه. اكتب السعرات بنفسك:', unknownHint: 'أو عدّل الاسم ليطابق طعاماً معروفاً',
    howMuch: 'الكمية', grams: 'بالغرام', exactKcal: 'سعرات دقيقة', fromLabel: 'من ملصق المنتج', saved: 'وجباتي المحفوظة', saveAs: 'احفظ هذه الوجبة', savedName: 'اسم الوجبة', noSaved: 'لا توجد وجبات محفوظة. سجّل وجبة ثم اضغط «احفظ هذه الوجبة».', delete: 'حذف', deleted: 'تم الحذف', undo: 'تراجع', logged: 'تم التسجيل', edit: 'تعديل', moveTo: 'نقل إلى', save: 'حفظ', cancel: 'إلغاء',
    corrections: 'تقدر تعدّل بكلمة: «خلها 300 سعرة»، «كانت 125 غرام»، «احذفها»', parsingTip: 'يفهم اللهجة والكميات: نص صحن، حبتين، كوبين، 150 غرام',
    workouts: 'التمارين', addWorkout: 'أضف تمريناً', type: 'النوع', minutes: 'الدقائق', kcalBurned: 'السعرات المحروقة', addBack: 'أضف المحروق إلى هدف اليوم', noWorkouts: 'لا تمارين مسجلة اليوم', walk: 'مشي', run: 'جري', gym: 'حديد', cycle: 'دراجة', swim: 'سباحة', football: 'كرة قدم', other: 'أخرى',
    weightIn: 'سجّل وزن اليوم', kg: 'كجم', noWeights: 'سجّل وزنك أول مرة لتبدأ المنحنى. يبقى على جهازك فقط.', change: 'التغيير', since: 'منذ البداية', last7: 'آخر 7 أيام', latest: 'آخر وزن', privateNote: 'وزنك لا يغادر جهازك.',
    streak: 'أيام متتالية', noHistory: 'كل يوم تسجّل فيه يظهر هنا مع مجموعه.', under: 'ضمن الهدف', overB: 'فوق الهدف', empty: 'فارغ', avg: 'متوسط الأسبوع',
    goal: 'هدفك', lose: 'أنزل وزني', maintain: 'أثبّت وزني', learn: 'أعرف أكلي', sex: 'الجنس', m: 'ذكر', f: 'أنثى', age: 'العمر', height: 'الطول (سم)', weightKg: 'الوزن (كجم)', activity: 'النشاط', low: 'قليل', mid: 'متوسط', high: 'عالي', dailyBudget: 'سعرات اليوم', calc: 'احسبه لي', start: 'ابدأ', welcome: 'أهلاً بك في لقمة', welcomeSub: 'اكتب ما أكلت بكلامك، واعرف السعرات فوراً. بدون اشتراك، بدون حساب، ويعمل بدون إنترنت.', budgetNote: 'محسوب بمعادلة Mifflin-St Jeor. عدّله كما تريد.',
    profile: 'بياناتي والهدف', waterGoal: 'هدف الماء (أكواب)', lang: 'اللغة', backup: 'نسخة احتياطية (JSON)', restore: 'استعادة نسخة', wipe: 'مسح كل البيانات', wipeQ: 'مسح كل الوجبات والأوزان والإعدادات نهائياً؟', aboutLink: 'عن لقمة', privacy: 'الخصوصية', about: 'لقمة مجاني ومفتوح المصدر. القيم الغذائية تقديرية من جداول عامة.', foods: 'طعام في القاموس', restored: 'تمت الاستعادة', badFile: 'الملف غير صالح', settingsSaved: 'تم الحفظ', confirmQ: 'نعم', macroTargets: 'أهداف الماكرو', auto: 'تلقائي',
    voiceNo: 'الإدخال الصوتي غير متاح في هذا المتصفح', listening: 'أسمعك…', qtyPlate: 'صحن', dayTotal: 'مجموع اليوم', nameLabel: 'الاسم', unit: 'الوحدة', perDay: 'في اليوم', yes: 'نعم', deleteQ: 'حذف هذا العنصر؟' },
  en: { app: 'Luqma', today: 'Today', history: 'History', move: 'Move', weight: 'Weight', settings: 'Settings', log: 'Log a meal', remaining: 'left', eaten: 'eaten', budget: 'goal', burned: 'burned', over: 'over',
    protein: 'Protein', carbs: 'Carbs', fat: 'Fat', water: 'Water', cups: 'cups', breakfast: 'Breakfast', lunch: 'Lunch', dinner: 'Dinner', snack: 'Snack', nothing: 'Nothing logged here yet', add: 'Add', kcal: 'kcal', g: 'g',
    yesterday: 'Yesterday', tomorrow: 'Tomorrow', typeMeal: 'Type what you ate… e.g. two eggs and bread, half a plate of kabsa', send: 'Count', mic: 'Speak', meal: 'Meal', confirm: 'Log', confirmN: 'Log {n} items', unknown: 'Not recognised. Enter calories yourself:', unknownHint: 'or change the name to a known food',
    howMuch: 'Amount', grams: 'in grams', exactKcal: 'exact kcal', fromLabel: 'from the label', saved: 'My saved meals', saveAs: 'Save this meal', savedName: 'Meal name', noSaved: 'No saved meals. Log a meal, then tap "Save this meal".', delete: 'Delete', deleted: 'Deleted', undo: 'Undo', logged: 'Logged', edit: 'Edit', moveTo: 'Move to', save: 'Save', cancel: 'Cancel',
    corrections: 'Fix things in words: "make it 300 kcal", "it was 125 g", "delete"', parsingTip: 'Understands dialect and amounts: half a plate, two cups, 150 g',
    workouts: 'Workouts', addWorkout: 'Add a workout', type: 'Type', minutes: 'Minutes', kcalBurned: 'Calories burned', addBack: 'Add burned calories to the day\'s goal', noWorkouts: 'No workouts today', walk: 'Walk', run: 'Run', gym: 'Gym', cycle: 'Cycling', swim: 'Swim', football: 'Football', other: 'Other',
    weightIn: 'Log today\'s weight', kg: 'kg', noWeights: 'Log your weight once to start the chart. It stays on your device.', change: 'Change', since: 'since start', last7: 'last 7 days', latest: 'Latest', privateNote: 'Your weight never leaves this device.',
    streak: 'day streak', noHistory: 'Every day you log shows up here with its total.', under: 'On target', overB: 'Over', empty: 'Empty', avg: 'Weekly average',
    goal: 'Your goal', lose: 'Lose weight', maintain: 'Maintain', learn: 'Just curious', sex: 'Sex', m: 'Male', f: 'Female', age: 'Age', height: 'Height (cm)', weightKg: 'Weight (kg)', activity: 'Activity', low: 'Low', mid: 'Medium', high: 'High', dailyBudget: 'Daily calories', calc: 'Calculate', start: 'Start', welcome: 'Welcome to Luqma', welcomeSub: 'Type what you ate in your own words and see the calories instantly. No subscription, no account, works offline.', budgetNote: 'Mifflin-St Jeor estimate. Change it as you like.',
    profile: 'Profile and goal', waterGoal: 'Water goal (cups)', lang: 'Language', backup: 'Backup (JSON)', restore: 'Restore backup', wipe: 'Delete all data', wipeQ: 'Delete every meal, weight and setting for good?', aboutLink: 'About', privacy: 'Privacy', about: 'Luqma is free and open source. Nutrition values are estimates from public tables.', foods: 'foods in the dictionary', restored: 'Restored', badFile: 'Invalid file', settingsSaved: 'Saved', confirmQ: 'Yes', macroTargets: 'Macro targets', auto: 'auto',
    voiceNo: 'Voice input is not available in this browser', listening: 'Listening…', qtyPlate: 'plate', dayTotal: 'Day total', nameLabel: 'Name', unit: 'Unit', perDay: 'per day', yes: 'Yes', deleteQ: 'Delete this item?' }
};
const t = (k, v) => { let s = (T[db.settings.lang] || T.ar)[k] ?? T.ar[k] ?? k; if (v) for (const x in v) s = s.replace('{' + x + '}', v[x]); return s; };
const MEALS = ['breakfast', 'lunch', 'dinner', 'snack'];
const MET = { walk: 3.5, run: 9, gym: 5, cycle: 7, swim: 7, football: 8, other: 5 };

/* ---------- data ---------- */
const defaults = () => ({ profile: null, entries: [], saved: [], water: {}, workouts: [], weights: {}, settings: { lang: 'ar', addBurned: false, waterGoal: 8 } });
let db = load();
function load() { try { const raw = localStorage.getItem(KEY); if (!raw) return defaults(); const d = JSON.parse(raw); const b = defaults(); return { ...b, ...d, settings: { ...b.settings, ...(d.settings || {}) } }; } catch (e) { return defaults(); } }
function save() { try { localStorage.setItem(KEY, JSON.stringify(db)); } catch (e) { toast('تعذّر الحفظ'); } }
function budget(date) { const base = db.profile?.kcal || 2000; const burned = db.settings.addBurned ? workoutsFor(date).reduce((a, w) => a + w.kcal, 0) : 0; return base + burned; }
function entriesFor(date) { return db.entries.filter(e => e.date === date); }
function workoutsFor(date) { return db.workouts.filter(w => w.date === date); }
function totals(date) { const es = entriesFor(date); const s = { kcal: 0, protein: 0, carbs: 0, fat: 0 }; for (const e of es) { s.kcal += e.kcal; s.protein += e.protein; s.carbs += e.carbs; s.fat += e.fat; } s.burned = workoutsFor(date).reduce((a, w) => a + w.kcal, 0); s.budget = budget(date); s.remaining = s.budget - s.kcal; return s; }
function macroTargets() { const k = db.profile?.kcal || 2000; const g = db.profile?.goal; const p = g === 'lose' ? .3 : .25, f = .3, c = 1 - p - f; return { protein: Math.round(k * p / 4), carbs: Math.round(k * c / 4), fat: Math.round(k * f / 9) }; }
function bmr(p) { if (!p.weight || !p.height || !p.age) return null; const b = 10 * p.weight + 6.25 * p.height - 5 * p.age + (p.sex === 'f' ? -161 : 5); const act = { low: 1.2, mid: 1.45, high: 1.7 }[p.activity || 'mid']; let k = b * act; if (p.goal === 'lose') k -= 500; return Math.max(1200, Math.round(k / 10) * 10); }
function autoMeal() { const h = new Date().getHours(); return h < 11 ? 'breakfast' : h < 16 ? 'lunch' : h < 22 ? 'dinner' : 'snack'; }

/* ---------- ui helpers ---------- */
let toastT; function toast(msg, undo) { const el = $('#toast'); el.innerHTML = esc(msg) + (undo ? `<button type="button" id="undobtn">${t('undo')}</button>` : ''); el.classList.add('is-on'); clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('is-on'), undo ? 5000 : 2200); if (undo) $('#undobtn').onclick = () => { el.classList.remove('is-on'); undo(); }; }
function openModal(title, html, after) { $('#modaltitle').textContent = title; $('#modalbody').innerHTML = html; $('#modal').hidden = false; after && after($('#modalbody')); const f = $('#modalbody').querySelector('input,select,textarea,button'); f && f.focus(); }
function closeModal() { $('#modal').hidden = true; $('#modalbody').innerHTML = ''; }
$('#modalclose').onclick = closeModal; $('#modal').addEventListener('click', e => { if (e.target.id === 'modal') closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('#modal').hidden) closeModal(); });
function confirmBox(msg, yes) { openModal(t('yes') + '؟', `<p>${esc(msg)}</p><div class="row row--2" style="margin-top:16px"><button class="btn btn--danger" id="cy">${t('yes')}</button><button class="btn btn--ghost" id="cn">${t('cancel')}</button></div>`, b => { $('#cy', b).onclick = () => { closeModal(); yes(); }; $('#cn', b).onclick = closeModal; }); }
function fmtDate(iso) { const today = localDate(); if (iso === today) return t('today'); if (iso === addDays(today, -1)) return t('yesterday'); if (iso === addDays(today, 1)) return t('tomorrow'); return new Date(iso + 'T12:00:00').toLocaleDateString(db.settings.lang === 'ar' ? 'ar-SA-u-nu-latn-ca-gregory' : 'en-GB', { weekday: 'long', day: 'numeric', month: 'long' }); }
function applyLang() { const ar = db.settings.lang === 'ar'; document.documentElement.lang = ar ? 'ar' : 'en'; document.documentElement.dir = ar ? 'rtl' : 'ltr'; $('#backbtn').textContent = ar ? '→' : '←'; $('#tabbar').innerHTML = [['today', '🏠'], ['history', '📅'], ['move', '🏃'], ['weight', '⚖️'], ['settings', '⚙️']].map(([k, i]) => `<a href="#/${k}" data-tab="${k}"><span class="tabbar__icon" aria-hidden="true">${i}</span>${t(k)}</a>`).join(''); }
function page(title, html, { back = null, actions = '' } = {}) { $('#pagetitle').textContent = title; document.title = title + ' - ' + t('app'); const b = $('#backbtn'); b.hidden = !back; b.onclick = () => navigate(back); $('#topactions').innerHTML = actions; $('#main').innerHTML = html; }
const routes = []; const route = (re, fn) => routes.push([re, fn]); const navigate = h => { location.hash = h; };
function render() {
  const h = location.hash.replace(/^#/, '') || '/today';
  if (!db.profile && h !== '/welcome') { location.hash = '#/welcome'; return; }
  for (const [re, fn] of routes) { const m = h.match(re); if (m) { fn(...m.slice(1)); break; } }
  $$('.tabbar a').forEach(a => a.classList.toggle('is-active', h.startsWith('/' + a.dataset.tab) || (a.dataset.tab === 'today' && h.startsWith('/log'))));
  window.scrollTo(0, 0);
}
window.addEventListener('hashchange', render);

/* ---------- S00 welcome ---------- */
route(/^\/welcome$/, () => {
  const p = db.profile || { goal: 'lose', sex: 'm', activity: 'mid' };
  page(t('welcome'), `
  <div class="card" style="text-align:center"><div class="empty__icon">🥗</div><h2 style="margin-bottom:8px">${t('app')}</h2><p style="color:var(--text-muted)">${t('welcomeSub')}</p></div>
  <form class="card" id="wf">
    <div class="field"><label>${t('goal')}</label><div class="goal" id="goal">${['lose', 'maintain', 'learn'].map(g => `<button type="button" data-g="${g}" class="${p.goal === g ? 'is-active' : ''}">${t(g)}</button>`).join('')}</div></div>
    <div class="row row--2">
      <div class="field"><label>${t('sex')}</label><div class="seg" id="sex"><button type="button" data-s="m" class="${p.sex === 'm' ? 'is-active' : ''}">${t('m')}</button><button type="button" data-s="f" class="${p.sex === 'f' ? 'is-active' : ''}">${t('f')}</button></div></div>
      <div class="field"><label for="age">${t('age')}</label><input class="input" id="age" type="number" inputmode="numeric" min="10" max="100" value="${p.age || ''}"></div>
    </div>
    <div class="row row--3">
      <div class="field"><label for="hgt">${t('height')}</label><input class="input" id="hgt" type="number" inputmode="numeric" min="100" max="250" value="${p.height || ''}"></div>
      <div class="field"><label for="wgt">${t('weightKg')}</label><input class="input" id="wgt" type="number" inputmode="decimal" min="25" max="300" step="0.1" value="${p.weight || ''}"></div>
      <div class="field"><label for="act">${t('activity')}</label><select class="select" id="act">${['low', 'mid', 'high'].map(a => `<option value="${a}" ${p.activity === a ? 'selected' : ''}>${t(a)}</option>`).join('')}</select></div>
    </div>
    <div class="field"><label for="kcal">${t('dailyBudget')}</label><div style="display:flex;gap:8px"><input class="input" id="kcal" type="number" inputmode="numeric" min="800" max="6000" step="10" value="${p.kcal || ''}" placeholder="2000"><button class="btn btn--soft" type="button" id="calc">${t('calc')}</button></div><p class="hint">${t('budgetNote')}</p></div>
    <button class="btn btn--block" type="submit">${t('start')}</button>
  </form>`);
  let goal = p.goal, sex = p.sex;
  $('#goal').onclick = e => { const b = e.target.closest('[data-g]'); if (!b) return; goal = b.dataset.g; $$('#goal button').forEach(x => x.classList.toggle('is-active', x === b)); };
  $('#sex').onclick = e => { const b = e.target.closest('[data-s]'); if (!b) return; sex = b.dataset.s; $$('#sex button').forEach(x => x.classList.toggle('is-active', x === b)); };
  const read = () => ({ goal, sex, age: +$('#age').value || null, height: +$('#hgt').value || null, weight: +$('#wgt').value || null, activity: $('#act').value });
  $('#calc').onclick = () => { const k = bmr(read()); if (k) $('#kcal').value = k; else toast(t('age') + ' · ' + t('height') + ' · ' + t('weightKg')); };
  $('#wf').onsubmit = e => { e.preventDefault(); const pr = read(); pr.kcal = +$('#kcal').value || bmr(pr) || 2000; db.profile = pr; if (pr.weight && !db.weights[localDate()]) db.weights[localDate()] = pr.weight; save(); navigate('/today'); };
});

/* ---------- S01 today ---------- */
route(/^\/today(?:\/(\d{4}-\d{2}-\d{2}))?$/, (date) => {
  date = date || localDate(); const s = totals(date), mt = macroTargets(), cups = db.water[date] || 0; const pct = Math.min(1, s.kcal / s.budget); const state = s.remaining < 0 ? 'over' : pct > .9 ? 'near' : '';
  const circ = 2 * Math.PI * 64;
  page(t('today'), `
    <div class="datenav"><button class="iconbtn" id="prev" aria-label="${t('yesterday')}">‹</button><b>${fmtDate(date)}</b><button class="iconbtn" id="next" aria-label="${t('tomorrow')}">›</button></div>
    <div class="card"><div class="ring ring--${state}">
      <div class="ring__wrap"><svg viewBox="0 0 150 150" role="img" aria-label="${t('remaining')} ${r0(Math.abs(s.remaining))} ${t('kcal')}"><circle cx="75" cy="75" r="64" fill="none" stroke="var(--bg)" stroke-width="12"/><circle cx="75" cy="75" r="64" fill="none" stroke="${state === 'over' ? 'var(--danger)' : state === 'near' ? 'var(--warning)' : 'var(--accent)'}" stroke-width="12" stroke-linecap="round" stroke-dasharray="${circ}" stroke-dashoffset="${circ * (1 - pct)}"/></svg>
      <div class="ring__num"><b>${r0(Math.abs(s.remaining))}</b><span>${s.remaining < 0 ? t('over') : t('remaining')}</span></div></div>
      <div class="macros">
        ${[['p', 'protein', s.protein, mt.protein], ['c', 'carbs', s.carbs, mt.carbs], ['f', 'fat', s.fat, mt.fat]].map(([c, k, v, g]) => `<div class="macro macro--${c}"><div><span>${t(k)}</span><span>${r0(v)} / ${g} ${t('g')}</span></div><div class="bar"><i style="width:${Math.min(100, v / g * 100)}%"></i></div></div>`).join('')}
        <div class="kv"><span>${t('eaten')} ${r0(s.kcal)}</span><span>${t('budget')} ${s.budget}${s.burned ? ` (+${r0(s.burned)} ${t('burned')})` : ''}</span></div>
      </div></div></div>
    <div class="card"><div class="water"><div><b>${t('water')}</b> <span class="hint">${cups} / ${db.settings.waterGoal} ${t('cups')}</span><div class="water__cups" aria-hidden="true">${Array.from({ length: Math.max(db.settings.waterGoal, cups) }, (_, i) => `<span class="${i < cups ? 'is-on' : ''}"></span>`).join('')}</div></div>
      <div style="display:flex;gap:6px"><button class="iconbtn" id="wminus" aria-label="- ${t('cups')}" style="background:var(--bg)">−</button><button class="iconbtn" id="wplus" aria-label="+ ${t('cups')}" style="background:var(--accent-soft);color:var(--accent)">+</button></div></div></div>
    <div class="card">${MEALS.map(m => { const es = entriesFor(date).filter(e => e.meal === m); const k = es.reduce((a, e) => a + e.kcal, 0); return `
      <section class="meal"><div class="meal__head"><h3>${t(m)}</h3><div><span class="meal__kcal">${k ? r0(k) + ' ' + t('kcal') : ''}</span> <a class="btn btn--soft btn--sm" href="#/log/${date}/${m}">+ ${t('add')}</a></div></div>
      ${es.length ? es.map(e => `<button class="entry" data-id="${e.id}"><div class="entry__main"><div class="entry__name">${esc(e.name)}</div><div class="entry__sub">${e.qty && e.unit ? `${+r1(e.qty)} ${esc(e.unit)} · ` : ''}${e.grams} ${t('g')} · ${t('protein')} ${r0(e.protein)} · ${t('carbs')} ${r0(e.carbs)} · ${t('fat')} ${r0(e.fat)}</div></div><div class="entry__kcal">${r0(e.kcal)}</div></button>`).join('') : `<div class="meal__empty">${t('nothing')}</div>`}</section>`; }).join('')}</div>
    <a class="btn fab" href="#/log/${date}">+ ${t('log')}</a>`);
  $('#prev').onclick = () => navigate('/today/' + addDays(date, -1)); $('#next').onclick = () => navigate('/today/' + addDays(date, 1));
  $('#wplus').onclick = () => { db.water[date] = (db.water[date] || 0) + 1; save(); render(); }; $('#wminus').onclick = () => { db.water[date] = Math.max(0, (db.water[date] || 0) - 1); save(); render(); };
  $$('.entry').forEach(b => b.onclick = () => editEntry(db.entries.find(e => e.id === b.dataset.id)));
});

/* ---------- S03 edit entry ---------- */
function editEntry(e) {
  if (!e) return; const f = e.foodId ? P.byId[e.foodId] : null; const units = f ? [...new Set([f.unit, 'غرام'])] : ['غرام'];
  openModal(t('edit'), `<form id="ef">
    <div class="field"><label for="en">${t('nameLabel')}</label><input class="input" id="en" value="${esc(e.name)}" maxlength="80"></div>
    <div class="row row--3">
      <div class="field"><label for="eq">${t('howMuch')}</label><input class="input" id="eq" type="number" inputmode="decimal" min="0" step="any" value="${+r1(e.qty) || ''}"></div>
      <div class="field"><label for="eu">${t('unit')}</label><select class="select" id="eu">${units.map(u => `<option value="${u}" ${e.unit === u ? 'selected' : ''}>${u}</option>`).join('')}</select></div>
      <div class="field"><label for="eg">${t('grams')}</label><input class="input" id="eg" type="number" inputmode="numeric" min="0" value="${e.grams}"></div>
    </div>
    <div class="field"><label for="ek">${t('exactKcal')} <span class="hint">(${t('fromLabel')})</span></label><input class="input" id="ek" type="number" inputmode="numeric" min="0" value="${r0(e.kcal)}"></div>
    <div class="field"><label for="em">${t('moveTo')}</label><select class="select" id="em">${MEALS.map(m => `<option value="${m}" ${e.meal === m ? 'selected' : ''}>${t(m)}</option>`).join('')}</select></div>
    <div class="row row--2"><button class="btn" type="submit">${t('save')}</button><button class="btn btn--danger" type="button" id="ed">${t('delete')}</button></div></form>`, b => {
    const recompute = (fromGrams) => { if (!f) return; let grams; if (fromGrams) grams = +$('#eg', b).value || 0; else { const u = $('#eu', b).value; const q = +$('#eq', b).value || 0; grams = u === 'غرام' ? q : q * P.unitGrams(f, P.normalize(u)); $('#eg', b).value = Math.round(grams); } const m = P.macros(f, grams); $('#ek', b).value = r0(m.kcal); };
    $('#eq', b).oninput = () => recompute(false); $('#eu', b).onchange = () => recompute(false); $('#eg', b).oninput = () => recompute(true);
    $('#ef', b).onsubmit = ev => { ev.preventDefault(); const grams = +$('#eg', b).value || 0; const kcal = +$('#ek', b).value || 0; let m = f ? P.macros(f, grams) : { protein: e.protein, carbs: e.carbs, fat: e.fat }; if (f && Math.abs(m.kcal - kcal) > 1 && m.kcal > 0) { const k = kcal / m.kcal; m = { protein: m.protein * k, carbs: m.carbs * k, fat: m.fat * k }; } Object.assign(e, { name: $('#en', b).value.trim() || e.name, qty: +$('#eq', b).value || e.qty, unit: $('#eu', b).value, grams, kcal, protein: m.protein, carbs: m.carbs, fat: m.fat, meal: $('#em', b).value, source: f && Math.abs((P.macros(f, grams).kcal) - kcal) > 1 ? 'manual' : e.source }); save(); closeModal(); toast(t('settingsSaved')); render(); };
    $('#ed', b).onclick = () => { const idx = db.entries.indexOf(e); db.entries.splice(idx, 1); save(); closeModal(); render(); toast(t('deleted'), () => { db.entries.splice(idx, 0, e); save(); render(); }); };
  });
}

/* ---------- S02 log ---------- */
let pending = [], pendingMeal = null;
route(/^\/log(?:\/(\d{4}-\d{2}-\d{2}))?(?:\/(breakfast|lunch|dinner|snack))?$/, (date, meal) => {
  date = date || localDate(); pendingMeal = meal || pendingMeal || autoMeal();
  page(t('log'), `
    <div class="card">
      <div class="chips" style="margin-bottom:12px" role="radiogroup" aria-label="${t('meal')}">${MEALS.map(m => `<button type="button" class="chip ${pendingMeal === m ? 'is-active' : ''}" data-m="${m}" role="radio" aria-checked="${pendingMeal === m}">${t(m)}</button>`).join('')}</div>
      <form class="chat" id="chat"><textarea id="txt" rows="1" placeholder="${t('typeMeal')}" aria-label="${t('typeMeal')}"></textarea><button class="btn" type="submit">${t('send')}</button></form>
      <div class="sugg" id="sugg"></div>
      <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap"><button class="btn btn--soft btn--sm" type="button" id="mic">🎤 ${t('mic')}</button><button class="btn btn--soft btn--sm" type="button" id="savedbtn">⭐ ${t('saved')}</button></div>
      <p class="hint" style="margin-top:8px">${t('parsingTip')}</p>
    </div>
    <div id="pend"></div>`, { back: '/today/' + date });
  const txt = $('#txt'); txt.focus();
  txt.addEventListener('input', () => { txt.style.height = 'auto'; txt.style.height = Math.min(140, txt.scrollHeight) + 'px'; const last = txt.value.split(/[،,\n]|\sو|^و/).pop().trim(); const s = last.length >= 2 ? P.suggest(last, 6) : []; $('#sugg').innerHTML = s.map(f => `<button type="button" class="chip" data-n="${esc(f.name)}">${esc(f.name)}</button>`).join(''); });
  txt.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); $('#chat').requestSubmit(); } });
  $('#sugg').onclick = e => { const b = e.target.closest('[data-n]'); if (!b) return; const parts = txt.value.split(/([،,\n]|\sو\s?|^و)/); parts[parts.length - 1] = ' ' + b.dataset.n; txt.value = parts.join('').replace(/^\s+/, ''); $('#sugg').innerHTML = ''; txt.focus(); };
  $$('[data-m]').forEach(c => c.onclick = () => { pendingMeal = c.dataset.m; $$('[data-m]').forEach(x => { x.classList.toggle('is-active', x === c); x.setAttribute('aria-checked', x === c); }); });
  $('#chat').onsubmit = e => {
    e.preventDefault(); const text = txt.value.trim(); if (!text) return;
    const cmd = P.command(text);
    if (cmd && pending.length) { const it = pending[pending.length - 1]; const f = it.foodId ? P.byId[it.foodId] : null;
      if (cmd.type === 'delete') pending.pop();
      else if (cmd.type === 'kcal') { const k = it.kcal > 0 ? cmd.value / it.kcal : 0; it.kcal = cmd.value; it.protein *= k; it.carbs *= k; it.fat *= k; it.manual = true; }
      else if (cmd.type === 'grams' && f) { it.grams = cmd.value; Object.assign(it, P.macros(f, it.grams)); it.manual = false; }
      else if (cmd.type === 'qty' && f) { it.qty = cmd.value; if (cmd.unit) it.unit = cmd.unit; it.grams = Math.round(it.qty * P.unitGrams(f, P.normalize(it.unit))); Object.assign(it, P.macros(f, it.grams)); it.manual = false; }
      txt.value = ''; txt.style.height = 'auto'; renderPending(); return; }
    const groups = P.parse(text); let n = 0;
    for (const g of groups) for (const it of g.items) { it.id = uid(); it.meal = g.meal || pendingMeal; pending.push(it); n++; }
    if (!n) { toast(t('unknown')); return; }
    txt.value = ''; txt.style.height = 'auto'; $('#sugg').innerHTML = ''; renderPending();
  };
  $('#mic').onclick = () => { const SR = window.SpeechRecognition || window.webkitSpeechRecognition; if (!SR) { toast(t('voiceNo')); return; } const r = new SR(); r.lang = db.settings.lang === 'ar' ? 'ar-SA' : 'en-US'; r.interimResults = false; toast(t('listening')); r.onresult = ev => { txt.value = (txt.value + ' ' + ev.results[0][0].transcript).trim(); $('#chat').requestSubmit(); }; r.onerror = () => toast(t('voiceNo')); r.start(); };
  $('#savedbtn').onclick = () => openModal(t('saved'), db.saved.length ? `<div class="menu">${db.saved.map(s => `<div style="display:flex;gap:6px"><button class="btn btn--soft" style="flex:1" data-s="${s.id}">${esc(s.name)} <span class="hint">${r0(s.items.reduce((a, i) => a + i.kcal, 0))} ${t('kcal')}</span></button><button class="iconbtn" data-del="${s.id}" aria-label="${t('delete')}">🗑</button></div>`).join('')}</div>` : `<p class="hint">${t('noSaved')}</p>`, b => { b.onclick = e => { const d = e.target.closest('[data-del]'); if (d) { db.saved = db.saved.filter(s => s.id !== d.dataset.del); save(); closeModal(); $('#savedbtn').click(); return; } const x = e.target.closest('[data-s]'); if (!x) return; const s = db.saved.find(s => s.id === x.dataset.s); for (const it of s.items) pending.push({ ...it, id: uid(), meal: pendingMeal, source: 'saved' }); closeModal(); renderPending(); }; });
  function renderPending() {
    const tot = pending.reduce((a, i) => a + r0(i.kcal), 0);
    $('#pend').innerHTML = pending.length ? `<div class="card">${pending.map(it => { const f = it.foodId ? P.byId[it.foodId] : null; return `
      <div class="pend ${it.unknown ? 'pend--unknown' : ''}" data-id="${it.id}">
        <div class="pend__head"><b>${esc(it.name)}${it.meal !== pendingMeal ? ` <span class="hint">· ${t(it.meal)}</span>` : ''}</b><span class="pend__kcal">${r0(it.kcal)} ${t('kcal')}</span></div>
        ${it.unknown ? `<div class="pend__ctl"><span class="hint">${t('unknown')}</span><input class="input" type="number" inputmode="numeric" min="0" data-k="ukcal" value="${it.kcal || ''}" aria-label="${t('kcal')}"><span class="hint">${t('kcal')}</span></div><p class="hint">${t('unknownHint')}</p>`
        : `<div class="pend__ctl">${[.25, .5, 1, 2, 3].map(q => `<button type="button" class="chip ${Math.abs(it.qty - q) < .01 && !it.manual ? 'is-active' : ''}" data-q="${q}">${q === .25 ? '¼' : q === .5 ? '½' : q}</button>`).join('')}<span class="hint">${esc(it.unit)}</span>
          <input class="input" type="number" inputmode="numeric" min="0" data-k="grams" value="${it.grams}" aria-label="${t('grams')}"><span class="hint">${t('g')}</span>
          <input class="input" type="number" inputmode="numeric" min="0" data-k="kcal" value="${r0(it.kcal)}" aria-label="${t('exactKcal')}"><span class="hint">${t('kcal')}</span></div>
          <div class="pend__macros">${t('protein')} ${r0(it.protein)} · ${t('carbs')} ${r0(it.carbs)} · ${t('fat')} ${r0(it.fat)} ${t('g')}</div>`}
        <div style="margin-top:6px"><button type="button" class="btn btn--sm btn--danger" data-del="1">${t('delete')}</button></div>
      </div>`; }).join('')}
      <div class="total"><span>${t('dayTotal')}</span><span>${r0(tot)} ${t('kcal')}</span></div>
      <p class="hint" style="margin:8px 0">${t('corrections')}</p>
      <div class="row row--2"><button class="btn" id="confirm">${t('confirmN', { n: pending.length })}</button><button class="btn btn--ghost" id="saveas">⭐ ${t('saveAs')}</button></div></div>` : '';
    $$('.pend').forEach(el => { const it = pending.find(p => p.id === el.dataset.id); const f = it.foodId ? P.byId[it.foodId] : null;
      el.addEventListener('click', e => { const q = e.target.closest('[data-q]'); if (q) { it.qty = +q.dataset.q; it.grams = Math.round(it.qty * P.unitGrams(f, P.normalize(it.unit))); Object.assign(it, P.macros(f, it.grams)); it.manual = false; renderPending(); } if (e.target.closest('[data-del]')) { pending = pending.filter(p => p !== it); renderPending(); } });
      el.addEventListener('input', e => { const k = e.target.dataset.k; const v = +e.target.value || 0; if (k === 'grams' && f) { it.grams = v; it.qty = v / P.unitGrams(f, P.normalize(it.unit)); Object.assign(it, P.macros(f, v)); it.manual = false; } else if (k === 'kcal') { const ratio = it.kcal > 0 ? v / it.kcal : 0; it.kcal = v; it.protein *= ratio; it.carbs *= ratio; it.fat *= ratio; it.manual = true; } else if (k === 'ukcal') { it.kcal = v; } $('.pend__kcal', el).textContent = r0(it.kcal) + ' ' + t('kcal'); const m = $('.pend__macros', el); if (m) m.textContent = `${t('protein')} ${r0(it.protein)} · ${t('carbs')} ${r0(it.carbs)} · ${t('fat')} ${r0(it.fat)} ${t('g')}`; $('.total span:last-child').textContent = r0(pending.reduce((a, i) => a + i.kcal, 0)) + ' ' + t('kcal'); });
    });
    const c = $('#confirm'); if (c) c.onclick = () => { for (const it of pending) db.entries.push({ id: uid(), date, meal: it.meal, foodId: it.foodId || null, name: it.name, qty: it.qty, unit: it.unit, grams: it.grams, kcal: r0(it.kcal), protein: r1(it.protein), carbs: r1(it.carbs), fat: r1(it.fat), source: it.unknown || it.manual ? 'manual' : it.source || 'text', createdAt: Date.now() }); pending = []; save(); toast(t('logged')); navigate('/today/' + date); };
    const s = $('#saveas'); if (s) s.onclick = () => openModal(t('saveAs'), `<form id="sf"><div class="field"><label for="sn">${t('savedName')}</label><input class="input" id="sn" required maxlength="60" value="${esc(pending.map(i => i.name).join(' + ')).slice(0, 60)}"></div><button class="btn btn--block" type="submit">${t('save')}</button></form>`, b => { $('#sf', b).onsubmit = ev => { ev.preventDefault(); db.saved.push({ id: uid(), name: $('#sn', b).value.trim(), items: pending.map(({ id, meal, ...rest }) => rest) }); save(); closeModal(); toast(t('settingsSaved')); }; });
  }
  renderPending();
});

/* ---------- S05 move ---------- */
route(/^\/move$/, () => {
  const date = localDate(); const ws = workoutsFor(date); const burned = ws.reduce((a, w) => a + w.kcal, 0);
  page(t('move'), `
    <div class="card"><div class="stats" style="margin:0"><div class="stat"><div class="stat__label">${t('burned')}</div><div class="stat__value">${burned} ${t('kcal')}</div></div><div class="stat"><div class="stat__label">${t('minutes')}</div><div class="stat__value">${ws.reduce((a, w) => a + (w.minutes || 0), 0)}</div></div><div class="stat"><div class="stat__label">${t('workouts')}</div><div class="stat__value">${ws.length}</div></div></div>
      <label class="switch"><span>${t('addBack')}</span><input type="checkbox" id="addback" ${db.settings.addBurned ? 'checked' : ''}></label></div>
    <form class="card" id="wform"><h3 class="card__title">${t('addWorkout')}</h3>
      <div class="row row--3"><div class="field"><label for="wt">${t('type')}</label><select class="select" id="wt">${Object.keys(MET).map(k => `<option value="${k}">${t(k)}</option>`).join('')}</select></div><div class="field"><label for="wm">${t('minutes')}</label><input class="input" id="wm" type="number" inputmode="numeric" min="1" value="30"></div><div class="field"><label for="wk">${t('kcalBurned')}</label><input class="input" id="wk" type="number" inputmode="numeric" min="0"></div></div>
      <button class="btn btn--block" type="submit">+ ${t('add')}</button></form>
    <div class="card">${ws.length ? ws.map(w => `<div class="entry" style="cursor:default"><div class="entry__main"><div class="entry__name">${t(w.type)}</div><div class="entry__sub">${w.minutes || '-'} ${t('minutes')}</div></div><div class="entry__kcal">${w.kcal}</div><button class="iconbtn" data-del="${w.id}" aria-label="${t('delete')}">🗑</button></div>`).join('') : `<div class="meal__empty">${t('noWorkouts')}</div>`}</div>`);
  const est = () => { const kg = db.profile?.weight || 70; $('#wk').value = Math.round(MET[$('#wt').value] * kg * (+$('#wm').value || 0) / 60); }; est(); $('#wt').onchange = est; $('#wm').oninput = est;
  $('#addback').onchange = e => { db.settings.addBurned = e.target.checked; save(); };
  $('#wform').onsubmit = e => { e.preventDefault(); db.workouts.push({ id: uid(), date, type: $('#wt').value, minutes: +$('#wm').value || 0, kcal: +$('#wk').value || 0, createdAt: Date.now() }); save(); render(); };
  $$('[data-del]').forEach(b => b.onclick = () => { db.workouts = db.workouts.filter(w => w.id !== b.dataset.del); save(); render(); });
});

/* ---------- S06 weight ---------- */
route(/^\/weight$/, () => {
  const dates = Object.keys(db.weights).sort(); const vals = dates.map(d => db.weights[d]); const latest = vals.at(-1); const first = vals[0];
  const last7 = dates.filter(d => d >= addDays(localDate(), -7)).map(d => db.weights[d]); const avg7 = last7.length ? last7.reduce((a, b) => a + b, 0) / last7.length : null;
  let chart = '';
  if (dates.length >= 2) { const pts = dates.slice(-30).map(d => db.weights[d]); const min = Math.min(...pts) - 1, max = Math.max(...pts) + 1; const W = 320, H = 150, px = i => 10 + i * (W - 20) / (pts.length - 1), py = v => 10 + (H - 30) * (1 - (v - min) / (max - min)); chart = `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${t('weight')}"><line x1="10" y1="${H - 20}" x2="${W - 10}" y2="${H - 20}"/><path d="${pts.map((v, i) => (i ? 'L' : 'M') + px(i) + ' ' + py(v)).join(' ')}"/>${pts.map((v, i) => `<circle cx="${px(i)}" cy="${py(v)}" r="3"/>`).join('')}<text x="10" y="${H - 5}">${dates.slice(-30)[0].slice(5)}</text><text x="${W - 50}" y="${H - 5}">${dates.at(-1).slice(5)}</text><text x="${W - 40}" y="${py(pts.at(-1)) - 8}">${pts.at(-1)}</text></svg>`; }
  page(t('weight'), `
    <form class="card" id="wf"><h3 class="card__title">${t('weightIn')}</h3><div style="display:flex;gap:8px"><input class="input" id="kg" type="number" inputmode="decimal" step="0.1" min="25" max="300" required value="${db.weights[localDate()] || ''}" placeholder="${latest || 70}" aria-label="${t('kg')}"><button class="btn" type="submit">${t('save')}</button></div><p class="hint" style="margin-top:6px">${t('privateNote')}</p></form>
    ${dates.length ? `<div class="stats"><div class="stat"><div class="stat__label">${t('latest')}</div><div class="stat__value">${latest} ${t('kg')}</div></div><div class="stat"><div class="stat__label">${t('since')}</div><div class="stat__value" style="color:${latest - first <= 0 ? 'var(--success)' : 'var(--warning)'}">${latest - first > 0 ? '+' : ''}${r1(latest - first)}</div></div><div class="stat"><div class="stat__label">${t('last7')}</div><div class="stat__value">${avg7 ? r1(avg7) : '-'}</div></div></div>
    ${chart ? `<div class="card">${chart}</div>` : ''}
    <div class="card">${dates.slice().reverse().slice(0, 30).map(d => `<div class="entry" style="cursor:default"><div class="entry__main"><div class="entry__name">${fmtDate(d)}</div><div class="entry__sub">${d}</div></div><div class="entry__kcal">${db.weights[d]} ${t('kg')}</div><button class="iconbtn" data-del="${d}" aria-label="${t('delete')}">🗑</button></div>`).join('')}</div>`
    : `<div class="empty"><div class="empty__icon">⚖️</div><p>${t('noWeights')}</p></div>`}`);
  $('#wf').onsubmit = e => { e.preventDefault(); const v = +$('#kg').value; if (!v) return; db.weights[localDate()] = v; if (db.profile) db.profile.weight = v; save(); render(); toast(t('settingsSaved')); };
  $$('[data-del]').forEach(b => b.onclick = () => { delete db.weights[b.dataset.del]; save(); render(); });
});

/* ---------- S07 history ---------- */
route(/^\/history$/, () => {
  const days = [...new Set(db.entries.map(e => e.date))].sort().reverse();
  let streak = 0; for (let d = localDate(); db.entries.some(e => e.date === d); d = addDays(d, -1)) streak++;
  const week = days.filter(d => d >= addDays(localDate(), -6)); const avg = week.length ? week.reduce((a, d) => a + totals(d).kcal, 0) / week.length : 0;
  page(t('history'), days.length ? `
    <div class="stats"><div class="stat"><div class="stat__label">${t('streak')}</div><div class="stat__value">${streak}</div></div><div class="stat"><div class="stat__label">${t('avg')}</div><div class="stat__value">${r0(avg)}</div></div><div class="stat"><div class="stat__label">${t('budget')}</div><div class="stat__value">${db.profile.kcal}</div></div></div>
    <div class="list">${days.slice(0, 60).map(d => { const s = totals(d); const cls = s.kcal === 0 ? 'none' : s.remaining >= 0 ? 'ok' : 'over'; return `<a class="item" href="#/today/${d}"><div class="item__main"><div class="item__title">${fmtDate(d)}</div><div class="item__sub">${d} · ${t('protein')} ${r0(s.protein)} · ${t('water')} ${db.water[d] || 0}</div></div><div style="text-align:end"><div class="item__amt">${r0(s.kcal)} / ${s.budget}</div><span class="badge badge--${cls}">${cls === 'ok' ? t('under') : cls === 'over' ? t('overB') : t('empty')}</span></div></a>`; }).join('')}</div>`
    : `<div class="empty"><div class="empty__icon">📅</div><p>${t('noHistory')}</p><a class="btn" href="#/log" style="margin-top:16px">+ ${t('log')}</a></div>`);
});

/* ---------- S08 settings ---------- */
route(/^\/settings$/, () => {
  const p = db.profile, mt = macroTargets();
  page(t('settings'), `
    <form class="card" id="pf"><h3 class="card__title">${t('profile')}</h3>
      <div class="field"><label>${t('goal')}</label><div class="goal" id="goal">${['lose', 'maintain', 'learn'].map(g => `<button type="button" data-g="${g}" class="${p.goal === g ? 'is-active' : ''}">${t(g)}</button>`).join('')}</div></div>
      <div class="row row--3"><div class="field"><label for="age">${t('age')}</label><input class="input" id="age" type="number" value="${p.age || ''}"></div><div class="field"><label for="hgt">${t('height')}</label><input class="input" id="hgt" type="number" value="${p.height || ''}"></div><div class="field"><label for="wgt">${t('weightKg')}</label><input class="input" id="wgt" type="number" step="0.1" value="${p.weight || ''}"></div></div>
      <div class="row row--2"><div class="field"><label for="sex">${t('sex')}</label><select class="select" id="sex"><option value="m" ${p.sex === 'm' ? 'selected' : ''}>${t('m')}</option><option value="f" ${p.sex === 'f' ? 'selected' : ''}>${t('f')}</option></select></div><div class="field"><label for="act">${t('activity')}</label><select class="select" id="act">${['low', 'mid', 'high'].map(a => `<option value="${a}" ${p.activity === a ? 'selected' : ''}>${t(a)}</option>`).join('')}</select></div></div>
      <div class="field"><label for="kcal">${t('dailyBudget')}</label><div style="display:flex;gap:8px"><input class="input" id="kcal" type="number" min="800" max="6000" step="10" value="${p.kcal}"><button class="btn btn--soft" type="button" id="calc">${t('calc')}</button></div><p class="hint">${t('macroTargets')} (${t('auto')}): ${t('protein')} ${mt.protein} · ${t('carbs')} ${mt.carbs} · ${t('fat')} ${mt.fat} ${t('g')}</p></div>
      <div class="row row--2"><div class="field"><label for="wg">${t('waterGoal')}</label><input class="input" id="wg" type="number" min="1" max="20" value="${db.settings.waterGoal}"></div><div class="field"><label for="lang">${t('lang')}</label><select class="select" id="lang"><option value="ar" ${db.settings.lang === 'ar' ? 'selected' : ''}>العربية</option><option value="en" ${db.settings.lang === 'en' ? 'selected' : ''}>English</option></select></div></div>
      <label class="switch"><span>${t('addBack')}</span><input type="checkbox" id="addback" ${db.settings.addBurned ? 'checked' : ''}></label>
      <button class="btn btn--block" type="submit">${t('save')}</button></form>
    <div class="card"><div class="menu"><button class="btn btn--soft" id="backup" type="button">⬇ ${t('backup')}</button><label class="btn btn--soft" for="restore">⬆ ${t('restore')}</label><input type="file" id="restore" accept="application/json,.json" hidden><button class="btn btn--danger" id="wipe" type="button">${t('wipe')}</button></div>
    <p class="hint" style="margin-top:12px">${t('about')} ${P.foods.length} ${t('foods')}. <a href="about.html">${t('aboutLink')}</a> · <a href="privacy.html">${t('privacy')}</a></p></div>`);
  let goal = p.goal; $('#goal').onclick = e => { const b = e.target.closest('[data-g]'); if (!b) return; goal = b.dataset.g; $$('#goal button').forEach(x => x.classList.toggle('is-active', x === b)); };
  const read = () => ({ ...p, goal, sex: $('#sex').value, age: +$('#age').value || null, height: +$('#hgt').value || null, weight: +$('#wgt').value || null, activity: $('#act').value });
  $('#calc').onclick = () => { const k = bmr(read()); if (k) $('#kcal').value = k; };
  $('#pf').onsubmit = e => { e.preventDefault(); db.profile = { ...read(), kcal: +$('#kcal').value || p.kcal }; db.settings.waterGoal = +$('#wg').value || 8; db.settings.lang = $('#lang').value; db.settings.addBurned = $('#addback').checked; save(); applyLang(); toast(t('settingsSaved')); render(); };
  $('#backup').onclick = () => { const blob = new Blob([JSON.stringify(db, null, 1)], { type: 'application/json' }); const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `luqma-backup-${localDate()}.json`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); };
  $('#restore').onchange = e => { const f = e.target.files[0]; if (!f) return; const r = new FileReader(); r.onload = () => { try { const d = JSON.parse(r.result); if (!Array.isArray(d.entries)) throw 0; confirmBox(t('restore') + '؟', () => { try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (x) {} db = load(); applyLang(); toast(t('restored')); render(); }); } catch (x) { toast(t('badFile')); } }; r.readAsText(f); };
  $('#wipe').onclick = () => confirmBox(t('wipeQ'), () => { try { localStorage.removeItem(KEY); } catch (x) {} db = load(); applyLang(); navigate('/welcome'); });
});

if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
applyLang(); render();
})();
