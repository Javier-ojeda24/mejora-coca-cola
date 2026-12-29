# Coca-Cola y tus comidas (AR/es) — extracción para rediseño no oficial

Fuente: https://www.coca-cola.com/ar/es/offerings/coca-cola-y-tus-comidas
Método: `curl -sL -A "Mozilla/5.0"` (HTML SSR, 118.983 bytes, CEP). Desktop y mobile comparten el mismo markup; sólo cambia `<source media>` del hero.
Texto copiado tal cual (incl. U+2011 en "Coca‑Cola"). Lo que aparece en `[corchetes]` es nota mía, no copy.

---

## 1. Estructura en orden

### 0. Chrome (header/footer compartidos, no es contenido de la página)
- Header: "Skip to content" · nav: Marcas · Descubrí · Navidad · Coca‑Cola y tus comidas · Juntos en Todas · Coke Studio · Impacto · Sustentabilidad · Social · Aliados por el agua · Comprar · Coca‑Cola en tu casa (CÓRDOBA) · Tiendas · Registrate · Iniciar sesión · Account · Menu
- [Mapeo nav→href no verificado 1:1. Hrefs vistos: /ar/es/brands, /ar/es/offerings/navidad, /ar/es/offerings/links-a-tiendas, /ar/es/offerings/juntos-en-todas, /ar/es/offerings/coke-studio, /ar/es/sustainability, /ar/es/sustainability/aliados, /ar/es/social, /ar/es/media-center, https://tienda.coca-cola.com.ar/ , https://tienda.coca-cola.com.ar/benedictino?… ; login: /ar/es/login]

### 1. Breadcrumb
- "Coca‑Cola AR" → /ar/es · "Coca‑Cola y tus comidas" (activo)

### 2. Hero (teaser `hero--normal`, content-on-bottom / content-on-left)
- H1: "Hay momentos en los que el mundo puede esperar"
- P: "Cada persona tiene su forma de disfrutar esos momentos. Queremos conocer la tuya."
- CTA: "Contanos" → `#Pregunta` (ancla a la sección del video/encuesta)
- Imagen: desktop `meat-w-rise-1440x810.jpg` (`min-width:1200px`); default/mobile `meat-w-rise-1030x1831.jpg`. `<img alt="">`.

### 3. Countdown principal ("Una pausa para compartir")
- Imagen: `lasagna_1198x898.jpg` (única fuente; no hay variante mobile en markup)
- H2: "Una pausa para compartir"
- P: "Entre tareas y reuniones, también hay tiempo para sentarse a la mesa y disfrutar el almuerzo con tus compañeros."
- Timer: labels "Días" · "Hrs" · "Min" · "Seg" (valores SSR "00"; target `data-countdown-date` = 2026-12-30T13:00:00-03:00)
- BTN: "Agregar al calendario" (ver flag F1 sobre su evento)
- Link de T&C: `countdown-card__terms-and-conditions-link`, sin texto y `href="undefined"`.

### 4. H2: "Descubrí momentos para frenar" (3 tarjetas; orden en DOM = H3, P, BTN, imagen)
- **4a** H3: "Cena con amigos" · P: "Guardate un espacio para dejar todo de lado, sentarte a la mesa y disfrutar." · BTN: "Reservar momento" · Img: `pizza_hub.jpg`
- **4b** H3: "Almuerzo en el trabajo" · P: "Hacete un lugar entre tareas y reuniones para alejarte de la pantalla y disfrutar el almuerzo." · BTN: "Reservar momento" · Img: `pasta-ar-1000x1000.jpg`
- **4c** H3: "Almuerzo de finde" · P: "Dejá el apuro para otro momento y disfrutá de sentarte a la mesa sin mirar el reloj." · BTN: "Reservar momento" · Img: `roast-chicken-1000x1000.jpg`
- "Reservar momento" = `<button>` add-to-calendar (no navega). Sin recetas/pairings/productos en tarjetas.

### 5. H2: "Compartí con quien quieras" (contenedor `#Pregunta`)
- Video: **komotion** `NGCCar34433624` (NO es YouTube). HLS: https://video.komotion2.coke.com/videos/NGCCar34433624/koreplaylist_NGCCar34433624.m3u8 · poster `…/thumbs/NGCCar34433624-00001.png` (1280×720) · controls=true, mute=true, loop=false · aria "Play video" · labels "Auto", "Quality", "Video quality level".
- Encuesta (`progressiveProfileQuestion`; HTML sólo trae `loading-indicator`, el copy está en `data-params`):
  - Título: "¿Cómo preferís disfrutar tus comidas?"
  - Descripción: "Elegí tu opción, así podemos conocerte mejor y pensar experiencias para vos."
  - Opciones: "Pidiendo delivery" (pizza.png, alt "pizza emoji") · "Cocinando en casa" (fried_egg.png, alt "emoji sarten") · "Saliendo a comer fuera" (hamburger.png, alt "emoji hamburguesa")
  - Completado: " ¡Gracias por elegir!" (espacio inicial en fuente) · "Lo que elegiste nos ayuda a conocerte y pensar experiencias para vos."
  - Botón: "Enviar" · labels no visibles: "Ver más"/"Ver menos", "Cerrar", "Copiar código", "Código copiado", "Link copiado".

### 6. H2: "Seguí nuestras redes" (action card)
- Iconos (sin texto visible, aria-label): Facebook https://www.facebook.com/CocaColaCoAr/ · Instagram https://www.instagram.com/cocacolaar/ · YouTube https://www.youtube.com/user/cocacola (todos `target=_blank`)

### 7. Footer
- Logo: "The Coca Cola Company Logo" (logo-white-large.svg) · País: "Argentina" → /country-selector
- H4 "Sobre Nosotros": Nuestra Compañía → https://www.coca-colacompany.com/company · Sala de Prensa → https://www.coca-cola.com/ar/es/media-center · Nuestra historia → https://www.coca-colacompany.com/about-us/history · Trabaja con nosotros → https://www.coca-colacompany.com/careers
- H4 "¿Necesitas Ayuda?": Mapa del sitio → /ar/es/sitemap · Contáctanos → /ar/es/about-us/contact-us
- H4 "Legal": Términos de Uso → /ar/es/legal/terms-of-service · Configuración de cookies → `#js-open-onetrust-preference-center` · Aviso de privacidad del consumidor → https://datatrust.coca-cola.com/xg/es#global-privacy-notices · Aviso de cookies → (misma URL)
- Redes footer: Facebook https://facebook.com/CocaColaCoAr/ · Instagram https://www.instagram.com/cocacolacoar/ · Youtube https://www.youtube.com/user/CocaColaCo · LinkedIn https://www.linkedin.com/company/the-coca-cola-company · "Recite Me"
- "© 2026 The Coca‑Cola Company. Todos los derechos reservados."

### Legal / footnotes
- No hay texto legal en el DOM fuera del footer. Los legales de producto están **horneados en las imágenes** (ver tabla §3).

---

## 2. Sub-páginas
- Ninguna. Único link a `/offerings/coca-cola-y-tus-comidas/*` es la propia página (breadcrumb/sitemap).
- `<div class="recipeSchema">` existe pero está vacío (sin JSON-LD Recipe; único JSON-LD = VideoObject del komotion).
- `https://www.coca-cola.com/ar/es/sitemap.xml` → 404 (página de error).

---

## 3. Imágenes (originales, sin sufijo; `/widthN.jpg` devuelve mismos px, re-codificado)

Carpeta real en el CMS: `…/offerings/coca-cola-y-tus-comdas/` (sin la "i"). Emojis: `…/dictionary/caca-cola-y-tus-comidas/` (sin la "o").
Descargadas en `research/comidas/`.

| Archivo local | px | Uso | Contenido | Texto/legal horneado (aprox., px y %) |
|---|---|---|---|---|
| meat-w-rise-1440x810.jpg | 1440×810 | Hero desktop ≥1200px | Familia cenando en cocina; botella Sabor Original en primer plano derecha | Legal blanco pequeño abajo-izq: "Coca-Cola Sabor Original: Bebida sin alcohol gasificada de extractos vegetales. Coca-Cola es marca registrada de The Coca-Cola Company." en x≈78–720, y≈728 (~90%). Sin caja. **Conflicto con H1 bottom-left** → recortar ~60px inferiores o mover texto. |
| meat-w-rise-1030x1831.jpg | 1030×1831 | Hero mobile (<1200px) | Misma escena, vertical | Legal centrado, x≈195–835, y≈1757 (~96%). Recortar ~80px inferiores. |
| lasagna_1198x898.jpg | 1198×898 | Countdown principal | Familia con lasaña; botella Sabor Original | Legal abajo-izq, x≈72–715, y≈822 (~91%). |
| lasagna-home-1030x1831.jpg | 1030×1831 | **No usado en markup** (sólo en JSON `repo:mobile:path`) | Versión vertical de lasaña | Legal abajo-centro, x≈200–830, y≈1755 (~96%). |
| pizza_hub.jpg | 1000×1000 | Tarjeta "Cena con amigos" | Pareja con pizza; vaso y botella **Coca‑Cola Zero** | Legal Zero abajo, x≈180–820, y≈973 (~97%). Recortar 40px inferiores. |
| pasta-ar-1000x1000.jpg | 1000×1000 | Tarjeta "Almuerzo en el trabajo" | Pareja con espagueti; botella **Zero** | Legal Zero abajo, x≈180–820, y≈973. |
| roast-chicken-1000x1000.jpg | 1000×1000 | Tarjeta "Almuerzo de finde" | Familia con pollo asado; botella **Zero 2L** | Legal Zero abajo, x≈180–820, y≈975. |
| komotion-poster-NGCCar34433624-00001.png | 1280×720 (PNG 1.4 MB) | Poster del video | Frame de spot (hombre y mujer en calle; no es producto) | Letterbox negro arriba y=0–86 y abajo y≈632–720. Legal Sabor Original y≈620, x≈345–955. Sellos octagonales (texto "EXCESO EN AZÚCARES", "EXCESO EN CALORÍAS") + caja de cafeína (texto ilegible a esta resolución, verificar) en x≈995–1095, y≈553–625. |
| coca-cola-logo-arg.png | 500×369 (RGBA) | Logo header | Wordmark rojo sobre transparente | Ninguno. |
| emoji-pizza.png / emoji-fried_egg.png / emoji-hamburger.png | 160×160 c/u | Opciones encuesta | Emojis 3D | Ninguno. |

Notas:
- Tamaño original = máximo disponible: `/width3840.jpg` y `/width1960.jpg` dan 1440×810 / 1000×1000 idénticos (re-encode, menos bytes).
- Las imágenes del cuerpo tienen `alt` vacío/ausente (el legal sólo es visible en el píxel).
- Mismatch de producto: hero y lasaña = Sabor Original; tarjetas = Zero. Confirmar con marca.

---

## 4. Links de CTA (resumen)
- Contanos → #Pregunta
- Agregar al calendario / Reservar momento ×3 → sin href (botones JS con data-calendar-event)
- Redes sección: FB/IG/YT (ver §1.6) · Footer: ver §1.7

---

## 5. Campaña (fuentes; sólo hechos citables)

Fuentes:
- [A] Revista Mercado, 9-sep-2026: https://mercado.com.ar/marketing/coca-cola-impulsa-en-argentina-la-campana-el-mundo-puede-esperar-centrada-en-la-mesa (fetch ok)
- [B] Zirene, 11-sep-2026: https://zirene.com.ar/marketing/coca-cola-propone-dejar-las-pantallas-durante-la-comida-con-la-campana-el-mundo-puede-esperar (fetch ok)
- [C] Coca-Cola Company, comunicado 3-ago-2026 "The World Will Wait": https://www.coca-colacompany.com/media-center/coca-cola-launches-global-the-world-will-wait-campaign-inspiring-collective-action-to-reclaim-shared-meal-moments- (**sólo extracto de búsqueda, no fetch**)
- [D] Marketing Dive (4-ago-2026) y Brand Innovators (3-ago-2026) (extractos de búsqueda)
- [E] Ogilvy: https://www.ogilvy.com/work/world-will-wait (extracto de búsqueda)

Hechos (citables):
1. Plataforma global "The World Will Wait" (ES: "El mundo puede esperar"), lanzada globalmente el 3-ago-2026 según [C]/[D].
2. Público objetivo: Gen Z y Millennials ([A], [B], [C]).
3. Dos spots: "Laptop Face" / "Cara de Laptop" y "The Most Important Meeting" / "La reunión más importante" ([A], [B], [D]).
4. Hashtag/movimiento de creadores: #AFKMeals (AFK = "Away from Keyboard") ([A], [B], [C]).
5. Vía pública: "Lo 'urgente' puede esperar, disfrutar juntos no" y "Nadie dijo nunca: 'Esta pizza pudo ser un mail'" ([A]; la segunda también [B]).
6. Argentina: lanzamiento local reportado 8–11 sep 2026 (Insider Latam 8-sep, [A] 9-sep, Roastbrief 9-sep, [B] 11-sep).
7. Cita atribuible: Victoria Castagnino, Directora Senior de Marketing para Coca-Cola Argentina y Uruguay: "no hay nada más urgente que sentarnos a compartir con amigos o familia" ([A]).
8. Creatividad: WPP Open X, liderado por Grey, con soporte de Ogilvy, WPP Production y WPP Media ([E]; Grey en LinkedIn; Roastbrief).
9. Sitio global de referencia: coca-cola.com/meals ([B]).

No verificado / inferencia:
- Que "Descubrí momentos para frenar" o el countdown formen parte de la campaña: el copy es coherente, pero ninguna fuente lo confirma.
- Fin de la cuenta regresiva (30-dic-2026): sólo en el HTML.
- Alcance, duración, presupuesto y lista de influencers AR: no publicados en las fuentes leídas.
- Búsqueda: Exa dio rate-limit en 2 de 3 queries; la evidencia usada proviene de las queries que sí respondieron.

---

## 6. Flags para el rediseño
- **F1 — Eventos de calendario rotos.** Cada `data-calendar-event` tiene `endDate` anterior a `startDate`. El countdown principal tiene placeholder: título "Event title goes here", descripción y url "Event description goes here". Los demás:
  - Cena con amigos → título "Cena con amigos", inicio 19-dic-2026 21:00, fin 04-dic-2026; desc "Vale la pena frenar un ratito para compartir."
  - Almuerzo en el trabajo → título "Durante el día", inicio 07-ene-2027 13:00, fin 03-dic-2026; desc "Una pausa de unos minutos para desconectarte y disfrutar con una Coca-Cola"
  - Almuerzo de finde → título "Llega el finde", inicio 27-dic-2026 13:00, fin 06-dic-2026; desc "Hoy no hay apuro. Transforma tu comida en un momento para compartir y relajarte."
  No reutilizar estos strings; las descripciones no se muestran en la página.
- **F2 — El video no es YouTube.** Es komotion/HLS; no hay embed de YouTube. Hay dos canales YT distintos (`user/cocacola` en la sección, `user/CocaColaCo` en el footer); Instagram también difiere (`cocacolaar` vs `cocacolacoar`).
- **F3 — Legal horneado en imagen.** Sabor Original y Zero mezclados; sin texto legal en el DOM.
- **F4 — Encuesta requiere JS.** Copy sólo en `data-params`; no SSR.
- **F5 — Imagen mobile de lasaña** (`lasagna-home-1030x1831.jpg`) existe pero no se usa en markup.
- **F6 — Tarjetas sin destino.** "Reservar momento" no tiene link; sólo abre calendario.
