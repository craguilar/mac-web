import test from 'node:test';
import assert from 'node:assert/strict';
import {checkHostingPlan,hostingRules,verifyPublishedPages} from '../scripts/configure-hosting.ts';
const deployedRules=[
 {
  "source": "https://www.mactecnologia.com.mx",
  "target": "https://mactecnologia.com.mx",
  "status": "301"
 },
 {
  "source": "/?lang=en",
  "target": "/en/",
  "status": "301"
 },
 {
  "source": "/?lang=es",
  "target": "/",
  "status": "301"
 },
 {
  "source": "/en/?lang=es",
  "target": "/",
  "status": "301"
 },
 {
  "source": "/en/?lang=en",
  "target": "/en/",
  "status": "301"
 },
 {
  "source": "/index.html",
  "target": "/",
  "status": "301"
 },
 {
  "source": "/en/index.html",
  "target": "/en/",
  "status": "301"
 },
 {
  "source": "/es",
  "target": "/",
  "status": "301"
 },
 {
  "source": "/es/",
  "target": "/",
  "status": "301"
 },
 {
  "source": "/en",
  "target": "/en/",
  "status": "301"
 },
 {
  "source": "/<*>",
  "target": "/404.html",
  "status": "404-200"
 }
];
test('hosting changes are scoped, idempotent, and refuse to overwrite unexpected rules',()=>{
 const repository='https://github.com/craguilar/mac-web';
 assert.equal(checkHostingPlan(repository,[{source:'/<*>',target:'/index.html',status:'404-200'}]).changed,true);
 assert.equal(checkHostingPlan(repository,hostingRules).changed,false);
 assert.equal(checkHostingPlan(repository,deployedRules).changed,true);
 assert.equal(checkHostingPlan(repository,deployedRules.map(rule=>rule.source==='/<*>'?{...rule,status:'404'}:rule)).changed,true);
 assert.throws(()=>checkHostingPlan(repository,hostingRules.map(rule=>rule.source==='/<*>'?{...rule,status:'404'}:rule)),/rules changed/);
 assert.throws(()=>checkHostingPlan('https://github.com/other/repo',hostingRules),/Unexpected repository/);
 assert.throws(()=>checkHostingPlan(repository,[{source:'/old',target:'/new',status:'301'}]),/rules changed/);
});
test('redirects use a domain-only source, localized legacy links and a genuine missing-page response',()=>{
 assert.deepEqual(hostingRules[0],{source:'https://www.mactecnologia.com.mx',target:'https://mactecnologia.com.mx',status:'301'});
 assert.deepEqual(hostingRules.find(rule=>rule.source==='/?lang=en'),{source:'/?lang=en',target:'/en/',status:'301'});
 assert.deepEqual(hostingRules.at(-1),{source:'/<*>',target:'/404.html',status:'404-200'});
 assert.equal(hostingRules.some(rule=>rule.target==='/index.html'),false);
});

test('service aliases redirect directly to their localized canonical URL',()=>{
 for(const canonical of ['/desarrollo-de-software/','/en/software-development/']){
  for(const source of [canonical.slice(0,-1),canonical+'index.html']){
   const matches=hostingRules.filter(rule=>rule.source===source);
   assert.deepEqual(matches,[{source,target:canonical,status:'301'}]);
   assert.ok(hostingRules.indexOf(matches[0])<hostingRules.length-1);
  }
 }
});

test('future redirect migration checks each new canonical against published HTML',async()=>{
 const origin='https://mactecnologia.com.mx';
 const required=['/desarrollo-de-software/','/en/software-development/'];
 const checked=new Set<string>();
 const fake=(brokenPath?:string,missing=false)=>async(input:RequestInfo|URL)=>{
  const url=new URL(input instanceof Request?input.url:String(input));
  assert.equal(url.origin,origin);
  checked.add(url.pathname);
  const canonical=brokenPath===url.pathname?origin+'/':url.href;
  const html='<html lang="'+(url.pathname.startsWith('/en/')?'en':'es')+'"><head><link rel="canonical" href="'+canonical+'"></head></html>';
  return new Response(html,{status:missing&&brokenPath===url.pathname?404:200,headers:{'content-type':'text/html'}});
 };
 await verifyPublishedPages(fake());
 for(const route of required){
  assert.ok(checked.has(route));
  await assert.rejects(verifyPublishedPages(fake(route)));
  await assert.rejects(verifyPublishedPages(fake(route,true)));
 }
});

test('hosting guard preserves meaningful rule conditions in both known rule sets',()=>{
 const repo='https://github.com/craguilar/mac-web';
 for(const rules of [deployedRules,hostingRules]){
  const unconditioned=checkHostingPlan(repo,rules);
  assert.deepEqual(checkHostingPlan(repo,rules.map(rule=>({...rule,condition:null}))),unconditioned);
  const conditioned=rules.map((rule,i)=>i===0?{...rule,condition:'<US>'}:rule);
  assert.throws(()=>checkHostingPlan(repo,conditioned));
 }
});
