const { test } = require('@playwright/test');
const { guard, onboard, logText, axe, expect } = require('./helpers');

test.describe('F02–F06', () => {
  let errors;
  test.beforeEach(async ({ page }) => { errors = []; guard(page, errors); await onboard(page); });
  test.afterEach(() => expect(errors).toEqual([]));

  test('F02-H1 exact calories from the label replace the estimate', async ({ page }) => {
    await logText(page, 'بيضة');
    await page.getByRole('button', { name: /سجّل/ }).click();
    await page.locator('.entry').first().click();
    await page.locator('#ek').fill('83');
    await page.locator('#ef button[type=submit]').click();
    await expect(page.locator('.entry__kcal').first()).toHaveText('83');
    await expect(page.locator('.ring__num')).toContainText(String(2110 - 83));
  });

  test('F02-H2 move an item to another meal and delete with undo', async ({ page }) => {
    await logText(page, 'تفاحة');
    await page.getByRole('button', { name: /سجّل/ }).click();
    await page.locator('.entry').first().click();
    await page.locator('#em').selectOption('dinner');
    await page.locator('#ef button[type=submit]').click();
    await expect(page.locator('.meal').nth(2).locator('.entry')).toHaveCount(1);
    await page.locator('.entry').first().click();
    await page.locator('#ed').click();
    await expect(page.locator('.entry')).toHaveCount(0);
    await page.locator('#toast button').click();
    await expect(page.locator('.entry')).toHaveCount(1);
  });

  test('F03-H1 water cups and a workout that adds back calories', async ({ page }) => {
    await page.locator('#wplus').click();
    await page.locator('#wplus').click();
    await expect(page.locator('.water .hint')).toContainText('2 / 8');
    await page.locator('#wminus').click();
    await expect(page.locator('.water .hint')).toContainText('1 / 8');
    await page.goto('#/move');
    await page.locator('#wm').fill('30');
    const est = Number(await page.locator('#wk').inputValue());
    expect(est).toBeGreaterThan(50);
    await page.locator('#wform button[type=submit]').click();
    await page.locator('#addback').check();
    await page.goto('#/today');
    await expect(page.locator('.kv')).toContainText(String(2110 + est));
    expect(await axe(page)).toEqual([]);
  });

  test('F04-H1 weight check-ins draw a trend', async ({ page }) => {
    await page.goto('#/weight');
    await page.locator('#kg').fill('84.5');
    await page.locator('#wf button[type=submit]').click();
    await expect(page.locator('.entry')).toHaveCount(1);
    await page.evaluate(() => { const d = JSON.parse(localStorage.getItem('luqma.v1')); d.weights['2026-11-20'] = 86; localStorage.setItem('luqma.v1', JSON.stringify(d)); });
    await page.reload();
    await expect(page.locator('.chart')).toHaveCount(1);
    await expect(page.locator('.entry')).toHaveCount(2);
    expect(await axe(page)).toEqual([]);
  });

  test('F05-H1 saved meal logged in one tap', async ({ page }) => {
    await logText(page, 'بيضتين وخبز');
    await page.locator('#saveas').click();
    await page.locator('#sf button[type=submit]').click();
    await page.getByRole('button', { name: /سجّل/ }).click();
    await page.goto('#/log');
    await page.locator('#savedbtn').click();
    await page.locator('#modalbody [data-s]').first().click();
    await expect(page.locator('.pend')).toHaveCount(2);
    expect(await axe(page)).toEqual([]);
  });

  test('F06-H1 history lists the day and opens it', async ({ page }) => {
    await logText(page, 'تفاحة');
    await page.getByRole('button', { name: /سجّل/ }).click();
    await page.goto('#/history');
    await expect(page.locator('.item')).toHaveCount(1);
    await page.locator('.item').first().click();
    await expect(page).toHaveURL(/#\/today\/\d{4}-\d{2}-\d{2}/);
    await expect(page.locator('.entry')).toHaveCount(1);
    expect(await axe(page)).toEqual([]);
  });

  test('F06-E1 a meal logged near midnight stays on the local day', async ({ page }) => {
    await page.clock.setFixedTime(new Date(2026, 11, 4, 23, 30));
    await page.reload();
    await logText(page, 'تفاحة');
    await page.getByRole('button', { name: /سجّل/ }).click();
    const dates = await page.evaluate(() => JSON.parse(localStorage.getItem('luqma.v1')).entries.map(e => e.date));
    expect(dates).toEqual(['2026-12-04']);
  });

  test('S08 language switch and refresh keep data', async ({ page }) => {
    await logText(page, 'تفاحة');
    await page.getByRole('button', { name: /سجّل/ }).click();
    await page.goto('#/settings');
    await page.locator('#lang').selectOption('en');
    await page.locator('#pf button[type=submit]').click();
    await expect(page.locator('html')).toHaveAttribute('dir', 'ltr');
    await page.reload();
    await expect(page.locator('#pagetitle')).toHaveText('Settings');
    await page.goto('#/today');
    await expect(page.locator('.entry')).toHaveCount(1);
    expect(await axe(page)).toEqual([]);
  });

  test('S00 welcome and S02 log pass the accessibility scan', async ({ page }) => {
    await page.goto('#/log');
    expect(await axe(page)).toEqual([]);
    await page.goto('#/settings');
    await page.locator('#wipe').click();
    await page.locator('#cy').click();
    await expect(page).toHaveURL(/#\/welcome/);
    expect(await axe(page)).toEqual([]);
  });
});
