# Coca-Cola Argentina · redesign concept (React + Vite)

Unofficial redesign of [coca-cola.com/ar/es](https://www.coca-cola.com/ar/es), rebuilt section by section.
It is a design concept, not a Coca-Cola product: logos, photos and copy belong to The Coca-Cola Company and are used
here only for an internal design exercise.

**Done so far:** home (product selector), the whole **Brands** section (`/brands`, one page per brand and its sub-pages) the **Navidad** page (`/navidad`), **Juntos en Todas** (`/juntos-en-todas`), **Coca‑Cola y tus comidas** (`/coca-cola-y-tus-comidas`) **Coke Studio** (`/coke-studio`), **Social** (`/social`), **Sustentabilidad** (`/sustainability`) and **Aliados por el agua** (`/sustainability/aliados`), plus a new Christmas-and-sharing home hero.
**Next:** the remaining sections of the official site (they currently link to coca-cola.com).

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # static site in dist/
npm run preview    # serves dist/ on http://localhost:4173
```

Requires Node 20.19+ (Vite 8). The site uses a hash router and relative asset paths, so `dist/` opens from any folder or
static host without server rewrites.

## Pages

| URL (after `#`) | Page |
|---|---|
| `/` | Home: product selector, promotions, brands, impact, Coke Studio |
| `/brands` | Brand index: category tabs (all / alcoholic / carbonated / hydration) and a sort control |
| `/brands/coca-cola` | Brand page: product hero, campaigns, products with nutrition info |
| `/brands/fanta`, `/brands/fanta/productos` | Brand page and product line |
| `/brands/sprite`, `/brands/sprite/productos` | Brand page (carousel, recycling steps) and product line |
| `/brands/powerade`, `/brands/smartwater` | Brand pages with all flavours / sizes |
| `/brands/ades`, `/brands/ades/frutales`, `/brands/ades/semillas`, `/brands/ades/semillas/almendra`, `/brands/ades/semillas/soja` | AdeS hub and its lines |
| `/navidad` | Christmas page: animated hero (snow, string lights), interactive toast, brand Christmas timeline (one illustrated stage per milestone), Promo Vasos (zone tabs, days left) and El Regalo Más Esperado (ended), and a share-card maker (WhatsApp / copy) |
| `/juntos-en-todas` | Juntos en Todas campaign page: photo hero, scroll-lit manifesto, click-to-load videos (nothing from YouTube loads before the click), a "Completá la frase" rolling-phrase maker (WhatsApp / copy), animated awards counters, campaign card and social links |
| `/coca-cola-y-tus-comidas` | "El mundo puede esperar" page: photo hero, working pause timer (ring + dimmed "pause mode"), three moment cards that download a real `.ics` calendar event and offer a WhatsApp invite, and a local-only survey |
| `/coke-studio` | Coke Studio page: stage-style dark design, promo carousel, video lightbox (YouTube loads only after the click), a "Armá tu beat" 4-track step sequencer with synthesized WebAudio, and the artist list |
| `/social` | "La gente es importante": SVG crowd with a "Sumá tu gesto" interaction, horizontal accordion of the four social focus areas, verified Argentina programmes (ProgramON, 5by20) and the two global report cards |
| `/sustainability` | Sustentabilidad: tabbed pillars (water, packaging, emissions) with animated goal counters, honest goal visualisations (all global 2035 targets, drawn as goals not progress) and an accessible accordion with the official text and footnotes |
| `/sustainability/aliados` | Aliados por el agua: water-themed hero with ripples, a tank that fills while you scroll, triple-impact flip cards, a vertical "ruta del agua" of verified projects and the allied organisations |
| `/brands/schweppes` | Age gate (as on the official site). After confirming 18+ it shows 6 flavours with formats, built only from the public catalogue of tienda.coca-cola.com.ar (the gated official page is never accessed) |

Paths mirror the official site (`/ar/es/brands/...`) so later sections can keep the same structure.

## What was improved over the official pages

- One consistent hero everywhere: the animated product selector (colour, giant word, bottle and copy change together).
- Typography: Bricolage Grotesque (headings) + Figtree (text), self-hosted through `@fontsource-variable` (no CDN).
- Header mega menus: "Descubrí" and "Impacto" open image cards with the official descriptions, "Comprar" opens a list with icons; keyboard, touch and an accessible mobile menu.
- Brand ribbon on the home: every brand in its own colour, each one a link.
- Promotions: a bold red card for the current promo and a dimmed card with a "Finalizada" stamp for the ended one.
- Brand index: working filter **and** sort (the official page promises a sort order but has no control).
- Ended promotions are shown dimmed with a "Finalizada" label instead of looking active.
- Nutrition and ingredient text lives in native `<details>` accordions; breadcrumbs and secondary navigation on every page.
- Fixed official-site slips: typos ("Pobrá", "bebia"), the broken AdeS YouTube link, wrong image alt texts.
- Every product colour pair (background / text) meets WCAG AA (lowest ratio 4.67:1); `prefers-reduced-motion` is respected; interactive elements are at least 40 px tall on phones (checked with the probes in `research/`).

## Structure

```
src/
  data/products.js        home selector products, brand logos, shared constants
  data/catalog.js         30 products, brand index categories, page tree for /brands/*
  data/nutrition.json     descriptions + legal/ingredient text (generated, see research/)
  components/             Selector, Header, Layout, PageHero, BrandParts, Sections
  pages/                  Home, BrandsIndex, BrandRoute (brand / hub / line / age gate), NotFound
  hooks/useReveal.js      scroll-reveal
  styles.css              all styles (fonts are imported in main.jsx)
public/images/            product cut-outs, banners, logos
research/                 crawl, image-processing and browser-probe scripts (dev tooling, not part of the build).
                          `research/pages` (extracted content) is versioned; `research/raw` (official HTML) and
                          `research/assets` (original photos) are not: re-download them with the scripts if needed.
design/                   the HTML design sketches made on the gentle-design canvas before building (reference only)
odd/tasks/                feature specs and task log
```

To add a product: put a transparent image in `public/images/`, add a `P(...)` entry in `src/data/catalog.js`
(background / ink colours with ≥ 4.5:1 contrast) and list its id in the right page of `PAGES`.

## Content notes

- Names, taglines, descriptions, ingredients and legal text come from the official pages (`research/extract.mjs` →
  `research/build-nutrition.mjs`); nothing was invented.
- Product images were cut out from the official packshots (`research/mkproc.mjs`).
- The official countdown (Lollapalooza) shows placeholder zeros, so it is not reproduced.
- Schweppes names, formats and features come from the public store catalogue; the store photos carry a red "x6" badge that `research/mkproc.mjs` (mode `badge`) removes. Two cut-outs keep a tiny leftover at the edge.
- Header menu descriptions are short adaptations (Argentine voseo) of the official page copy.
