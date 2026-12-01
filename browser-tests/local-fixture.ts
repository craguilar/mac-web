import type {Page} from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import {parse} from 'yaml';
export const origin='https://mactecnologia.com.mx';
const endpoint='https://mvxp0vhfuh.execute-api.us-east-2.amazonaws.com/contact';
const rules=parse(fs.readFileSync('customHttp.yml','utf8')).customHeaders;
const headers=Object.fromEntries(rules.find((r:{pattern:string})=>r.pattern==='**/*').headers.map((h:{key:string;value:string})=>[h.key,h.value]));

// These tests render the real build and enforce its CSP. All vendor/API traffic
// is intercepted: they cannot send mail, solve a real challenge, or collect GA data.
export async function fixture(page:Page){
 const unexpected:string[]=[],errors:string[]=[],posts:unknown[]=[];
 let accepted=false;
 page.on('pageerror',error=>errors.push(error.message));
 await page.addInitScript(()=>{
  (window as unknown as {violations:string[]}).violations=[];
  (window as unknown as {messages:unknown[]}).messages=[];
  window.addEventListener('message',event=>{
   (window as unknown as {messages:unknown[]}).messages.push({type:event.data?.type,origin:event.origin,fromParent:event.source===window.parent});
  });
  document.addEventListener('securitypolicyviolation',event=>{
   (window as unknown as {violations:string[]}).violations.push(event.violatedDirective+': '+event.blockedURI);
  });
 });
 await page.route('**/*',async route=>{
  const request=route.request(),url=new URL(request.url());
  if(url.origin===origin){
   if(url.pathname==='/assets/contact-config.js')return route.fulfill({contentType:'text/javascript',headers,body:`window.macContactConfig={endpoint:${JSON.stringify(endpoint)},siteKey:'0x4AAAAAAAAAAAExamplePublicKey'};`});
   if(url.pathname==='/assets/analytics-config.js')return route.fulfill({contentType:'text/javascript',headers,body:`window.macAnalyticsConfig={enabled:true,measurementId:'G-TEST12345',productionHosts:['mactecnologia.com.mx']};`});
   const relative=url.pathname.endsWith('/')?url.pathname+'index.html':url.pathname;
   const base=path.resolve('dist'),file=path.resolve(base,'.'+relative);
   if(!file.startsWith(base+path.sep)||!fs.existsSync(file)){unexpected.push(url.pathname);return route.abort();}
   const types:Record<string,string>={'.html':'text/html','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.woff2':'font/woff2','.png':'image/png'};
   return route.fulfill({headers,contentType:types[path.extname(file)]||'application/octet-stream',body:fs.readFileSync(file)});
  }
  if(url.origin==='https://challenges.cloudflare.com'){
   if(url.pathname==='/test-widget')return route.fulfill({contentType:'text/html',body:'<!doctype html><html><body>Test verification</body></html>'});
   return route.fulfill({contentType:'text/javascript',body:`window.turnstile={render(container,options){const frame=document.createElement('iframe');frame.src='https://challenges.cloudflare.com/test-widget';frame.width='150';frame.height='140';frame.title='Test verification';container.append(frame);window.__testChallenge=options;setTimeout(()=>options.callback('local-test-token'),0);return 'test';},reset(){setTimeout(()=>window.__testChallenge.callback('local-test-token'),0);},remove(){}};`});
  }
  if(url.origin==='https://www.googletagmanager.com'&&url.pathname==='/gtag/js')return route.fulfill({contentType:'text/javascript',body:'/* No Google code or collection in this fixture. */'});
  if(request.url()===endpoint){
   if(request.method()==='POST')posts.push(request.postDataJSON());
   return route.fulfill({status:request.method()==='OPTIONS'?204:accepted?200:503,headers:{'access-control-allow-origin':origin,'access-control-allow-methods':'POST,OPTIONS','access-control-allow-headers':'content-type'},contentType:'application/json',body:request.method()==='OPTIONS'?'':JSON.stringify({ok:accepted})});
  }
  unexpected.push(request.url());await route.abort();
 });
 return {unexpected,errors,posts,accept(){accepted=true;}};
}
export async function commands(page:Page){
 const frame=page.frames().find(frame=>frame.url()===origin+'/analytics.html');
 if(!frame)return [];
 return frame.evaluate(()=>((window as unknown as {macAnalyticsLayer:ArrayLike<unknown>[]}).macAnalyticsLayer??[]).map(command=>Array.from(command)));
}
