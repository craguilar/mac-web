import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {pathToFileURL} from 'node:url';
import {parseHTML} from 'linkedom';
import {canonicalUrl,languages} from '../src/seo.ts';
export interface HostingRule {source:string;target:string;status:string;condition?:string|null;}
const root=path.resolve(import.meta.dirname,'..');
export const hostingRules:HostingRule[]=JSON.parse(fs.readFileSync(path.join(root,'infra/hosting-redirects.json'),'utf8'));
const previousRules=[{source:'/<*>',target:'/index.html',status:'404-200'}];
// Amplify's 404 redirect produces a 302. Its 404 rewrite preserves the missing
// resource's 404 status while serving our static error document.
const deployedHomeRules:HostingRule[]=[
 {"source":"https://www.mactecnologia.com.mx","target":"https://mactecnologia.com.mx","status":"301"},
 {"source":"/?lang=en","target":"/en/","status":"301"},
 {"source":"/?lang=es","target":"/","status":"301"},
 {"source":"/en/?lang=es","target":"/","status":"301"},
 {"source":"/en/?lang=en","target":"/en/","status":"301"},
 {"source":"/index.html","target":"/","status":"301"},
 {"source":"/en/index.html","target":"/en/","status":"301"},
 {"source":"/es","target":"/","status":"301"},
 {"source":"/es/","target":"/","status":"301"},
 {"source":"/en","target":"/en/","status":"301"},
 {"source":"/<*>","target":"/404.html","status":"404-200"}
];
const initialSeoRules=deployedHomeRules.map(rule=>rule.source==='/<*>'?{...rule,status:'404'}:rule);
function normalize(rules:HostingRule[]){
 return rules.map(({source,target,status,condition})=>{
  assert.ok(condition==null,'Hosting rules changed; unexpected redirect condition');
  return {source,target,status};
 });
}
export function checkHostingPlan(repository:string,current:HostingRule[]){
 assert.equal(repository,'https://github.com/craguilar/mac-web','Unexpected repository; refusing hosting changes');
 const state=JSON.stringify(normalize(current));
 assert.ok([previousRules,initialSeoRules,deployedHomeRules,hostingRules].some(rules=>state===JSON.stringify(rules)),'Hosting rules changed; review them before applying');
 return {changed:state!==JSON.stringify(hostingRules),rules:hostingRules};
}
export async function verifyPublishedPages(fetcher:typeof fetch=fetch){
 const required=[{language:'en',page:'home'},...languages.map(language=>({language,page:'software' as const}))] as const;
 for(const {language,page} of required){
  const url=canonicalUrl(language,page);
  const response=await fetcher(url,{redirect:'error'});
  assert.ok(response.ok && response.headers.get('content-type')?.includes('text/html'),`Publish HTML at ${url} before applying redirects`);
  const {document}=parseHTML(await response.text());
  const canonical=document.head.querySelectorAll('link[rel="canonical"]');
  assert.ok(document.documentElement.lang===language && canonical.length===1 && canonical[0].getAttribute('href')===url,`Verify the published canonical at ${url} before applying redirects`);
 }
}
async function main(){
 const argument=(flag:string)=>{const i=process.argv.indexOf(flag);return i<0?'':process.argv[i+1]??'';};
 const appId=argument('--app-id'),account=argument('--account'),region='us-east-2';
 assert.match(appId,/^d[a-z0-9]{1,19}$/,'Supply --app-id');assert.match(account,/^\d{12}$/,'Supply --account');
 function aws(args:string[]){return JSON.parse(execFileSync('aws',[...args,'--region',region,'--output','json'],{encoding:'utf8',stdio:['ignore','pipe','pipe']}));}
 assert.equal(aws(['sts','get-caller-identity']).Account,account,'Unexpected AWS account');
 const app:{repository:string;rules:HostingRule[]}=aws(['amplify','get-app','--app-id',appId,'--query','app.{repository:repository,rules:customRules}']);
 const plan=checkHostingPlan(app.repository,app.rules);
 console.log(JSON.stringify(plan,null,2));
 if(!process.argv.includes('--apply')||!plan.changed)return;
 await verifyPublishedPages();
 fs.mkdirSync(path.join(root,'.amplify'),{recursive:true});
 const backup=path.join(root,'.amplify',`hosting-rules-${Date.now()}.json`);
 fs.writeFileSync(backup,JSON.stringify(app.rules,null,2));
 const rulesFile='file://'+path.join(root,'infra/hosting-redirects.json').replaceAll('\\','/');
 aws(['amplify','update-app','--app-id',appId,'--custom-rules',rulesFile,'--query','app.customRules']);
 const actual:HostingRule[]=aws(['amplify','get-app','--app-id',appId,'--query','app.customRules']);
 assert.deepEqual(normalize(actual),hostingRules,'Hosting rule read-back mismatch');
 console.log(`Hosting redirects applied. Previous rules saved to ${backup}.`);
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)await main();
