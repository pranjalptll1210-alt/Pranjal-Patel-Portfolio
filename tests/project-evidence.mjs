import { chromium } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
const browser = await chromium.launch({ executablePath: '/usr/bin/chromium', args: ['--no-sandbox'] });
const context = await browser.newContext();
const page = await context.newPage();
const errors = [];
page.on('pageerror', e => errors.push(e.message));
await mkdir('test-results', { recursive: true });
for (const [slug, count, pdfs] of [['baketrack', 8, 2], ['njit-campus-needs', 2, 1]]) {
  await page.goto(`http://127.0.0.1:3000/projects/${slug}.html`);
  await page.waitForFunction(n => document.querySelectorAll('.evidence-expand').length === n, count);
  assert.equal(await page.getByRole('button', { name: /View .* presentation excerpt/ }).count(), pdfs);
  for (const img of await page.locator('.evidence-expand img').all()) assert.ok(await img.evaluate(i => i.complete && i.naturalWidth > 0));
  for (const width of [390, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    await page.screenshot({ path: `test-results/${slug}-${width}.png`, fullPage: true });
  }
  const trigger = page.locator('.evidence-expand').first();
  await trigger.click();
  assert.equal(await page.getByRole('dialog').count(), 1);
  assert.deepEqual((await new AxeBuilder({ page }).analyze()).violations, []);
  await page.keyboard.press('Escape');
  assert.ok(await trigger.evaluate(e => e === document.activeElement));
  for (const button of await page.getByRole('button', { name: /View .* presentation excerpt/ }).all()) {
    await button.click();
    const modal = page.getByRole('dialog');
    assert.equal(await modal.locator('iframe[title]').count(), 1);
    await page.screenshot({ path: `test-results/${slug}-pdf-viewer.png` });
    const href = await modal.getByRole('link', { name: /Open PDF/ }).getAttribute('href');
    const response = await page.request.get(href);
    assert.ok(response.ok());
    assert.ok((await response.body()).subarray(0, 4).toString() === '%PDF');
    assert.deepEqual((await new AxeBuilder({ page }).analyze()).violations, []);
    await modal.getByRole('button', { name: 'Close evidence viewer' }).click();
    assert.ok(await button.evaluate(e => e === document.activeElement));
  }
  assert.deepEqual((await new AxeBuilder({ page }).analyze()).violations, []);
}
await page.goto('http://127.0.0.1:3000');
assert.equal(await page.locator('a[href*="uniwell"]').count(), 0);
assert.equal(await page.locator('.project').count(), 5);
await page.screenshot({ path: 'test-results/evidence-home.png', fullPage: true });
assert.deepEqual(errors, []);
await browser.close();
console.log('PASS: actual evidence, PDF fallback links, image/PDF dialogs, keyboard focus, axe and mobile layouts.');
