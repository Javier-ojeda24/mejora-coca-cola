# design-hub REVIEW · coca-cola-ar-web (whole site) · read-only on src/ and public/

Verdict: a strong, brand-led build whose real defects are small and fixable: red text that misses 4.5:1 on every page, 12px carousel targets, and a tracked-caps plus glow habit that makes the campaign pages read as template.

## (a) Skills and phases

| Phase | Skill | Status |
|---|---|---|
| 0 Brief | design-hub | Done from the user brief and README.md (unofficial concept, React+Vite, HashRouter, Spanish copy from the official site). |
| 1 Direction | unslop | Read SKILL.md, references/signs.md, tokens.md. Run as a light-slop audit (brand-led polish, no redesign, no edits). Passes checked by hand: see below. Not run: story video, image generation, rtl.md/cjk.md (page is Spanish). |
| 2 Review | unslop-anything review | Read SKILL.md, reference/web.md, tells.md, report.md, performance.md, profiles.md, chart.md. Ran detector, DOM probe, screenshots. Skipped: treat/style (review only), record.js and follow-up (no prior visit), hook.js, fresh-look sub-agent, and writing a visit to .unslop-anything/ (outside the allowed write scope). |

Checks actually performed:
- Detector: `detect.js src --platform web` (exit 2, 142 findings) and `detect.js dist --platform web` (exit 2, 13 findings, minified bundle, mostly react-router strings).
- DOM probe (dom-probe.js) at 1440x900 and 390x844 on all 13 routes. Results: 0 unnamed controls, 0 clipped text, 0 horizontal overflow (scrollWidth = innerWidth everywhere), 0 images without alt, one h1 per page, 0 clickable non-controls.
- Screenshots: 194 PNG slices in research/design-hub/shots/ (d-*, m-*). Coverage 100% of page height on every route. Viewed: 1440 heroes of all 13 routes, mid-page slices for navidad, cokestudio, aliados, social, home; mobile heroes for home, navidad, cokestudio, comidas, aliados, juntos, brands.
- Unslop passes by hand: color (probe contrast + detector gradient/glow), icons (scan: no emoji icons; only © and ®), copy (scan: exclamations in data files, hype-word grep: none), type (tracked-caps and weight scan), layout (overflow and clipping at both widths), details (token-sprawl scan), visuals (read the heroes; no generated images), motion (no transition:all; reduced-motion global rule at styles.css:116 and home.css:167; looping animations listed).
- Not performed: spacing on the 4px grid (no measurement), 768 and 1920 widths, 200% zoom, keyboard tab-through, screen reader, interactive flows (carousels, age gate submit, forms, share card, sequencer, menus), reduced-motion render, Lighthouse, any performance profiling.

## (b) Scores (0-4 per dimension; ~ = from rendered view only, no keyboard or screen-reader test)

Dimensions: T Task path · Tr Truth · N~ Native fit · S~ States · A~ Access · Sp Specificity

| Page | T | Tr | N~ | S~ | A~ | Sp | Total |
|---|---|---|---|---|---|---|---|
| / | 3 | 3 | 3 | 3 | 2 | 3 | 17 |
| /brands | 3 | 3 | 3 | 2 | 2 | 3 | 16 |
| /brands/coca-cola | 3 | 3 | 3 | 3 | 2 | 3 | 17 |
| /brands/fanta | 3 | 3 | 3 | 3 | 2 | 3 | 17 |
| /brands/sprite | 3 | 3 | 3 | 3 | 2 | 3 | 17 |
| /brands/schweppes (age gate) | 3 | 3 | 3 | 3 | 3 | 2 | 17 |
| /navidad | 3 | 3 | 3 | 3 | 1 | 3 | 16 |
| /juntos-en-todas | 3 | 3 | 3 | 3 | 2 | 3 | 17 |
| /coca-cola-y-tus-comidas | 3 | 3 | 3 | 3 | 2 | 3 | 17 |
| /coke-studio | 3 | 3 | 3 | 3 | 2 | 4 | 18 |
| /social | 3 | 3 | 3 | 3 | 2 | 3 | 17 |
| /sustainability | 3 | 3 | 3 | 3 | 3 | 3 | 18 |
| /sustainability/aliados | 3 | 3 | 3 | 2 | 2 | 3 | 16 |
| **Site (mean 16.9)** | 3 | 3 | 3 | 3 | 2 | 3 | **17/24 Outpatient** |

Performance: Not profiled. Static leads only: public/images is 9.6 MB in 120 files; public/images/promo-regalo.png is 419 KB PNG; no Lighthouse run.

## (c) Detector findings (src, 142 in 15 of 43 files: 2 noticeable, 140 minor)

| Rule | Count | Top file:line |
|---|---|---|
| tracked-caps-label | 43 | aliados.css:10, aliados.css:47, navidad.css:7, home.css:10 |
| glow-shadow | 36 | aliados.css:115 (blue route glow), cokestudio.css:97, home.css:26, navidad.css:118 |
| hover-scale | 32 | styles.css:22 (every .btn lifts and scales), styles.css:197, aliados.css:60 |
| animate-layout | 9 | aliados.css:69 and :193 (tank height), styles.css:64 (ring width/height keyframes) |
| status-dot | 6 | home.css:11 (glowing kicker dot), styles.css:265 (carousel dots) |
| token-sprawl | 5 | navidad.css:183, social.css:207, styles.css:298 |
| template-punctuation | 4 | components/HomeHero.jsx:169, components/Sections.jsx:169, pages/Sustentabilidad.jsx:415 |
| count-up | 3 | pages/JuntosEnTodas.jsx:439, pages/Social.jsx:322, pages/Aliados.jsx:276 |
| slop-gradient (noticeable) | 1 | cokestudio.css:37 (red to pink equalizer bars, a moment; keep or soften) |
| focus-removed (noticeable) | 1 | navidad.css:159 (outline:none on radio; label ring at :158 mitigates) |
| invented-stat | 1 | pages/Sustentabilidad.jsx:165 is a false positive: labelled "Meta 2035" at :173 |
| reduced-motion | 1 | sustentabilidad.css:17 is a false positive: global rule styles.css:116 |

Probe leads that were checked and dismissed: "¡Salud!" 1:1 (144px watermark), "Ver marca →" 1:1 (opacity 0 at rest, see P2-6), Comidas orange "●" 2.28:1 (decorative aria-hidden marquee), Social "Diversidad…" 1:1 (probe artifact), Sustentabilidad "100 %" (labelled as 2035 goal).

## (d) Prioritised fix list (group by file for disjoint batches)

### P1 · blocking or a11y

1. **Red text fails 4.5:1 on every page.** #f20000 vs white = 4.4:1. Affects the header "Comprar" button (probe: rgb(242,0,0) on white, 4.4:1, every route), hero copy on red (home "Marcas", "Descubrí más", "Fiestas · Compartir · Coca-Cola" 4.04:1, navidad "Marcas" and "Coca-Cola AR"), (the Schweppes gate probe had 0 contrast fails). Screenshots: d-home-00, d-navidad-00. Fix: use the palette's own #ea0000 (4.67:1 with white, already used on /brands and the Ver marca links) for text on white and for small text on red, or keep #f20000 only for backgrounds with text at 18.66px bold or 24px. Do not change the brand red as a surface.
   Files: src/styles.css (header .btn and .nav__btn colour, .btn--red), src/home.css:3 (.hmhero background and text), src/navidad.css:2 (.xmhero), src/home.css:129 and :132 (mobile hero).
2. **Navidad gold text on red fails and carries key info.** "FIESTAS 2026" #ffd166 on #f20000, 3.05:1 at 14px (navidad.css:7). The promo validity line "Del 2/11 al 31/12/2026 o hasta agotar stock" is #ffd166 on #e60000, 3.34:1 at 15px (navidad.css:130; data in src/data/navidad.js:82 and :91). Screenshot d-navidad-03. Fix: lighten to #fff1c2 (or #fff with weight 800) and check with the probe to 4.5:1. Files: src/navidad.css:7, :130, :165 (status #ffe6a8, verify).
3. **Carousel dots are 12px targets.** `.car__dots button{width:12px;height:12px}` (styles.css:265; BrandParts.jsx:116 "Ir a la diapositiva 1..3" flagged at 12x12 and 16x16 on /brands/sprite). Fix: keep the 12px visual with a 24px hit area (padding or ::after), so WCAG 2.5.8 is met. Files: src/styles.css:264-266, src/components/BrandParts.jsx:116.

### P2 · clear AI tells or real UX defects

4. **Comidas mobile hero: body copy over a busy photo.** The shade is horizontal (comidas.css:20, 90deg gradient), so at 390px the lead and breadcrumb sit over the man's shirt. Screenshot m-comidas-00. Fix: add a mobile media query with a stronger overall scrim (about rgba(42,20,16,.6) across the hero). File: src/comidas.css:20.
5. **Three identical "Reservar momento" buttons.** Comidas.jsx:265-266 with the same accessible name (probe dupNames x3). Fix: aria-label "Reservar momento: {m.title}" or a visually hidden span. File: src/pages/Comidas.jsx:265.
6. **"Ver marca →" is invisible at rest on desktop.** `.bcard__go{opacity:0}` (styles.css:204), revealed only on hover or focus (:205); visible on hover:none (:206). Mouse users get no cue on the card. Fix: opacity .7 at rest, full on hover. Files: src/styles.css:204-205, src/pages/BrandsIndex.jsx:98.
7. **Navidad promo art cropped mid-word.** The baked text "Coleccionalos y disfrutá las fiestas" is cut at the panel edge (screenshot d-navidad-03). Fix: change object-position or re-export the asset so the text fits the left half. File: src/navidad.css:118-120 (.xmvasos__img); asset from src/data/navidad.js.
8. **Radio focus ring removed.** `.xmchoice input:focus-visible{outline:none}` (navidad.css:159). The label ring at :158 uses :has(), which older Firefox and Safari lack, so those users get no focus. Fix: drop line 159 or add a focus style on a sibling. File: src/navidad.css:158-159.
9. **Eyebrow labels in tracked caps, everywhere.** 43 detector hits, e.g. "UNA EXPERIENCIA ÚNICA…", "FIESTAS · COMPARTIR…", "LA RUTA DEL AGUA". Fix: sentence case at 14-16px with letter-spacing 0 to .02em; keep uppercase for display headings (brand). Files: src/home.css:10; src/navidad.css:7,50,122,137,148,172,176; src/juntos.css:9,45,125; src/social.css:9,39; src/aliados.css:10,47,84,101,105,155; src/sustentabilidad.css:9,86,96,107,142,187; src/cokestudio.css:12,42,149,193; src/comidas.css:57,89; src/styles.css:94,157,171,235,243,254,359,376,387; src/components/Sections.jsx:173.
10. **Glowing UI dots and route nodes.** Kicker dot with infinite twinkle and glow (home.css:11, `hmtw`). Route nodes with blue glow (aliados.css:115, :122). Fix: drop glow shadows and the infinite loop on UI dots; keep the holiday lights as the moment. Files: src/home.css:11; src/aliados.css:115, :122; src/cokestudio.css:144.
11. **Unlit route stops look faded.** Aliados "ENTRE RÍOS" and similar stops are dimmed (screenshot d-aliados-04); contrast not measured (probe unchecked 70). Fix: measure after reveal with the probe; keep text at 4.5:1 and dim only the dot. File: src/aliados.css:116-126.
12. **Dead keyframes.** `@keyframes hmbeat` (home.css:37) is never used. Remove. File: src/home.css:37.
13. **Layout-animating loops.** Aliados tank height on scroll (aliados.css:69, :193) and the pick ring (styles.css:64) animate width or height. Fix: transform scaleY or scale. Files: src/aliados.css:69, :193; src/styles.css:62-64.
14. **Decorative numbering.** "01 02 03 04" over the social areas ("Nuestras áreas sociales de interés") are categories, not steps. Fix: drop the numerals. File: src/social.css and src/pages/Social.jsx (area cards).

### P3 · polish

15. **Exclamations in CTAs and UI copy (Ask first: brand copy from the official site).** "¡Destapá la magia!" (src/components/HomeHero.jsx:197); "¡Salud! Llevamos N brindis." (HomeHero.jsx:209); "¡Ir ahora!" (src/data/cokestudio.js:86, :96); "¡Jugá ahora!" (:77); "¡Tenelas ahora!" (:65); "¡Reviví los Mejores Momentos!" (:129); "¡Tome con responsabilidad!" (src/pages/BrandRoute.jsx:244). If the user agrees: drop "!" from CTAs only.
16. **Motion by habit.** `.btn:hover{transform:translateY(-3px) scale(1.03)}` (src/styles.css:22) and card lifts with rotation (src/aliados.css:60, :170; src/social.css:135; src/comidas.css:123, :143; src/cokestudio.css:182; src/juntos.css:147). Fix: colour or shadow on hover, keep the press scale.
17. **Glow and radial washes behind content (Ask first: brand atmosphere).** Schweppes gate red radial (d-brands-schweppes-00), brand heroes (d-brands-coca-cola-00), aliados blue radial (d-aliados-04). Soften to a flat tone only if the user wants.
18. **Template punctuation.** "Fiestas · Compartir · Coca-Cola" kicker (src/components/HomeHero.jsx:169); "Agua · Envases · Emisiones" eyebrow (src/pages/Sustentabilidad.jsx:415); arrows glued to CTAs ("Armá tu tarjeta →", "Ver marca →", "Descubrí más ↓"). Fix: plain text, arrows only as icons.
19. **Mixed-case legal name.** "UNA EXPERIENCIA ÚNICA DE THE COCA-COLA COMPANY" uppercases "The" (src/data/juntos.js:5-6; src/juntos.css:9). Fix: text-transform none on the name span.
20. **Favicon 404 on each load.** index.html has no icon link; console error for /favicon.ico on home and comidas. Fix: add a favicon under public/ and a link in the index.html head (public/ was read-only for this review).
21. **Count-up on stats.** src/pages/JuntosEnTodas.jsx:384-390 (starts at 0 on view), src/pages/Aliados.jsx:188, src/pages/Social.jsx:322. Figures are real. Ask first: keep, or show the final value.
22. **Equaliser gradient.** Red to pink hue gradient in src/cokestudio.css:37. Keep as a moment, or soften to one hue.
23. **Looping ambient motion.** Home bottle float (src/home.css:52), can bob (src/styles.css:67), snow and lights. Covered by reduced-motion (src/styles.css:116, src/home.css:167). Keep; note only.
24. **Heavy image.** public/images/promo-regalo.png is 419 KB PNG; convert to webp or avif. Performance not profiled.

Ask first (not changed): on 390px the "Comprar" CTA lives only inside the burger menu (m-home-00), a navigation choice. The Schweppes age gate is a legal gate: keep.

## Worth keeping
- Home product selector and the Navidad hero: specific, real photos, strong.
- Comidas clock illustration, Coke Studio stage, Sustentabilidad with goals labelled "Meta 2035" (honest, not progress).
- Juntos click-to-load YouTube (privacy), skip link, one h1 per page, 0 missing alt, focus ring (src/styles.css:4), global reduced-motion rule.
- No horizontal overflow at 390 or 1440.

## Not checked
- Keyboard tab order, screen reader, 200% zoom, 768 and 1920 widths, interactive flows (carousels, gate submit, forms, share card, sequencer, menus), reduced-motion render, Lighthouse, any performance profile.
- Spacing on the 4px grid (not measured).

## Cleanup and limits
- Chrome: 0 headless processes left. One leftover profile from the first, crashed capture run: C:\Users\richa\AppData\Local\Temp\cprof-qa-kgrNPY (72 MB). The sandbox blocked a recursive delete, so remove it manually.
- Scratch scripts: C:\Users\richa\AppData\Local\Temp\design-hub-qa\ (capture.mjs, scan.cjs; no profile data). Remove manually.
- Dev server on 127.0.0.1:5173 was already running (HTTP 200); this review neither started nor stopped it.
- Outputs: research/design-hub/report.md, detect-src.json, detect-src.txt, detect-dist.json, probe-summary.txt, shots/ (194 PNG + probe-d.json, probe-m.json).
