import {test,expect} from '@playwright/test';
import {commands,fixture,origin} from './local-fixture.ts';
test.afterEach(async({page},testInfo)=>{
 if(testInfo.status===testInfo.expectedStatus)return;
 for(const frame of page.frames()){
  if(new URL(frame.url()).origin!==origin)continue;
  console.log('Browser failure diagnostics',await frame.evaluate(()=>{
   const state=window as unknown as {messages:unknown[];violations:string[];macAnalyticsConfig:unknown;macAnalyticsLayer:unknown[]};
   return {url:location.href,ready:document.readyState,messages:state.messages,violations:state.violations,config:state.macAnalyticsConfig,queued:state.macAnalyticsLayer?.length};
  }));
 }
});
for(const language of ['es','en'] as const){
 test(`${language}: first visit leaves the main contact action visible on small phones`,async({page})=>{
  await fixture(page);
  await page.goto(origin+(language==='en'?'/en/':'/'));
  await page.evaluate(async()=>{await document.fonts.ready;});
  for(const [width,height] of [[320,640],[375,667],[390,844]] as const){
   await page.setViewportSize({width,height});
   const action=await page.locator('.hero a[href="#contact"]').boundingBox();
   const panel=await page.locator('.consent-panel').boundingBox();
   expect(action!.y+action!.height).toBeLessThanOrEqual(panel!.y);
  }
 });
 test(`${language}: mobile form, consent, failed delivery and a single accepted lead`,async({page},testInfo)=>{
  const f=await fixture(page);
  await page.goto(origin+(language==='en'?'/en/':'/')+'?private=never-track');
  await expect(page.locator('html')).toHaveAttribute('lang',language);
  await expect(page.locator('.consent-panel')).toBeVisible();
  const box=await page.locator('.consent-panel').boundingBox();
  expect(box!.x).toBeGreaterThanOrEqual(0);expect(box!.x+box!.width).toBeLessThanOrEqual(page.viewportSize()!.width);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
  expect(page.frames().some(frame=>frame.url().includes('/analytics.html'))).toBe(false);
  await page.locator('[data-consent="denied"]').tap();
  await page.locator('button[type="submit"]').tap();
  await expect(page.locator('[name="name"]')).toHaveAttribute('aria-invalid','true');
  expect(f.posts).toHaveLength(0);
  await page.locator('[name="name"]').fill('Private Test Name');
  await page.locator('[name="email"]').fill('private@example.test');
  await page.locator('[name="message"]').fill('Private message that must stay out of analytics.');
  await page.locator('[data-analytics-preferences]').tap();
  await page.locator('[data-consent="granted"]').tap();
  await expect.poll(async()=>(await commands(page)).filter(c=>c[0]==='event'&&c[1]==='page_view').length).toBe(1);
  await page.locator('button[type="submit"]').tap();
  await expect(page.locator('.send-feedback')).toContainText(language==='es'?'No pudimos':'could not');
  expect((await commands(page)).filter(c=>c[1]==='generate_lead')).toHaveLength(0);
  await expect(page.locator('[name="message"]')).not.toHaveValue('');
  f.accept();await page.locator('button[type="submit"]').tap();
  await expect(page.locator('.send-feedback')).toContainText(language==='es'?'Gracias':'Thank you');
  await expect.poll(async()=>(await commands(page)).filter(c=>c[1]==='generate_lead').length).toBe(1);
  const data=JSON.stringify(await commands(page));
  expect(data).not.toMatch(/Private|private@example|never-track|local-test-token/);
  expect(f.posts).toHaveLength(2);
  await page.locator('[data-analytics-preferences]').tap();await page.locator('[data-consent="denied"]').tap();
  await expect(page.locator('iframe[src="/analytics.html"]')).toHaveCount(0);
  expect(await page.evaluate(()=>(window as unknown as {violations:string[]}).violations)).toEqual([]);
  expect(f.unexpected).toEqual([]);expect(f.errors).toEqual([]);
  // WebKit's screenshot helper injects a style; capture only after CSP assertions.
  await page.goto(origin+(language==='en'?'/en/':'/'));
  await page.evaluate(async()=>{await document.fonts.ready;});
  const viewport=page.viewportSize()!;
  await page.locator('.hero').screenshot({path:testInfo.outputPath('mobile-hero.png')});
  await page.setViewportSize({width:320,height:viewport.height});
  await page.locator('.hero').screenshot({path:testInfo.outputPath('narrow-mobile-hero.png')});
  if(language==='es'&&testInfo.project.name==='android-chromium'){
   await page.setViewportSize({width:1280,height:900});
   await page.locator('.hero').screenshot({path:testInfo.outputPath('wide-hero.png')});
  }
  await page.setViewportSize(viewport);
 });
}
