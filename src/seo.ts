import type {Language} from './contact-validation.ts';
export const siteOrigin='https://mactecnologia.com.mx';
export const seoContent={
 es:{title:'MAC Tecnología | Desarrollo y consultoría de software en Chiapas',description:'Creamos y mejoramos software, revisamos arquitectura y optimizamos pruebas y despliegues. Tecnología útil y atención cercana desde Chiapas, México.',locale:'es_MX'},
 en:{title:'MAC Tecnología | Software development and consulting in Chiapas',description:'Build and improve software, review architecture, and strengthen testing and releases. Practical technology and a collaborative team based in Chiapas, Mexico.',locale:'en_US'}
};
export const languages=['es','en'] as const;
export const pageIds=['home','software'] as const;
export type PageId=typeof pageIds[number];
export interface Route {page:PageId; language:Language}

const routes={
 home:{es:'/',en:'/en/'},
 software:{es:'/desarrollo-de-software/',en:'/en/software-development/'}
} satisfies Record<PageId,Record<Language,string>>;
const softwareSeo={
 es:{title:'Desarrollo de software a medida en Chiapas | MAC Tecnología',description:'Desarrollamos software a medida para empresas en Chiapas: herramientas internas, integración de sistemas y mejoras a aplicaciones existentes. Hablemos.'},
 en:{title:'Custom software development in Chiapas | MAC Tecnología',description:"Custom software for businesses in Chiapas, Mexico: internal tools, system integrations and improvements to existing applications. Let's talk."}
};
export function metadata(language:Language,page:PageId='home'){
 return page==='home'?seoContent[language]:{...softwareSeo[language],locale:seoContent[language].locale};
}
export function languagePath(language:Language,page:PageId='home'){return routes[page][language];}
export function canonicalUrl(language:Language,page:PageId='home'){return siteOrigin+languagePath(language,page);}

export function resolveRoute(pathname:string,search=''):Route|null {
 const explicit=new URLSearchParams(search).get('lang');
 for(const page of pageIds)for(const language of languages){
  const path=languagePath(language,page);
  const legacySpanish=page==='home' && language==='es' && (pathname==='/es'||pathname==='/es/');
  if(pathname===path || (path!=='/' && pathname===path.slice(0,-1)) || pathname===path+'index.html' || legacySpanish){
   return {page,language:explicit==='es'||explicit==='en'?explicit:language};
  }
 }
 return null;
}
export function languageForLocation(pathname:string,search=''){return resolveRoute(pathname,search)?.language;}
