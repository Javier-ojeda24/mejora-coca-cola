# Coca-Cola Argentina — redesign sketches (brief)

Source: https://www.coca-cola.com/ar/es (scraped 2026-12-28). Language: es-AR (voseo). Artboards: 1440 px wide desktop, with a responsive fallback (<=800px stacks to one column).

## Real site data (use ONLY this content; never invent promos, prices, dates, product claims)

Top nav (real): Marcas | Descubrí > Navidad, Coca-Cola y tus comidas, Juntos en Todas, Coke Studio | Impacto > Sustentabilidad, Social, Aliados por el agua | Comprar > tienda online (tienda.coca-cola.com.ar), "Coca-Cola en tu casa (CÓRDOBA)", Tiendas | Registrate | Iniciar sesión. Country: Argentina.

Hero carousel (2 slides):
1. "¡La espera terminó!" — "En estas fiestas, conectá con la magia y creá recuerdos inolvidables." CTA "Sumate". Image: hero-navidad.jpg (red gradient on the left ~45%, family toasting on the right).
2. "El resto puede esperar" — "Lo ‘urgente’ puede esperar, disfrutar juntos no". CTA "Descubrir" (-> Coca-Cola y tus comidas). Image: hero-comidas.jpg (family cooking, bottle bottom right).

Promociones:
- "El Regalo Más Esperado" — "¡La promoción llegó a su fin! Pero todavía podés canjear tus premios y conocer a los ganadores del último sorteo." CTA "Conocé a los ganadores". Image promo-regalo.png (red, car, baked-in title). STATUS: ENDED.
- "Promo Vasos" — "Coleccionalos y disfrutá las fiestas." CTA "Conseguí los tuyos". Image promo-vasos.jpg (red, two cups).
Experiencia Coca-Cola Argentina:
- "Coke Studio" — "Te traemos lo mejor de la música." / "Sesiones exclusivas, colaboraciones únicas y más." CTA "Explorar". Image coke-studio.jpg (square, black/red, Lollapalooza Argentina).
Nuestras Marcas (7, "Ver más" -> /brands): Coca-Cola, Fanta, Sprite, Schweppes, Ades, Powerade, Smartwater.
Footer (real): Sobre Nosotros (Nuestra Compañía, Sala de Prensa, Nuestra historia, Trabaja con nosotros) | ¿Necesitas Ayuda? (Mapa del sitio, Contáctanos) | Legal (Términos de Uso, Configuración de cookies, Aviso de privacidad del consumidor, Aviso de cookies) | Redes: Facebook, Instagram, Youtube, LinkedIn | "© 2026 The Coca‑Cola Company. Todos los derechos reservados."

## Problems found on the current site (the sketches must fix these)
1. The ended promo ("El Regalo Más Esperado") sits in the top promo slot with the same weight as a live one; ended vs. active is not distinguished.
2. "Comprar" (the commercial goal) is buried in a dropdown, with a city-specific item ("CÓRDOBA") mixed in.
3. "Impacto" (Sustentabilidad, Social, Aliados por el agua) has no presence on the home page at all; only a nav label.
4. Brands are the last thing before the footer, text-less, just a "Ver más".
5. The hero is a 2-slide auto carousel: only one message visible at a time, vague headline ("¡La espera terminó!" says nothing about what ended).
6. Seasonal Christmas content dominates the home; no persistent structure when the season ends.

## Assets (in ./assets, use via {{IMG:file}} placeholders in the .src.html, then run embed.js)
hero-navidad.jpg (1338x753), hero-comidas.jpg (1338x753), promo-regalo.png (767x575), promo-vasos.jpg (767x575), coke-studio.jpg (1024x1024), logo-cocacola.svg (red #F40000 wordmark, viewBox 190x63), logo-white.svg (Coca-Cola Company white wordmark, viewBox 249x40, footer on dark), logo-company.svg (same, black), coca-cola-logo-arg.png (500x369), fanta_logo.png (300x214), Sprite.svg (green #02963A), sprite-logo.png (750x750), Logo_Schweppes.png (720x629), ades_logo_enhanced.png (956x956), logo_pwd.png (Powerade 500x300), smartwater-logo_750x750.png. Logos are real brand assets: do not recolor or distort them; keep clear space. Use object-fit: contain and alt text.

## Brand tokens (real, from the site's design-token CSS)
Brand red #ea0000 (icons) / #F40000 (logo); black #000; white #fff; greys #353535 #4f4f4f #6c6c6c #a5a5a5 #bdbdbd #d5d5d5 #eeeeee. The site uses a high-contrast serif for promo headlines ("El Regalo Más Esperado") and a sans for UI. Only system font stacks are allowed here: sans = system-ui,-apple-system,"Segoe UI",Roboto,Helvetica,Arial,sans-serif ; serif = Georgia,"Times New Roman",serif.

## Hard rules for every artboard (from the gentle-design skill)
- ONE self-contained HTML file: inline CSS/JS/SVG, system fonts only, no external URLs/CDNs/remote images/scripts (href links to real site URLs are fine as plain anchors; use https://www.coca-cola.com/ar/es/... for site paths and the real store URL).
- Images only via {{IMG:...}} -> data URI by embed.js. Final file must stay under ~2.5 MB.
- Semantic landmarks (header/nav/main/section/footer), one h1, WCAG AA contrast (white on #ea0000 is 4.67:1: OK for >=14px bold or normal text; never put grey text under 4.5:1), visible :focus-visible outlines, 44px touch targets, `prefers-reduced-motion` respected for any motion, a "skip to content" link.
- Show states: a hover/focus state for buttons and cards; ended-promo state where relevant.
- Realistic es-AR copy only from the data above (you may write short UI labels, e.g. "Ver todas las marcas", but no fake promos, prices, dates, stats or testimonials).
- Add a small unobtrusive "Boceto de rediseño · no oficial" tag at the very bottom (inside footer) in each artboard.
- No lorem ipsum. Make the three directions differ in STRUCTURE and visual strategy, not only color.
- Self-check before reporting: `node --check` any inline script, confirm no `http` src/url() outside anchors, confirm the page weight, and list contrast pairs you used.
