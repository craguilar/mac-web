import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {parseHTML} from 'linkedom';

const origin='https://mactecnologia.com.mx';
const paths={es:'/desarrollo-de-software/',en:'/en/software-development/'};
const home={es:'/',en:'/en/'};
const expected={
 es:{h1:'Software que se adapta a tu negocio.',title:'Desarrollo de software a medida en Chiapas | MAC Tecnología',description:'Desarrollamos software a medida para empresas en Chiapas: herramientas internas, integración de sistemas y mejoras a aplicaciones existentes. Hablemos.',link:'Conoce nuestro servicio de desarrollo de software',locale:'es_MX'},
 en:{h1:'Software that fits your business.',title:'Custom software development in Chiapas | MAC Tecnología',description:"Custom software for businesses in Chiapas, Mexico: internal tools, system integrations and improvements to existing applications. Let's talk.",link:'Explore our software development service',locale:'en_US'}
};
const specification=fs.readFileSync(new URL('../docs/software-services-spec.md',import.meta.url),'utf8');
const artifact=(path:string)=>new URL('../dist'+path,import.meta.url);
const compact=(s:string)=>s.normalize('NFC').replace(/\s+/g,'');
function read(path:string){return parseHTML(fs.readFileSync(artifact(path+'index.html'),'utf8')).document;}

for(const lang of ['es','en'] as const){
 const other=lang==='en'?'es':'en';
 test(lang+' static software page publishes all specified copy and functional destinations',()=>{
  const doc=read(paths[lang]),copy=expected[lang];
  assert.equal(doc.documentElement.lang,lang);
  assert.deepEqual(Array.from(doc.querySelectorAll('h1'),h=>h.textContent),[copy.h1]);
  const ids=['solutions','examples','deliverables','approach','about','faq','contact'];
  assert.deepEqual(Array.from(doc.querySelectorAll('main [id]'),el=>el.id).filter(id=>ids.includes(id)),ids);
  const start='### '+(lang==='es'?'Spanish':'English');
  const editorial=specification.split(start)[1].split('\n### ')[0].trim().split(/\r?\n/).slice(1);
  const body=compact(doc.body.textContent!);
  for(const line of editorial.filter(Boolean)){
   const text=line.replace(/^#+ |^- |^\d+\. /,'');
   if(text.startsWith('Reuse existing contact form')){
    const placeholder=text.match(/placeholder: [«“](.*?)[»”]/)![1];
    assert.equal(doc.querySelector('textarea')?.getAttribute('placeholder'),placeholder);
   }else if(text.startsWith('**Breadcrumb:')){
    const [homeLabel,pageLabel]=text.split('** ')[1].split(' / ');
    const breadcrumb=Array.from(doc.querySelectorAll('nav')).find(nav=>nav.id!=='site-nav'&&nav.textContent?.includes(pageLabel));
    assert.ok(breadcrumb?.getAttribute('aria-label')||breadcrumb?.getAttribute('aria-labelledby'));
    assert.equal(breadcrumb!.querySelector('a')?.textContent?.trim(),homeLabel);
    assert.equal(breadcrumb!.querySelector('a')?.getAttribute('href'),home[lang]);
   }else if(text.includes(' → ')){
    const [,label,target]=text.match(/\*\*(.+?)\*\* → `([^`]+)`/)!;
    const link=Array.from(doc.querySelectorAll('a')).find(a=>a.textContent?.includes(label)&&a.getAttribute('href')===target);
    assert.ok(link,label+' → '+target);
    if(target==='#contact')assert.equal(link.getAttribute('data-service'),'build');
   }else{
    for(const part of text.replace('**Hero eyebrow:** ','').split('**').filter(v=>v.trim()))
     assert.ok(body.includes(compact(part)),'Missing approved copy: '+part);
   }
  }
  assert.deepEqual(Array.from(doc.querySelectorAll('#site-nav a'),a=>a.getAttribute('href')),['services','about','approach'].map(id=>home[lang]+'#'+id).concat('#contact'));
  assert.equal(doc.querySelector('.brand')?.getAttribute('href'),home[lang]);
  assert.equal(doc.querySelector('[data-lang="'+other+'"]')?.getAttribute('href'),paths[other]);
  assert.equal(doc.querySelectorAll('form').length,1);
  for(const c of doc.querySelectorAll('form input, form select, form textarea, form button'))assert.ok(c.hasAttribute('disabled'));
  const firstService=read(home[lang]).querySelector('#services article')!;
  assert.ok(firstService.querySelector('a[href="#contact"][data-service="build"]'));
  assert.ok(firstService.querySelector('a[href="'+paths[lang]+'"]')?.textContent?.includes(copy.link));
 });
 test(lang+' static software metadata and nested resources resolve to the intended assets',()=>{
  const doc=read(paths[lang]),copy=expected[lang];
  assert.equal(doc.title,copy.title);
  assert.equal(doc.querySelector('meta[name=description]')?.getAttribute('content'),copy.description);
  assert.equal(doc.querySelector('link[rel=canonical]')?.getAttribute('href'),origin+paths[lang]);
  for(const [key,value] of Object.entries({title:copy.title,description:copy.description,url:origin+paths[lang],type:'website',locale:copy.locale,'locale:alternate':expected[other].locale,image:origin+'/assets/social-'+lang+'.png','site_name':'MAC Tecnología'}))
   assert.equal(doc.querySelector('meta[property="og:'+key+'"]')?.getAttribute('content'),value);
  assert.ok(doc.querySelector('meta[property="og:image:alt"]')?.getAttribute('content'));
  assert.equal(doc.querySelector('meta[name="twitter:card"]')?.getAttribute('content'),'summary_large_image');
  assert.deepEqual(Object.fromEntries(Array.from(doc.querySelectorAll('link[rel=alternate]'),a=>[a.getAttribute('hreflang'),a.getAttribute('href')])),{es:origin+paths.es,en:origin+paths.en,'x-default':origin+paths.es});
  for(const resource of doc.querySelectorAll('script[src],link[rel=icon],link[rel=stylesheet],img[src]')){
   const asset=new URL((resource.getAttribute('src')??resource.getAttribute('href'))!,origin+paths[lang]);
   assert.equal(asset.origin,origin);assert.ok(asset.pathname.startsWith('/assets/'));assert.ok(fs.existsSync(artifact(asset.pathname)),asset.href);
  }
  const image=fs.readFileSync(artifact('/assets/social-'+lang+'.png'));
  assert.deepEqual([image.readUInt32BE(16),image.readUInt32BE(20)],[1200,630]);
 });
}

test('sitemap contains exactly the four canonical documents with reciprocal pair-specific alternates',()=>{
 const xml=fs.readFileSync(artifact('/sitemap.xml'),'utf8');
 const {document}=parseHTML('<html><body>'+xml.replace(/^<\?xml[^>]+>/,'')+'</body></html>');
 const pairs=[home,paths];
 assert.deepEqual(Array.from(document.querySelectorAll('loc'),loc=>loc.textContent).sort(),pairs.flatMap(pair=>Object.values(pair).map(path=>origin+path)).sort());
 for(const item of document.querySelectorAll('url')){
  const loc=item.querySelector('loc')!.textContent!;
  const pair=pairs.find(group=>Object.values(group).some(p=>origin+p===loc))!;
  assert.deepEqual(Object.fromEntries(Array.from(item.querySelectorAll('[hreflang]'),el=>[el.getAttribute('hreflang'),el.getAttribute('href')])),{es:origin+pair.es,en:origin+pair.en,'x-default':origin+pair.es});
 }
});
