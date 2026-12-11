import { chromium } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import assert from 'node:assert/strict';
const browser=await chromium.launch({executablePath:'/usr/bin/chromium',args:['--no-sandbox']});
const context=await browser.newContext();const page=await context.newPage();
const errors=[];page.on('pageerror',e=>errors.push(e.message));
for(const [slug,images] of [['it-asset-tracker',1],['offhour',3],['thrill-pass',3]]) {
 await page.goto(`http://127.0.0.1:3000/projects/${slug}.html`);
 await page.waitForFunction(n=>document.querySelectorAll('.evidence-expand').length===n,images);
 assert.equal(await page.getByRole('link',{name:'GitHub repository'}).count(),1);
 for(const img of await page.locator('.evidence-expand img').all())assert.ok(await img.evaluate(i=>i.complete&&i.naturalWidth>0));
 for(const theme of ['default','chrome','creative','graphic']){
  await page.evaluate(t=>document.documentElement.dataset.theme=t,theme);
  for(const width of [390,1440]){
   await page.setViewportSize({width,height:1000});
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
   assert.deepEqual((await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze()).violations,[]);
   if(theme==='default')await page.screenshot({path:`test-results/${slug}-integrated-${width}.png`,fullPage:true});
  }
 }
 const image=page.locator('.evidence-expand').first();await image.click();await page.keyboard.press('Escape');assert.ok(await image.evaluate(e=>e===document.activeElement));
}
assert.deepEqual(errors,[]);await browser.close();console.log('PASS: three verified-source case studies, actual images, repository links, all theme contrast, responsive layouts and image focus restoration.');
