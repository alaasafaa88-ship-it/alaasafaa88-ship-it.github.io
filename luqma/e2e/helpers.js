const { expect } = require('@playwright/test');
const AxeBuilder = require('@axe-core/playwright').default;

function guard(page, errors) {
  page.on('console', m => { if (m.type() === 'error') errors.push('console: ' + m.text()); });
  page.on('pageerror', e => errors.push('pageerror: ' + e.message));
  page.on('response', r => { if (r.status() >= 500) errors.push(`${r.status()} ${r.url()}`); });
}

async function onboard(page, { goal = 'lose', sex = 'm', age = '30', height = '175', weight = '85' } = {}) {
  await page.goto('');
  await page.getByRole('button', { name: /أنزل وزني|أثبّت وزني|أعرف أكلي/ }).first().waitFor();
  await page.locator(`[data-g="${goal}"]`).click();
  await page.locator(`[data-s="${sex}"]`).click();
  await page.getByLabel('العمر').fill(age);
  await page.getByLabel('الطول (سم)').fill(height);
  await page.getByLabel('الوزن (كجم)').fill(weight);
  await page.getByRole('button', { name: 'ابدأ' }).click();
  await expect(page).toHaveURL(/#\/today/);
}

async function logText(page, text) {
  await page.goto('#/log');
  const box = page.getByLabel(/اكتب ما أكلت/);
  await box.fill(text);
  await page.getByRole('button', { name: 'احسب' }).click();
}

async function axe(page) {
  const res = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();
  return res.violations.map(v => `${v.id}: ${v.nodes.length} node(s) — ${v.nodes[0].target.join(' ')}`);
}

module.exports = { guard, onboard, logText, axe, expect };
