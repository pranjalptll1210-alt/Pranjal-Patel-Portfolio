// Read-only verification against unchanged local source clones served on 3101/3102.
import { chromium } from '@playwright/test';
import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
const b=await chromium.launch({executablePath:'/usr/bin/chromium',args:['--no-sandbox']});
const c=await b.newContext({reducedMotion:'reduce'});const p=await c.newPage();
const report=[];
for(const slug of ['offhour','thrill-pass']) await mkdir(`assets/projects/${slug}`,{recursive:true});
for(const [slug,url] of [['offhour','http://127.0.0.1:3101/'],['thrill-pass','http://127.0.0.1:3102/build-b/']]) {
 for(const [device,width,height] of [['desktop',1440,1000],['mobile',390,844]]) {
  await p.setViewportSize({width,height});await p.goto(url);await p.evaluate(()=>document.fonts.ready);
  await p.screenshot({path:`assets/projects/${slug}/${device}.png`});
  assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 }
 report.push(`${slug}: actual source rendered at 1440×1000 and 390×844 without horizontal overflow.`);
}
for(const version of ['a','b']) {
 await p.setViewportSize({width:1440,height:1000});await p.goto(`http://127.0.0.1:3101/build-${version}.html`);
 await p.locator('#product-form button[type=submit]').click();assert.ok(await p.locator('#size-error').isVisible());
 await p.locator('input[name=size][value=M]').check();await p.locator('#quantity').fill('2');await p.locator('#product-form button[type=submit]').click();
 await p.locator('#customer-name').fill('Demo Customer');await p.locator('#place-order').click();assert.match(await p.locator('#order-history').innerText(),/56.00/);
 await p.reload();assert.match(await p.locator('#order-history').innerText(),/56.00/);
 if(version==='b') {await p.locator('#demo-bag').scrollIntoViewIfNeeded();await p.screenshot({path:'assets/projects/offhour/demo-order.png'});}
 report.push(`OFFHOUR Build ${version.toUpperCase()}: missing-size feedback, M × 2 = $56, demo order and same-browser reload persistence passed.`);
}
await p.goto('http://127.0.0.1:3102/');await p.getByRole('button',{name:'Adventure',exact:true}).click();await p.getByRole('button',{name:'View ATV Details'}).click();await p.getByRole('button',{name:'Submit Demo Booking Request'}).click();await p.reload();await p.getByRole('button',{name:'Check Saved Request'}).click();assert.match(await p.locator('body').innerText(),/Pine Ridge/);
report.push('Thrill Pass category prototype at repository root: details, demo request and reload retrieval passed. Documented /build-a/ path is absent from inspected source.');
await p.goto('http://127.0.0.1:3102/build-b/');await p.getByRole('button',{name:'Search',exact:true}).click();assert.match(await p.locator('#result').innerText(),/enter a location/);await p.locator('#location').fill('Sussex County, NJ');await p.getByRole('button',{name:'Search',exact:true}).click();await p.getByRole('button',{name:'View Activity Details'}).click();await p.getByRole('button',{name:'Submit Demo Booking Request'}).click();await p.reload();assert.match(await p.locator('#confirmation').innerText(),/Previously saved demo request/);await p.screenshot({path:'assets/projects/thrill-pass/saved-request.png'});
report.push('Thrill Pass Build B: empty-search feedback, Sussex result, details, demo request and reload persistence passed.');
await mkdir('test-results',{recursive:true});await writeFile('test-results/source-verification.json',JSON.stringify(report,null,2));console.log(report.join('\n'));await b.close();
