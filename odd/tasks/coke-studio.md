# Página "Coke Studio" (/coke-studio)
Proyecto `coca-cola-ar-web` (React + Vite). Sección del sitio oficial tras Marcas, Navidad y Juntos en Todas.
La investigación está resumida abajo (el explorador era de solo lectura y no guardó archivos: el writer baja las imágenes).

## Specs
- S1: "tambien seguir con https://www.coca-cola.com/ar/es/offerings/coke-studio ... siguiendo el estilo que venimos realizando en las anteriores"
- S2: (criterio del usuario en secciones anteriores) "con un diseño que siga con la app ademas que sea estilo ... con animaciones y transiciones donde se vea lo que es la marca"
- S3: (idem) "poner una img real buscar cual es el mejor para eso"
- S4: (idem) "que la fuente no se diga" (ningún "Fuente: ..." ni nombres de medios en la página)
- S5: (idem) "que este lo mejor de coca cola"

## Tasks
- T1 (S1-S5) [PENDIENTE]: Página `/coke-studio` + datos + estilos + imágenes. Ruta: gentle-ai-worker. El parent hace el cableado (App.jsx, main.jsx, Header.jsx, README.md): NO tocar esos archivos.
- T2 (S1-S5) [PENDIENTE]: QA visual y funcional. Ruta: gentle-ai-explore.

## Material oficial (copy exacto, de coca-cola.com/ar/es/offerings/coke-studio y subpáginas)
Subnav: Coke Studio · Promociones · Experiencias · Lista de 2026.
1. Tarjeta de campaña: H2 "Lollapalooza 2026 llegó a su fin" / "**Gracias por ser parte de esta experiencia**" / "Vivimos días llenos de música, energía y momentos inolvidables. Gracias por acompañarnos y hacer de esta edición algo único." Imagen: `ar/es/offerings/coke-studio/lollapalooza-trivia-2026/lollaar26_campaigncard_cokestudio_desktop_1280x1024.jpg` (móvil `..._mobile_1198x898.jpg`).
2. H2 "Más de Coke Studio" (carrusel de 4):
   - "Dale estilo a tu pantalla con el fondo de Karol G" – "Este es el regalo que todo verdadero fan de Karol G debe tener." CTA "Conseguilo ahora" → /roster/karol-g/karol-g-promo-wallpaper · img `global/central/offerings/coke-studio-2024/general-card_cokestudio2024_karol-g-wallpaper_generic.jpg`
   - "Tu pantalla con el fondo de Peggy Gou" – "Dale un remix a tu pantalla al estilo Peggy Gou." CTA "Conseguila ahora" → /roster/peggy-gou/peggy-gou-promo-wallpaper · img `ar/es/offerings/coke-studio-24/general-card_cokestudio2024_peggy-gou-wallpaper_generic_light.jpg`
   - "Autógrafo digital de Peggy Gou" – "Tené tu foto autografiada de la artista." CTA "Conseguila ahora" → /roster/peggy-gou/peggy-gou-promo-autograph · img `ar/es/offerings/coke-studio-24/general-card_cokestudio2024_peggy-gou_ar_mx_cl_without_product.png`
   - "Foto digital autografiada de NewJeans por Coke Studio" – "¡Descargá tu regalo! Fotos de Coke Studio firmadas por NewJeans!" CTA "¡Tenelas ahora!" → /roster/newjeans/newjeans-promo-autograph · img `ar/es/offerings/coke-studio-24/general-card_cokestudio2024_new-jeans-autograph-generic.jpg`
   (Los CTAs apuntan a `https://www.coca-cola.com/ar/es/offerings/coke-studio` + la ruta indicada; enlaces externos.)
3. H2 "Experiencias" (3 tarjetas):
   - "La carrera de Peggy Gou a Puglia: el juego" – "Ayudá a Peggy a "Encontrar el camino" a su evento en vivo de Coke Studio. ¡Esquivá obstáculos, recogé power-ups y bailá al ritmo de su última canción! ¿Estás listo para una aventura mágica?" CTA "¡Jugá ahora!" → https://bit.ly/findthewaygame (pestaña nueva) · img `ar/es/offerings/coke-studio-24/game-experience_coke-studio-2024_peggy-gou_4_3_.jpg`
   - "Entrevista de NewJeans con Coke Studio" – "¡Descubrí más acerca de NewJeans en Coke Studio! La banda responde a las preguntas más populares en esta entrevista que no podés dejar de ver." CTA "¡Ir ahora!" · video YouTube `kxoVf9k49D8` · img `ar/es/offerings/coke-studio-24/d3517326-c0a1-421d-a911-630162fd2a0f.jpg`
   - "Coke Studio: Live ft. NewJeans" – "Descubrí la interpretación de la nueva canción de NewJeans del show de Coke Studio en Tokio." CTA "¡Ir ahora!" · video YouTube `MXIspqX7WLc` ("Experimentá la premier digital de Coke Studio: Live ft. NewJeans, mientras tocan su último hit "How Sweet".") · img `ar/es/offerings/coke-studio-24/cc_vasos.jpg`
4. "Momentos de magia" / H3 "Peggy Gou en directo" – "La DJ estrella puso su sello personal en una sesión de preguntas y respuestas en vivo con sus fans. Una de las muchas experiencias exclusivas que solo, Coke Studio, te puede traer." CTA "Saber más" · video YouTube `npANlvj9GlA` · img `global/central/offerings/coke-studio-2024/campaign-card_cokestudio2024_magicmoments-peggygou.jpg`. También sesión Peggy Gou: YouTube `iq0qGoIAPeQ`.
5. H2 "La lista de Coke Studio" – "¡Estate alerta para más anuncios y actualizaciones emocionantes! Nuevas canciones y mucho más en la temporada 2025 de Coke Studio." Tiles: NewJeans (`ar/es/offerings/coke-studio-24/media-tile_cokestudio2024_newjeans.jpg` 768²), Karol G (`ar/es/offerings/coke-studio-24/card_1100x1100.jpg`), Peggy Gou (`ar/es/offerings/coke-studio-24/media-tile_cokestudio2024_peggy-gou.jpg`), Lollapalooza 2025 (`uy/es/offerings/coke-studio-24/lollapalooza/lolla_ar_tile.jpg`, 580²). Cada tile enlaza a `https://www.coca-cola.com/ar/es/offerings/coke-studio/roster/<slug>` (slugs: newjeans, karol-g, peggy-gou, lollapalooza-2025).
6. Hero oficial: `ar/es/offerings/coke-studio-24/hero_cokestudio2024_friends-drinking-coke-in-park_desktop.jpg` 1080×608 (móvil `..._friends-drinking-coke_mobile.jpg` 720×1280). Imagen ya en el proyecto: `public/images/coke-studio.jpg` (1024² negro, baterista en esfera roja, wordmark "Coke STUDIO", lockup "Coke Studio | Lollapalooza Argentina" abajo y≈830–960; sirve como emblema).
7. Lollapalooza Argentina 2025, texto oficial de la subpágina: "Line Up Lollapalooza Argentina 2025: Tres días imperdibles": Viernes 21 – Justin Timberlake, Alanis Morissette · Sábado 22 – Shawn Mendes, Tool · Domingo 23 – Olivia Rodrigo, Tan Biónica, Rüfüs Du Sol. "¡Reviví los Mejores Momentos!" Frase de promos: "¡Dale play a la alegría!"
Hechos verificados que se pueden decir (sin citar medios): Coke Studio nació en Pakistán en 2008; en Argentina se lanzó en el Lollapalooza 2023; Lollapalooza Argentina 2026 fue del 13 al 15 de marzo de 2026 en el Hipódromo de San Isidro con activación de Coca‑Cola/Coke Studio. NO afirmar: premios de artistas, cifras de Tomorrowland, "novena edición". NO publicar nombres de ganadores de trivias.
URL base de imágenes: `https://www.coca-cola.com/content/dam/onexp/` + ruta (probar la ruta original; si falla, sufijo `/width1338.jpg`; si no hay `ar/` usar `uy/`). Descargar con `curl -sL -A "Mozilla/5.0"`.

## Diseño (decisiones del parent para T1)
Patrón: `src/pages/Navidad.jsx` + `src/navidad.css` y `src/pages/JuntosEnTodas.jsx` + `src/juntos.css` (leerlos). Prefijo de clases `cs`. Hero con `<Header />` y `Crumbs` (migas "Coca‑Cola AR › Coke Studio"), `data-reveal`, tipografías `var(--disp)`/`var(--sans)`, `var(--boing)`/`var(--ease)`, `prefers-reduced-motion` respetado. Estilos en `src/cokestudio.css` (NO importarlo en main.jsx: lo hace el parent).
Estética: nocturna, de escenario: fondo negro/carbón `#0b0b0b`, rojo Coke `#e60000`, acento rosa-neón/magenta suave `#ff5c8a` y blanco; focos de luz (conic/radial gradients animados), barras de ecualizador animadas, esfera/disco giratorio. Distinta de Navidad (verde/crema) y de Juntos (crema/celeste) pero con el mismo nivel de acabado.
Estructura:
1. Hero oscuro, título gigante "Coke Studio" (letras entran con stagger), ecualizador animado de fondo, foto real del hero oficial (parque, amigos tomando Coca-Cola) en una forma (círculo/arco) o a sangre con degradado; chips de subnav que hacen scroll a las secciones (Promociones, Experiencias, La lista). Cinta (marquee) con "Lollapalooza · NewJeans · Karol G · Peggy Gou · Coke Studio".
2. Tarjeta "Lollapalooza 2026 llegó a su fin" con el copy oficial + datos verificados (13–15 de marzo de 2026, Hipódromo de San Isidro).
3. "Más de Coke Studio": carrusel scroll-snap de las 4 promos con tarjetas cuadradas, flechas anterior/siguiente accesibles, hover con tilt/brillo, CTAs externos.
4. "Experiencias": 3 tarjetas con las imágenes oficiales; las de video abren el video click-to-load (iframe `youtube-nocookie.com/embed/ID?autoplay=1&rel=0`, nada de YouTube antes del clic) en un modal/lightbox accesible (role="dialog", aria-modal, cerrar con Esc y botón, foco devuelto al disparador) o en el lugar; el juego abre bit.ly en pestaña nueva.
5. "Momentos de magia": Peggy Gou en directo, bloque grande con video click-to-load.
6. **Armá tu beat** (interactivo propio): secuenciador de 4 pistas (bombo, caja, hi-hat, palmas) × 8 pasos con WebAudio sintetizado (osciladores/ruido, sin archivos de audio), botón Play/Stop, control de tempo (rango 80–140 BPM) y cabezal visual; arranca solo con clic del usuario; botones "Limpiar" y "Mezcla al azar"; atajo de teclado accesible (celdas son `button` con `aria-pressed`, etiqueta "Bombo, paso 3"). Si no hay AudioContext, mostrar mensaje y que igual funcione lo visual. Esfera de disco que gira según el tempo.
7. "La lista de Coke Studio": 4 tiles (imágenes reales) con efecto hover (grayscale a color / zoom), texto oficial de la sección y el lineup 2025 en tarjeta aparte (copy oficial).
8. Cierre "¡Dale play a la alegría!" con enlaces a la página oficial, y a Tienda online (`SHOP` de src/data/products.js).
Accesibilidad: un solo h1, foco visible, contraste AA, teclado, `prefers-reduced-motion` (sin animaciones; contenido visible), sin desborde horizontal a 390 px. Sin la palabra "Fuente" ni nombres de medios. Español rioplatense (voseo) para texto propio; copy oficial literal.
Imágenes: guardar originales en `research/cokestudio/` y las usadas en `public/images/cs-*` (< 300 KB cada una si se puede, con ffmpeg si hace falta); recortar cualquier texto/logo/legal incrustado que no se quiera mostrar. Alt descriptivos.

## Log
- L1: "tambien seguir con https://www.coca-cola.com/ar/es/offerings/coca-cola-y-tus-comidas y con https://www.coca-cola.com/ar/es/offerings/coke-studio siguiendo el estilo que venimos realizando en las anteriores"
- L2: Criterios heredados del feedback en Navidad: "que la fuente no se diga", "poner una img real", animaciones y transiciones. Sin commits (no pedidos).
