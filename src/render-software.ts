import {softwareContent} from './software-content.ts';
import {languagePath} from './seo.ts';
import type {Language} from './contact-validation.ts';

export function escapeHtml(value:string){
 return value.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
}

export function renderSoftware(language:Language, graphic:string, arrow:string){
 const t=softwareContent[language],home=languagePath(language),e=escapeHtml;
 const paragraphs=(lines:string[])=>lines.map(line=>`<p>${e(line)}</p>`).join('');
 const contactLink=(label:string,css:string)=>`<a class="${css}" href="#contact" data-service="build">${e(label)}${arrow}</a>`;
 const steps=(items:{heading:string;body:string}[])=>items.map(item=>`<li class="process-step"><h3>${e(item.heading)}</h3><p>${e(item.body)}</p></li>`).join('');
 return `<nav class="breadcrumbs" aria-label="${language==='es'?'Ruta de navegación':'Breadcrumb'}"><a href="${home}">${e(t.home)}</a><span aria-hidden="true">/</span><span aria-current="page">${e(t.breadcrumb)}</span></nav>
 <section class="hero software-hero">
  <div class="hero-heading"><p class="eyebrow">${e(t.eyebrow)}</p><h1>${e(t.heading)}</h1></div>
  <div class="hero-composition"><div class="hero-aside"><div class="hero-lead">${paragraphs(t.intro)}</div>
   <div class="hero-actions">${contactLink(t.primary,'button')}<a class="secondary-link" href="#solutions">${e(t.secondary)}<span aria-hidden="true">↓</span></a></div></div>
   <div class="drawing">${graphic}</div></div>
 </section>
 <section class="services section" id="solutions"><div class="section-label"><h2>${e(t.solutions.heading)}</h2></div>
  <div class="service-list service-flow">${t.solutions.items.map(item=>`<article class="service service-visible"><h3 class="service-title">${e(item.heading)}</h3><div class="service-content"><p class="service-description">${e(item.body)}</p><p class="software-scope">${e(item.scope)}</p></div></article>`).join('')}</div>
 </section>
 <section class="section software-examples" id="examples"><div class="section-label"><h2>${e(t.examples.heading)}</h2><p>${e(t.examples.intro)}</p></div>
  <div><ul>${t.examples.items.map(item=>`<li>${e(item)}</li>`).join('')}</ul>${contactLink(t.examples.action,'service-action')}</div>
 </section>
 <section class="section" id="deliverables"><div class="section-label"><h2>${e(t.deliverables.heading)}</h2><p>${e(t.deliverables.intro)}</p></div>
  <ul class="process-list software-steps">${steps(t.deliverables.items)}</ul>
 </section>
 <section class="process section" id="approach"><div class="section-label"><h2>${e(t.approach.heading)}</h2></div>
  <ol class="process-list software-steps">${steps(t.approach.items)}</ol>
 </section>
 <section class="about section about-chiapas" id="about"><div class="section-label"><h2>${e(t.about.heading)}</h2></div>
  <div class="about-story"><p class="large-copy">${e(t.about.body[0])}</p><p class="about-paragraph">${e(t.about.body[1])}</p><a class="service-action" href="${home}#about">${e(t.about.link)}${arrow}</a></div>
 </section>
 <section class="section software-faq" id="faq"><div class="section-label"><h2>${e(t.faq.heading)}</h2></div>
  <div>${t.faq.items.map(item=>`<details><summary>${e(item.heading)}</summary><p>${e(item.body)}</p></details>`).join('')}</div>
 </section>`;
}
