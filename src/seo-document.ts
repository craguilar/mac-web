import type {Language} from './contact-validation.ts';
import {renderSite} from './render-site.ts';
import {canonicalUrl,metadata,siteOrigin,languagePath,type PageId} from './seo.ts';
export function renderDocument(language:Language,page:PageId='home'){
 const seo=metadata(language,page);
 const depth=languagePath(language,page).split('/').filter(Boolean).length;
 const assets=page==='software'?'/assets/':(depth?'../'.repeat(depth):'./')+'assets/';
 // Controls become usable only after event handlers are attached by the app.
 const rendered=renderSite(language,false,page);
 // Plain Tab in mobile WebKit skips implicit link tab stops without full keyboard access.
 const staticLinks=page==='software'?rendered.replaceAll('<a ','<a tabindex="0" '):rendered;
 const body=staticLinks.replace(/<(input|textarea|select|button)(?=[ >])/g,'<$1 disabled');
 return `<!doctype html><html lang="${language}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="description" content="${seo.description}"><meta name="color-scheme" content="light"><meta name="referrer" content="strict-origin-when-cross-origin"><title>${seo.title}</title>
<link rel="canonical" href="${canonicalUrl(language,page)}"><link rel="alternate" hreflang="es" href="${canonicalUrl('es',page)}"><link rel="alternate" hreflang="en" href="${canonicalUrl('en',page)}"><link rel="alternate" hreflang="x-default" href="${canonicalUrl('es',page)}">
<meta property="og:type" content="website"><meta property="og:site_name" content="MAC Tecnología"><meta property="og:title" content="${seo.title}"><meta property="og:description" content="${seo.description}"><meta property="og:url" content="${canonicalUrl(language,page)}"><meta property="og:locale" content="${seo.locale}"><meta property="og:locale:alternate" content="${metadata(language==='es'?'en':'es',page).locale}"><meta property="og:image" content="${siteOrigin}/assets/social-${language}.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="MAC Tecnología"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${assets}favicon.svg" type="image/svg+xml"><link rel="stylesheet" href="${assets}styles.css"><script src="${assets}contact-config.js" defer></script><script src="${assets}analytics-config.js" defer></script><script src="${assets}app.js" defer></script></head><body data-variant="monolith"><div id="app">${body}</div><noscript>${language==='es'?'Activa JavaScript para usar el formulario de contacto.':'Enable JavaScript to use the contact form.'}</noscript></body></html>\n`;
}
