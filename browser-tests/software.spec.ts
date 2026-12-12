import {test,expect,devices} from '@playwright/test';
import {commands,fixture,origin} from './local-fixture.ts';

const paths={es:'/desarrollo-de-software/',en:'/en/software-development/'};
const names={es:'Software a medida para tu negocio',en:'Custom software for your business'};

for(const language of ['es','en'] as const){
 test(language+': direct entry, refresh, keyboard navigation and responsive layout',async({page},info)=>{
  const f=await fixture(page);
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.goto(origin+paths[language]);
  await expect(page.locator('h1')).toHaveText(names[language]);
  await page.reload();
  await expect(page.locator('[name="topic"]')).toHaveValue('build');
  await page.locator('[data-consent="denied"]').click();
  expect(await page.context().cookies()).toEqual([]);
  await page.locator('.menu-toggle').focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('#site-nav')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.locator('.menu-toggle')).toHaveAttribute('aria-expanded','false');
  await expect(page.locator('.menu-toggle')).toBeFocused();
  await page.locator('.hero a[href="#solutions"]').click();
  await expect(page).toHaveURL(origin+paths[language]+'#solutions');
  await page.locator('#contact textarea').focus();
  await expect(page.locator('.mobile-contact')).toBeHidden();
  const faq=page.locator('#faq');
  await expect(faq.locator('summary, h3, dt, h4').first()).toBeVisible();
  expect(f.unexpected).toEqual([]);expect(f.errors).toEqual([]);
  expect(await page.evaluate(()=>(window as unknown as {violations:string[]}).violations)).toEqual([]);
  await page.evaluate(()=>document.fonts.ready);
  await page.evaluate(()=>window.scrollTo({top:0,behavior:'instant'}));
  await page.screenshot({path:info.outputPath('software-mobile-'+language+'.png')});
  await page.setViewportSize({width:320,height:740});
  await expect.poll(()=>page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
  const cta=page.locator('.hero a[href="#contact"]');
  const primary=(await cta.boundingBox())!,secondary=(await page.locator('.hero a[href="#solutions"]').boundingBox())!;
  expect(primary.height).toBeGreaterThanOrEqual(44);
  const groupWidth=await cta.evaluate(a=>a.parentElement!.getBoundingClientRect().width);
  expect(Math.abs(primary.width-groupWidth)).toBeLessThan(2);
  expect(secondary.y).toBeGreaterThanOrEqual(primary.y+primary.height-1);
  await page.screenshot({path:info.outputPath('software-320-'+language+'.png')});
 });
}

test('software locale switch keeps the draft, explicit topic choice, hash and home navigation history',async({page})=>{
 const f=await fixture(page);
 await page.goto(origin+paths.es+'index.html?lang=en#contact');
 await expect(page).toHaveURL(origin+paths.en+'#contact');
 await page.locator('[data-consent="denied"]').click();
 const message=page.locator('textarea[name="message"]'),topic=page.locator('[name="topic"]');
 await message.fill('Private draft saved in this tab');
 await page.locator('.hero [data-service="build"]').click();
 await expect(topic).toHaveValue('build');
 await expect(message).toHaveValue('Private draft saved in this tab');
 const details=page.locator('.optional-details');
 await details.locator('summary').click();
 await page.locator('[data-lang="es"]').click();
 await expect(page).toHaveURL(origin+paths.es+'#contact');
 await expect(details).not.toHaveAttribute('open','');
 await expect(page.locator('#contact')).toBeFocused();
 await expect(page.locator('#contact-title')).toBeInViewport();
 await details.locator('summary').click();
 await topic.selectOption('architecture');
 await page.locator('[data-lang="en"]').click();
 await expect(topic).toHaveValue('architecture');
 await topic.selectOption('');
 await page.locator('[data-lang="es"]').click();
 await expect(topic).toHaveValue('');
 await expect(message).toHaveValue('Private draft saved in this tab');
 await expect(page.locator('meta[property="og:url"]')).toHaveAttribute('content',origin+paths.es);
 await expect(page.locator('link[hreflang="en"]')).toHaveAttribute('href',origin+paths.en);
 await expect(page.locator('meta[property="og:locale"]')).toHaveAttribute('content','es_MX');
 await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content',origin+'/assets/social-es.png');
 await expect(page.locator('meta[property="og:image:alt"]')).toHaveAttribute('content',/.+/);
 expect(await page.evaluate(()=>JSON.stringify(localStorage))).not.toContain('Private draft');
 await page.locator('.brand').click();await expect(page).toHaveURL(origin+'/');
 await page.goBack();await expect(page).toHaveURL(origin+paths.es+'#contact');
 await expect(page.locator('h1')).toHaveText(names.es);
 await page.goForward();await expect(page).toHaveURL(origin+'/');
 expect(f.posts).toEqual([]);expect(f.unexpected).toEqual([]);
});

test('consent attributes only current software activity and an accepted mock inquiry',async({page})=>{
 const f=await fixture(page);
 await page.goto(origin+paths.es+'?gclid=private-id');
 expect(await commands(page)).toEqual([]);
 await page.locator('[data-consent="granted"]').click();
 const events=async(name:string)=>(await commands(page)).filter(c=>c[0]==='event'&&c[1]===name);
 await expect.poll(async()=>(await events('page_view')).length).toBe(1);
 expect((await events('page_view'))[0][2]).toMatchObject({page_location:origin+paths.es,page_title:'Desarrollo de software a medida en Chiapas | MAC Tecnología'});
 expect(await events('service_view')).toEqual([]);
 await page.reload();
 await expect.poll(async()=>(await events('service_view')).length).toBe(1);
 expect((await events('service_view'))[0][2]).toMatchObject({service:'build',page_location:origin+paths.es});
 await page.locator('[data-lang="en"]').click();
 await expect.poll(async()=>(await events('page_view')).length).toBe(2);
 expect((await events('language_change'))[0][2]).toMatchObject({page_location:origin+paths.en});
 expect((await events('service_view')).length).toBe(1);
 await page.locator('.hero a[href="#contact"]').click();
 await expect.poll(async()=>(await events('contact_open')).length).toBe(1);
 expect((await events('contact_open'))[0][2]).toMatchObject({page_location:origin+paths.en});
 await page.locator('[name="name"]').fill('Private Example');
 await page.locator('[name="email"]').fill('private@example.test');
 await page.locator('[name="message"]').fill('Private inquiry for the mocked endpoint.');
 await page.locator('[type=submit]').click();
 await expect(page.locator('.send-feedback')).toContainText('could not');
 expect(await events('generate_lead')).toEqual([]);
 f.accept();
 await page.locator('[type=submit]').click();
 await expect.poll(async()=>(await events('generate_lead')).length).toBe(1);
 expect((await events('generate_lead'))[0][2]).toMatchObject({page_location:origin+paths.en,page_title:'Custom software development in Chiapas | MAC Tecnología',page_referrer:''});
 expect(JSON.stringify(await commands(page))).not.toMatch(/Private|private-id|private@example|local-test-token/);
 expect(f.posts).toHaveLength(2);
 await page.locator('[data-analytics-preferences]').click();await page.locator('[data-consent="denied"]').click();
 await expect(page.locator('iframe[src="/analytics.html"]')).toHaveCount(0);
 expect(f.unexpected).toEqual([]);expect(f.errors).toEqual([]);
});

test.describe('desktop Chromium',()=>{
 test.use({viewport:{width:1440,height:1000},deviceScaleFactor:1,isMobile:false,hasTouch:false,userAgent:devices['Desktop Chrome'].userAgent});
 test('desktop keyboard entry, reflow at 200% and desktop evidence',async({page},info)=>{
  test.skip(info.project.name!=='android-chromium','Desktop screenshot and zoom pass use Chromium.');
  await fixture(page);
  expect(await page.evaluate(()=>navigator.maxTouchPoints)).toBe(0);
  await page.goto(origin+paths.en);
  await page.locator('[data-consent="denied"]').click();
  await page.reload();
  await page.keyboard.press('Tab');await expect(page.locator('.skip-link')).toBeFocused();
  await page.keyboard.press('Enter');await expect(page.locator('#main')).toBeFocused();
  await page.evaluate(()=>{document.documentElement.style.setProperty('zoom','2');});
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth)).toBe(true);
  await page.evaluate(()=>{document.documentElement.style.removeProperty('zoom');window.scrollTo(0,0);});
  await page.evaluate(()=>document.fonts.ready);
  await page.screenshot({path:info.outputPath('software-desktop-en.png')});
  await page.screenshot({fullPage:true,path:info.outputPath('software-full-desktop-en.png')});
 });
});

test.describe('static service navigation',()=>{
 test.use({javaScriptEnabled:false,viewport:{width:320,height:740}});
 for(const language of ['es','en'] as const){
  test(language+' service links work by keyboard without JavaScript',async({page})=>{
   await fixture(page);
   const other=language==='es'?'en':'es';
   const approach=(language==='es'?'/':'/en/')+'#approach';
   const destinations=[
    {selector:'[data-lang="'+other+'"]',href:paths[other]},
    {selector:'#site-nav a[href="'+approach+'"]',href:approach}
   ];
   for(const {selector,href} of destinations){
    await page.goto(origin+paths[language]);
    const link=page.locator(selector);
    await expect(link).toBeVisible();
    for(let n=0;n<16&&!await link.evaluate(a=>a===document.activeElement);n++)await page.keyboard.press('Tab');
    await expect(link).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(origin+href);
   }
  });
 }
});

test('service body copy meets minimum text contrast on the rendered background',async({page})=>{
 await fixture(page);await page.goto(origin+paths.en);
 const selectors=['.hero-lead p','#solutions .service-description','#deliverables .process-step p','#approach .process-step p'];
 for(const selector of selectors){
  const ratio=await page.locator(selector).first().evaluate(el=>{
   function luminance(color:string){
    const [r,g,b]=color.match(/[\d.]+/g)!.slice(0,3).map(x=>Number(x)/255)
     .map(v=>v<=0.04045?v/12.92:((v+0.055)/1.055)**2.4);
    return r*0.2126+g*0.7152+b*0.0722;
   }
   let background='rgb(255, 255, 255)';
   for(let ancestor:Element|null=el;ancestor;ancestor=ancestor.parentElement){
    const color=getComputedStyle(ancestor).backgroundColor;
    if(color.startsWith('rgb(')){background=color;break;}
   }
   const fg=luminance(getComputedStyle(el).color),bg=luminance(background);
   return (Math.max(fg,bg)+0.05)/(Math.min(fg,bg)+0.05);
  });
  expect.soft(ratio,selector).toBeGreaterThanOrEqual(4.5);
 }
});
