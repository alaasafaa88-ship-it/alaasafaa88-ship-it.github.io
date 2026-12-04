const { test } = require('@playwright/test');
const { guard, onboard, logText, axe, expect } = require('./helpers');

test.describe('F01 log a meal in words', () => {
  let errors;
  test.beforeEach(async ({ page }) => { errors = []; guard(page, errors); await onboard(page); });
  test.afterEach(() => expect(errors).toEqual([]));

  test('F01-H1 two eggs and bread → items, totals, today updated', async ({ page }) => {
    await logText(page, 'بيضتين وخبز');
    const pend = page.locator('.pend');
    await expect(pend).toHaveCount(2);
    await expect(pend.first()).toContainText('بيض');
    await expect(page.locator('.total')).toContainText('403');
    await page.getByRole('button', { name: /سجّل 2 عناصر/ }).click();
    await expect(page).toHaveURL(/#\/today/);
    await expect(page.locator('.ring__num')).toContainText(String(2110 - 403));
    await expect(page.locator('.entry')).toHaveCount(2);
    expect(await axe(page)).toEqual([]);
  });

  test('F01-E1 dialect spelling and quantity words', async ({ page }) => {
    await logText(page, 'نص صحن كبسه وحبتين تمر وكوبين لبن');
    const pend = page.locator('.pend');
    await expect(pend).toHaveCount(3);
    await expect(pend.nth(0)).toContainText('كبسة');
    await expect(pend.nth(0).locator('[data-k=grams]')).toHaveValue('175');
    await expect(pend.nth(1).locator('[data-k=grams]')).toHaveValue('16');
    await expect(pend.nth(2).locator('[data-k=grams]')).toHaveValue('480');
  });

  test('F01-E2 unknown food needs a manual calorie value', async ({ page }) => {
    await logText(page, 'طبق غريب جداً');
    await expect(page.locator('.pend--unknown')).toHaveCount(1);
    await page.locator('.pend--unknown [data-k=ukcal]').fill('250');
    await page.getByRole('button', { name: /سجّل/ }).click();
    await expect(page.locator('.entry')).toHaveCount(1);
    await expect(page.locator('.entry__kcal').first()).toHaveText('250');
  });

  test('F01-E3 a whole day in one message is split into meals', async ({ page }) => {
    await logText(page, 'الفطور بيضتين وخبز، الغداء صحن كبسة، العشاء كوب لبن وتمر');
    await expect(page.locator('.pend')).toHaveCount(5);
    await page.getByRole('button', { name: /سجّل/ }).click();
    const meals = page.locator('.meal');
    await expect(meals.nth(0).locator('.entry')).toHaveCount(2);
    await expect(meals.nth(1).locator('.entry')).toHaveCount(1);
    await expect(meals.nth(2).locator('.entry')).toHaveCount(2);
  });

  test('F01-E4 correction by words changes the last item', async ({ page }) => {
    await logText(page, 'صحن رز');
    await page.getByLabel(/اكتب ما أكلت/).fill('كانت 125 غرام');
    await page.getByRole('button', { name: 'احسب' }).click();
    await expect(page.locator('.pend [data-k=grams]').last()).toHaveValue('125');
    await page.getByLabel(/اكتب ما أكلت/).fill('خلها 300 سعرة');
    await page.getByRole('button', { name: 'احسب' }).click();
    await expect(page.locator('.pend [data-k=kcal]').last()).toHaveValue('300');
    await page.getByLabel(/اكتب ما أكلت/).fill('احذفها');
    await page.getByRole('button', { name: 'احسب' }).click();
    await expect(page.locator('.pend')).toHaveCount(0);
  });

  test('F01-E5 empty, very long and emoji input do not break the page', async ({ page }) => {
    await logText(page, '   ');
    await expect(page.locator('.pend')).toHaveCount(0);
    await logText(page, ('خبز و').repeat(200) + 'خبز');
    expect(await page.locator('.pend').count()).toBeGreaterThan(0);
    await logText(page, '🍕 بيتزا 🍕');
    await expect(page.locator('.pend').last()).toContainText('بيتزا');
  });

  test('F01-E6 mixed Arabic and English food names', async ({ page }) => {
    await logText(page, 'banana و كوب حليب');
    await expect(page.locator('.pend')).toHaveCount(2);
    await expect(page.locator('.pend').first()).toContainText('موز');
  });

  test('F01-E7 double submit of the pending list logs it once', async ({ page }) => {
    await logText(page, 'تفاحة');
    await page.evaluate(() => { const b = document.querySelector('#confirm'); b.click(); b.click(); });
    await expect(page).toHaveURL(/#\/today/);
    await expect(page.locator('.entry')).toHaveCount(1);
  });

  test('F01-E8 Enter submits, keyboard only', async ({ page }) => {
    await page.goto('#/log');
    await page.getByLabel(/اكتب ما أكلت/).fill('موزة');
    await page.keyboard.press('Enter');
    await expect(page.locator('.pend')).toHaveCount(1);
  });
});
