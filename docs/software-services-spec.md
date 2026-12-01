# MAC Tecnología — dedicated software development page

Status: proposed content and local implementation specification, 2026-11-30. No implementation, push, merge, deployment, production configuration change, or advertising change has been performed.

## 1. Repository baseline and scope

Repository: https://github.com/craguilar/mac-web. Reviewed main head `aceb75bea9984ce0dfeffcc362d44bcd79170df9`; main commit query since November 21 returned no commits. Returned branch list had no dedicated software page branch. Recent pull requests showed #25–27 dependency updates (November 26) and two open documentation-only changes: #15 (roadmap) and #24 (Tuxtla search pilot). Recheck current main, open PRs and local work before implementation; remote review cannot establish whether unpushed work exists.

Primary sources:
- https://github.com/craguilar/mac-web/blob/main/src/content.ts
- https://github.com/craguilar/mac-web/blob/main/src/seo.ts
- https://github.com/craguilar/mac-web/blob/main/src/render-site.ts
- https://github.com/craguilar/mac-web/blob/main/src/seo-document.ts
- https://github.com/craguilar/mac-web/blob/main/src/app.ts
- https://github.com/craguilar/mac-web/blob/main/scripts/build.ts
- https://github.com/craguilar/mac-web/blob/main/infra/hosting-redirects.json
- https://github.com/craguilar/mac-web/blob/main/scripts/configure-hosting.ts
- https://github.com/craguilar/mac-web/blob/main/src/analytics-policy.ts
- https://github.com/craguilar/mac-web/blob/main/src/analytics-frame.ts
- https://github.com/craguilar/mac-web/blob/main/docs/PROJECT_PLAN.md
- https://github.com/craguilar/mac-web/pull/15
- https://github.com/craguilar/mac-web/pull/24

Goal: convert visitors who need custom software, an internal tool, a system integration, or improvements to an existing application into relevant inquiries. Preserve the existing homepage, its tagline, three consulting offerings, brand and approved About copy. Keep architecture and release consulting on the homepage. Audience: businesses in Chiapas, southern Mexico and Mexico City; English version mirrors the Spanish offer. Proposed routes and wording below require owner approval before publication. No fabricated client examples, testimonials, metrics, certifications, logos, delivery promises, prices or physical office addresses. Illustrative use cases below are possible projects, not past work. Confirm proposed delivery artifacts and capabilities with owner; omit anything MAC cannot offer.

## 2. Page structure and complete localized copy

Use existing shared contact form, validation messages, provider/privacy notice, analytics preferences, footer, company mark and About wording where applicable. The strings below are the entire new editorial content; reuse the current localized UI labels for the shared components unless an explicit change is listed.

### Spanish (default) — `/desarrollo-de-software/`

**Breadcrumb:** Inicio / Desarrollo de software

**Hero eyebrow:** Desarrollo de software a medida

# Software que se adapta a tu negocio.

Creamos herramientas para empresas, integramos sistemas y mejoramos aplicaciones existentes. Empezamos por entender cómo trabajas, qué necesitas resolver y cuál es el siguiente paso que tiene sentido para tu negocio.

Somos MAC Tecnología, una pequeña empresa 100% chiapaneca. Trabajamos contigo por etapas, con prioridades claras y una visión práctica de la tecnología.

Primary CTA: **Hablemos de tu proyecto** → `#contact`, `data-service="build"`.

Secondary CTA: **Qué podemos desarrollar** → `#solutions`.

## Qué podemos desarrollar

**Herramientas internas para tu operación**

Centraliza información, organiza tareas y simplifica procesos que hoy dependen de hojas de cálculo o actividades manuales. Podemos empezar con un flujo de trabajo concreto y ampliarlo conforme a tus necesidades.

Posibles alcances: gestión de solicitudes, seguimiento de operaciones, paneles de información y reportes.

**Integración entre sistemas**

Conecta las aplicaciones que ya utilizas para reducir la captura repetida de datos y facilitar el intercambio de información. Revisamos primero qué sistemas existen y qué opciones de integración ofrecen.

Posibles alcances: conexión mediante APIs, sincronización de registros y automatización de flujos de información.

**Mejoras a aplicaciones existentes**

No siempre necesitas empezar desde cero. Podemos revisar tu aplicación, identificar oportunidades de mejora y priorizar cambios que ayuden a resolver problemas de uso, rendimiento o mantenimiento.

Posibles alcances: nuevas funcionalidades, mejora de interfaces y modernización gradual de componentes.

**Sistemas de negocio a gran escala**

Diseñamos bases de datos y aplicaciones para operaciones con grandes volúmenes de transacciones y reglas de negocio complejas. Trabajamos contigo para que el sistema refleje cómo fijas precios, reservas inventario o autorizas excepciones.

Por ejemplo, podemos diseñar cómo se confirma un pedido cuando dos sucursales intentan reservar la última unidad al mismo tiempo.

**Flujos de trabajo y agentes de IA para empresas**

Diseñamos procesos que incorporan inteligencia artificial desde el inicio. Podemos crear un agente que lea una solicitud, consulte las políticas internas y prepare una respuesta para que tu equipo la revise. Tú defines a qué información puede acceder y qué acciones requieren aprobación.

Ofrecemos capacitación práctica con tareas de tu equipo para que aprenda a usar los agentes, evaluar sus respuestas y reconocer cuándo intervenir.

## ¿Qué problema quieres resolver?

Estos son ejemplos de necesidades que podemos explorar contigo; no son proyectos realizados ni casos de éxito.

- Una empresa que necesita reunir las solicitudes de distintas áreas en un solo lugar y conocer su estado.
- Un negocio que captura la misma información en dos sistemas y busca reducir el trabajo manual.
- Un equipo que utiliza una aplicación existente, pero necesita incorporar nuevas funciones sin reemplazar todo el sistema.

CTA: **Cuéntanos tu necesidad** → `#contact`, topic `build`.

## Qué puedes esperar de un proyecto

Cada proyecto tiene necesidades distintas. Acordamos contigo qué se entregará, cómo revisaremos el avance y qué quedará fuera del alcance inicial.

- **Un alcance claro.** El problema que vamos a resolver, las prioridades y los criterios para revisar el resultado.
- **Una solución que puedas revisar.** Una primera versión funcional o mejoras concretas, según el alcance acordado.
- **Pruebas y puesta en marcha.** Validación de las funciones acordadas y un plan de entrega adecuado al entorno del proyecto.
- **Documentación y continuidad.** Instrucciones y documentación técnica acordadas para facilitar el uso y mantenimiento. El soporte posterior, si se requiere, se define por separado.

## Un primer paso claro. Después, el siguiente.

1. **Entender tu situación.** Conversamos sobre cómo trabajas, qué herramientas utilizas y qué te está frenando.
2. **Acordar el primer paso.** Definimos contigo un alcance inicial, prioridades y una propuesta de trabajo. Revisamos las dependencias antes de comprometernos con tiempos y costos.
3. **Construir, aprender y ajustar.** Trabajamos por etapas, compartimos avances y revisamos juntos el resultado. Ajustamos el rumbo cuando sea necesario y acordamos los siguientes pasos.

## Raíces chiapanecas. Tecnología útil.

Somos una pequeña empresa 100% chiapaneca apasionada por crear tecnología útil. Combinamos nuestra experiencia en proyectos de distintas escalas y con equipos internacionales con una forma de trabajar cercana, clara y práctica.

Desde Chiapas, podemos conversar sobre proyectos en el sur de México, la Ciudad de México y otras ubicaciones, según las necesidades y el alcance del proyecto.

Link: **Conoce más de MAC Tecnología** → `/#about`.

## Preguntas frecuentes

**¿Necesito tener todos los requisitos definidos?** No. Podemos comenzar con una conversación sobre tu problema, tus herramientas actuales y el resultado que buscas. A partir de ahí definimos juntos un primer alcance.

**¿Pueden trabajar con un sistema que ya tenemos?** Sí, podemos evaluar una aplicación existente antes de proponer cambios. La viabilidad depende de su tecnología, el acceso disponible y las condiciones de integración.

**¿Cuánto cuesta y cuánto tiempo toma un proyecto?** Depende del alcance, la complejidad y las dependencias. Revisamos estas condiciones antes de preparar una propuesta; no necesitas comprometerte con un desarrollo completo para iniciar la conversación.

**¿Ofrecen mantenimiento después de la entrega?** Podemos conversar sobre necesidades de soporte y evolución. Su alcance y condiciones se acuerdan por separado.

## Cuéntanos qué tienes en mente.

¿Qué proceso te gustaría simplificar? ¿Qué sistema necesitas crear o mejorar? Unas líneas bastan para comenzar. No necesitas tenerlo todo definido.

Reuse existing contact form in Spanish; keep optional topic value `build`. Suggested message placeholder: «Por ejemplo: queremos organizar las solicitudes de nuestro equipo en una sola herramienta…». Submit label: «Enviar mensaje». Keep the existing privacy/provider and sensitive-data warning verbatim.

Related link: **Explora nuestros servicios de consultoría** → `/#services`.

### English — `/en/software-development/`

**Breadcrumb:** Home / Software development

**Hero eyebrow:** Custom software development

# Software that fits your business.

We build tools for businesses, connect systems, and improve existing applications. We start by understanding how you work, what you need to solve, and what the next useful step looks like for your business.

We are MAC Tecnología, a small company proudly rooted in Chiapas, Mexico. We work with you in manageable stages, with clear priorities and a practical approach to technology.

Primary CTA: **Let's talk about your project** → `#contact`, `data-service="build"`.

Secondary CTA: **What we can build** → `#solutions`.

## What we can build

**Internal tools for your operations**

Bring information together, organize tasks, and simplify processes that currently rely on spreadsheets or manual work. We can start with a specific workflow and expand it as your needs evolve.

Possible scope: request management, operational tracking, dashboards, and reporting.

**System integrations**

Connect the applications you already use to reduce repetitive data entry and make information easier to exchange. We first review your existing systems and the integration options they offer.

Possible scope: API integrations, record synchronization, and automated information flows.

**Improvements to existing applications**

You do not always need to start from scratch. We can review your application, identify opportunities for improvement, and prioritize changes that address usability, performance, or maintenance issues.

Possible scope: new features, interface improvements, and gradual modernization of components.

**Large-scale business systems**

We design databases and applications for operations with high transaction volumes and complex business rules. We work with you to model how you set prices, reserve inventory, or approve exceptions.

For example, we can design the ordering logic that determines which order to confirm when two branches try to reserve the last item at the same time.

**Enterprise AI workflows and agents**

We design workflows around AI from the start. We can build an agent that reads a request, looks up the relevant internal policy, and drafts a response for your team to review. You decide what information it can access and which actions require approval.

We offer hands-on training using your team’s own tasks so people can use the agents, evaluate their responses, and recognize when to step in.

## What problem would you like to solve?

These are illustrative needs we can explore with you, not completed client projects or case studies.

- A business needs to bring requests from different departments into one place and track their status.
- A company enters the same information into two systems and wants to reduce manual work.
- A team relies on an existing application but needs new features without replacing the entire system.

CTA: **Tell us what you need** → `#contact`, topic `build`.

## What to expect from a project

Every project is different. We agree with you on what will be delivered, how we will review progress, and what is outside the initial scope.

- **A clear scope.** The problem to solve, the priorities, and the criteria for reviewing the result.
- **A solution you can review.** An initial working version or specific improvements, depending on the agreed scope.
- **Testing and rollout.** Validation of the agreed features and a delivery plan suited to the project environment.
- **Documentation and continuity.** Agreed instructions and technical documentation to support use and maintenance. Ongoing support, if needed, is scoped separately.

## A clear first step. Then the next one.

1. **Understand your situation.** We discuss how you work, the tools you use, and what is getting in the way.
2. **Agree on a first step.** Together we define an initial scope, priorities, and a proposal. We review dependencies before committing to timelines and costs.
3. **Build, learn, adjust.** We work in stages, share progress, and review the result together. We adjust as needed and agree on the next steps.

## Roots in Chiapas. Useful technology.

We're a small company, proudly from Chiapas, with a passion for building useful technology. We bring experience from projects of different sizes and international teams to a way of working that is collaborative, clear, and practical.

From Chiapas, we can discuss projects in southern Mexico, Mexico City, and other locations, depending on project needs and scope.

Link: **Learn more about MAC Tecnología** → `/en/#about`.

## Frequently asked questions

**Do I need to have all the requirements defined?** No. We can start with a conversation about your problem, current tools, and the outcome you are looking for. Together, we can define an initial scope from there.

**Can you work with a system we already have?** Yes, we can evaluate an existing application before proposing changes. Feasibility depends on its technology, available access, and integration constraints.

**How much does a project cost, and how long does it take?** It depends on scope, complexity, and dependencies. We review these conditions before preparing a proposal; you do not need to commit to a complete development project to start a conversation.

**Do you offer maintenance after delivery?** We can discuss ongoing support and further development. The scope and terms are agreed separately.

## Tell us what you have in mind.

What process would you like to simplify? What system do you need to build or improve? A few lines are enough to get started. You don't need to have everything figured out.

Reuse existing contact form in English; keep optional topic value `build`. Suggested message placeholder: “For example: we want to manage our team's requests in a single tool…”. Submit label: “Send message”. Keep the existing privacy/provider and sensitive-data warning verbatim.

Related link: **Explore our consulting services** → `/en/#services`.

### Shared design and homepage integration

- Keep existing Monolito palette, typography, monolith geometry, discreet Chiapas textile accent, brand mark and responsive spacing. No new framework, font, icon library, third-party embed, stock people or client imagery. Use a lightweight original SVG derived from the existing visual vocabulary or reuse the existing artwork; decorative art is aria-hidden.
- Header: brand links to localized home; existing Services/About/Approach links target localized homepage sections from the new page; Contact stays on this page. Language selector targets the counterpart of the same page. Breadcrumb is an accessible nav, separate from primary nav; avoid ambiguous nav selectors in JS. Use one H1 and descriptive H2/H3s.
- Section order: header/breadcrumb; hero; solutions (`solutions`); illustrative needs (`examples`); deliverables (`deliverables`); approach (`approach`); roots (`about`); FAQ (`faq`); shared contact (`contact`); shared footer. Stack cards/sections on mobile, keep generous whitespace, primary hero CTA full width on narrow screens and secondary CTA below, following PR #23. Preserve existing sticky mobile contact behavior and keyboard/zoom support. FAQs can be native details/summary or visible Q&A; all text present in HTML.
- Homepage first service card: add secondary anchor «Conoce nuestro servicio de desarrollo de software» / «Explore our software development service» linking to the appropriate route. Retain existing `Hablemos de esto` / `Talk about this` contact action and all other homepage content. Keep homepage tagline untouched. Footer related link optional if it fits current layout.

## 3. SEO contract

| Field | Spanish | English |
|---|---|---|
| Canonical path | `/desarrollo-de-software/` | `/en/software-development/` |
| Title | Desarrollo de software a medida en Chiapas \| MAC Tecnología | Custom software development in Chiapas \| MAC Tecnología |
| Description | Desarrollamos software a medida para empresas en Chiapas: herramientas internas, integración de sistemas y mejoras a aplicaciones existentes. Hablemos. | Custom software for businesses in Chiapas, Mexico: internal tools, system integrations and improvements to existing applications. Let's talk. |
| HTML lang | `es` | `en` |
| OG locale | `es_MX` | `en_US` |
| OG locale alternate | `en_US` | `es_MX` |
| OG image | `/assets/social-es.png` | `/assets/social-en.png` |

Canonical origin: `https://mactecnologia.com.mx`; use absolute canonical URLs, OG URL and image URLs, OG type `website`, site name `MAC Tecnología`, localized title/description, existing 1200×630 branded image and appropriate alt text, existing Twitter large-image card. Reuse existing images after checking dimensions/content, rather than making unsupported claims in artwork. Add page-specific Twitter title/description/image only if consistent across pages.

On both service pages use reciprocal `hreflang=es` and `hreflang=en` to the two service URLs, `x-default` to the Spanish service URL. Preserve homepage metadata and alternate pair (`/`, `/en/`, default `/`). No meta keywords or invented ratings. Keep sitemap limited to four self-canonical, indexable URLs and include reciprocal alternates for each pair. No change to robots policy. Structured data is optional and not a launch dependency; omit unless there is a clear need and validated factual Organization/Service/BreadcrumbList markup; do not add FAQ rich-result promises or LocalBusiness/address/review claims. Avoid keyword stuffing; target software a medida, desarrollo de software para empresas, integración de sistemas and mejoras a aplicaciones naturally. No search-volume or ranking claims.

## 4. Codex implementation contract

Work locally only. Read `AGENTS.md`; if GitHub CLI access is necessary verify the `craguilar` identity using its command-scoped authentication procedure without printing credentials. Inspect git status, current local branch, main and any relevant existing work before editing; preserve unrelated local changes. Plan first, write failing tests, implement, validate, then independently review the diff (use delivery agents if installed; do not claim independent review if unavailable). Do not push, merge, deploy, open remote PRs, run AWS apply commands, edit DNS/GA4/Ads, or submit actual contact messages. Avoid dependency upgrades and framework changes.

### Architecture and files

1. `src/content.ts` or a new `src/software-content.ts`: typed, equivalent ES/EN strings and structured lists; ensure type completeness. Do not alter approved homepage content except adding the new link. Escape text and attributes appropriately in HTML. Use stable IDs, not translated IDs.
2. `src/seo.ts`: add `PageId = 'home' | 'software'`, a typed route registry and page-aware metadata. Preserve existing `languagePath(language)` / `canonicalUrl(language)` behavior via optional page argument or compatible wrappers. Introduce explicit route resolution returning `{page, language}` for known paths; handle legacy `lang` overrides only on known page paths and maintain the page identity. Never reinterpret an unknown route as a homepage or service page. Define explicit normalized slash/index variants; use locale-specific slugs. Use a single source of truth for route generation, alternates and metadata.
3. `src/render-site.ts` (and new renderer if useful): factor shared header, language switcher, footer, mobile dock and contact form. Keep IDs/classes and JS hooks used by `app.ts`; home anchors must remain unchanged. Service renderer uses the shared contact form and existing UI strings; keep `data-service="build"` for service contact CTAs, preserving existing topic selection behavior and not replacing an entered message. Default build topic on new page only if no existing explicit selection (ensure it is applied when the static form is initially enabled); user can still change or clear it. No API or SES changes. Breadcrumb nav must not break mobile menu binding (target `#site-nav` instead of first nav).
4. `src/seo-document.ts`: renderDocument(language, page = 'home'); use root-relative `/assets/...` or a depth-aware equivalent for all assets, because current relative assets break on nested English URL. Static HTML contains full localized copy, correct SEO and non-JS navigable links. Keep initial form controls disabled until app bindings attach; no personal-data GET submission. No new remote script sources or inline-script/CSP exceptions.
5. `scripts/build.ts`: iterate route registry; generate `dist/index.html`, `dist/en/index.html`, `dist/desarrollo-de-software/index.html`, `dist/en/software-development/index.html`. Build sitemap from page pairs; preserve 404 document, licenses, assets, config files, safe artifact allowlist, production config validation, no source/secrets/maps. Keep analytics frame separate and noindex.
6. `src/app.ts`: current code unconditionally normalizes `location.pathname` using `languagePath(lang)`, renders only home, and uses homepage SEO in `updateMetadata`. Fix initial load, language toggle, popstate and metadata with page identity. Update canonical, title, description, all OG fields and reciprocal alternate links when applicable. Preserve hash, existing draft/optional details, focus, language events, sending lock and consent behavior during same-page language switch. Cross-page links should perform native document navigation; no SPA router needed. Do not put draft text in URLs/localStorage. Use explicit page IDs rather than infer from language. Invalid routes must not silently become home. Keep existing modifier-click behavior, menu Escape handling and mobile dock.
7. Analytics: current `src/analytics-frame.ts` computes `page_location` and `page_title` from language alone; merely adding page-specific HTML will misattribute events. Add an enumerated `page?: 'home'|'software'` field to the event policy, and propagate from `src/app.ts` and `src/analytics-ui.ts` for initial/consent-grant page views, language change, contact open, service view and accepted lead. Validate it both at parent and frame event boundaries; derive canonical location and localized title only from registry, with backward-compatible home default if needed. Never pass actual URLs, queries, referrers, user data, contact fields or campaign IDs. Keep existing service_view `service:'build'` for software-page entry, once per actual page visit per documented policy (no pre-consent replay or duplicate on rerender; page_view is sufficient for page visits if service_view semantics are unclear). Retain allowlisted events and `generate_lead` only after accepted contact, no double count. Consent denial/withdrawal must keep form functional and disable analytics, no GA requests/cookies before opt-in, no ads signals or attribution expansion. Do not create a second GA4 tag or conversion. Preserve production-host gate and no local collection.
8. Hosting: add explicit 301 redirects for noncanonical no-slash and `/index.html` aliases for both new service paths if needed for Amplify canonicalization; preserve www/legacy home rules and final `404-200` rewrite. If handling service `?lang` URLs at hosting level, define exact same-page locale targets ahead of catch-all; otherwise ensure browser resolution matches canonical page without home redirection. Prefer no extra aliases. Unknown routes must retain real 404, no global SPA 200 fallback. Update `scripts/configure-hosting.ts` guarded allowlist to recognize the exact pre-change current rule set (the existing `initialSeoRules` is derived from the new rules, so would otherwise reject the valid deployed prior configuration). Update pre-apply future guard to verify both new HTML documents with self-canonicals before changing hosting rules, maintain repository/account checks, exact rule readback, backups and fail-closed behavior. Unit-test only; no apply. Document future deployment sequencing and approved owner verification; no production changes in this task.
9. Update README and roadmap/SEO documentation with new routes, internal linking and checks; respect open PRs #15 and #24. The proposed Tuxtla campaign still targets homepage in PR #24: note new Spanish route as a candidate only after owner approval and live validation; no change to campaign or spend. No claim of Ads attribution.

## 5. Acceptance and test matrix

| Area | Required validation |
|---|---|
| Static output | Four pages exist; correct H1, all copy, single H1, ES/EN parity, navigation, working root assets, no JS needed for reading; build allowlist updated with exactly intended files. |
| Routing | Direct load and refresh both new pages; language switch retains software page, correct localized path and anchor; homepage locale behavior/legacy aliases unchanged; back/forward and explicit `lang` precedence tested; unknown paths not normalized to home. |
| SEO | Every page has self-canonical, correct title/description, reciprocal same-page alternate pair and x-default, matching OG URL/locale/title and sitemap entries; no query or redirect/404/analytics URLs in sitemap. |
| Contact | CTAs reach the shared form and select `build` without clearing text, user can change/clear topic; no-JS form is disabled; local no endpoint unavailable; mock success, validation errors, retry, timeout, duplicate guard, draft preservation and language switch while pending; no actual deliveries. |
| Analytics | Mock consent lifecycle, before/after opt-in, denied/revoked and local-host cases; canonical route attribution in frame for both pages/languages; no duplicates, raw URL/query/referrer, PII or ads parameters; only accepted inquiry yields one lead. |
| Mobile and accessibility | Existing Android Chromium and iPhone WebKit projects, desktop keyboard pass, 320px layout, no horizontal scroll, primary CTA full width, correct nav/menu focus, FAQ semantics, contrast, touch targets, sticky dock not covering form/consent, 200% zoom and reduced motion. |
| Hosting/security | Exact old rules migration, canonical 301 aliases, idempotent target rules, rejection of unexpected rules, genuine 404, unchanged headers/CSP/cache and no new trackers; no credentials/source maps in output. Local server is not proof of Amplify behavior. |
| Regression | All existing homepage, contact, SEO, hosting, security, consent and browser tests pass. No unrelated changes. |

Suggested test files: `tests/seo.test.ts`, `tests/build.test.ts`, `tests/site.test.ts`, `tests/browser-flow.test.ts`, `tests/analytics-policy.test.ts`, `tests/analytics-frame.test.ts`, `tests/hosting-redirects.test.ts`, relevant existing launch/security tests, and `browser-tests/software.spec.ts`. Review `browser-tests/live.spec.ts` before running; it may target live infrastructure. Use only local/synthetic browser fixtures for this task, never a live suite with external side effects. Inspect existing runner instructions and test configuration first.

From repository root (Node 24; do not change lockfile):

```sh
npm ci
npm run check
npm test
npm run build
# Install Playwright browser binaries if missing, with owner-approved environment access.
npx playwright install chromium webkit
# Run local-only browser tests (adjust explicit file list after checking existing fixtures).
npm run test:browser -- browser-tests/software.spec.ts
# Include existing local-only regression tests explicitly after verifying target isolation.
git diff --check
```

Use a local static server or Playwright fixture for `dist`; verify nested URLs and no real network submission; mocks for Turnstile/API/GA4. Do not run hosting apply, Amplify build/deploy, live contact or ad tests. A future authorized release must verify actual HTTP status, redirects, canonical metadata, sitemap and real 404 on Amplify, plus owner-approved test inquiry and consented GA4 receipt; then submit sitemap/inspect URLs in Search Console. Indexing and ad attribution are not established by local tests.

## 6. Codex handoff / definition of done

Implement the above locally from the current baseline after checking for work newer than the reviewed head. Start with a plan and tests; preserve existing site behavior. Deliver a local diff and a concise report containing base SHA, changed files, test commands/results, representative mobile/desktop screenshots or local preview paths, independent review findings (or explain unavailable reviewer), any unresolved blockers and release-only verification checklist. Do not push, merge, deploy, modify external settings or activate advertising. Do not mark unrun tests as passing. If newer work overlaps, adapt it rather than creating a duplicate page or silently overwriting local changes. End with a clear separation of implemented local work vs pending owner approval and production validation.
