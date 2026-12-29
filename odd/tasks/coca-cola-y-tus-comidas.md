# Página "Coca‑Cola y tus comidas" (/coca-cola-y-tus-comidas)
Proyecto `coca-cola-ar-web` (React + Vite). Sección del sitio oficial tras Marcas, Navidad y Juntos en Todas.
Investigación completa en `research/comidas/page.md` (copy exacto, enlaces, tabla de imágenes) con las imágenes descargadas en `research/comidas/`.

## Specs
- S1: "tambien seguir con https://www.coca-cola.com/ar/es/offerings/coca-cola-y-tus-comidas ... siguiendo el estilo que venimos realizando en las anteriores"
- S2: (criterio del usuario en secciones anteriores) "con un diseño que siga con la app ademas que sea estilo ... con animaciones y transiciones donde se vea lo que es la marca"
- S3: (idem) "poner una img real buscar cual es el mejor para eso"
- S4: (idem) "que la fuente no se diga" (ningún "Fuente: ..." ni nombres de medios en la página)
- S5: (idem) "que este lo mejor de coca cola"

## Tasks
- T1 (S1-S5) [PENDIENTE]: Página `/coca-cola-y-tus-comidas` + datos + estilos + imágenes. Ruta: gentle-ai-worker. El parent hace el cableado (App.jsx, main.jsx, Header.jsx, README.md): NO tocar esos archivos.
- T2 (S1-S5) [PENDIENTE]: QA visual y funcional. Ruta: gentle-ai-explore.

## Material oficial (copy exacto)
1. Migas: Coca‑Cola AR › Coca‑Cola y tus comidas.
2. **Hero**: H1 "Hay momentos en los que el mundo puede esperar" · P "Cada persona tiene su forma de disfrutar esos momentos. Queremos conocer la tuya." · CTA "Contanos" (scroll a la encuesta). Foto `meat-w-rise-1440x810.jpg` (móvil `meat-w-rise-1030x1831.jpg`): familia riendo en una mesa de cocina con comida y una botella/vaso de Coca‑Cola; trae texto legal incrustado abajo a la izquierda (y≈90 %): recortar.
3. **Pausa**: H2 "Una pausa para compartir" · P "Entre tareas y reuniones, también hay tiempo para sentarse a la mesa y disfrutar el almuerzo con tus compañeros." · en el sitio hay una cuenta regresiva (Días / Hrs / Min / Seg) y un botón "Agregar al calendario" con datos de relleno rotos: NO copiarlos. Foto `lasagna_1198x898.jpg` (legal abajo izquierda y≈91 %: recortar).
4. **H2 "Descubrí momentos para frenar"**, 3 tarjetas (H3, P, botón "Reservar momento", imagen):
   - "Cena con amigos" · "Guardate un espacio para dejar todo de lado, sentarte a la mesa y disfrutar." · `pizza_hub.jpg` (1000², legal abajo y≈97 %)
   - "Almuerzo en el trabajo" · "Hacete un lugar entre tareas y reuniones para alejarte de la pantalla y disfrutar el almuerzo." · `pasta-ar-1000x1000.jpg`
   - "Almuerzo de finde" · "Dejá el apuro para otro momento y disfrutá de sentarte a la mesa sin mirar el reloj." · `roast-chicken-1000x1000.jpg`
5. **H2 "Compartí con quien quieras"**: encuesta "¿Cómo preferís disfrutar tus comidas?" · "Elegí tu opción, así podemos conocerte mejor y pensar experiencias para vos." · opciones "Pidiendo delivery" / "Cocinando en casa" / "Saliendo a comer fuera" (emojis en `research/comidas/emoji-*.png`, o dibujá íconos propios) · botón "Enviar" · tras enviar: "¡Gracias por elegir!" / "Lo que elegiste nos ayuda a conocerte y pensar experiencias para vos." El video del sitio es HLS de Komotion: no se reproduce; omitirlo (no usar el póster, trae barras negras y sellos).
6. **H2 "Seguí nuestras redes"**: Facebook `https://www.facebook.com/CocaColaCoAr`, Instagram `https://www.instagram.com/cocacolaar`, YouTube `https://www.youtube.com/user/cocacola` (íconos SVG, `target="_blank" rel="noopener noreferrer"`, aria-label).
Hechos verificados que se pueden decir (sin nombrar medios): la idea de la campaña es "El mundo puede esperar" (plataforma global de Coca‑Cola llamada "The World Will Wait"; en Argentina llegó en septiembre de 2026), dirigida a quienes viven entre pantallas y reuniones, con el hashtag #AFKMeals. NO afirmar alcance, presupuesto ni fechas de cierre. No hay subpáginas oficiales, ni recetas ni maridajes: no inventar recetas con datos "oficiales".
Imágenes: las originales ya están en `research/comidas/`; mirá cada una con Read para decidir recortes. Usar ffmpeg para recortar el texto legal incrustado y redimensionar (≤ 300 KB cada una si se puede) → `public/images/cm-*`.

## Diseño (decisiones del parent para T1)
Patrón de referencia (leerlos): `src/pages/Navidad.jsx` + `src/navidad.css`, `src/pages/JuntosEnTodas.jsx` + `src/juntos.css`; Header/Crumbs como en ellos; `data-reveal`, `var(--disp)`/`var(--sans)`, `var(--boing)`/`var(--ease)`, `prefers-reduced-motion` respetado. Prefijo de clases `cm`; estilos en `src/comidas.css` (NO importarlo en main.jsx: lo hace el parent).
Estética: cálida, de mesa servida: crema `#fff6e5`, rojo Coke `#e60000`, mantel a cuadros rojo/blanco (gingham con gradientes CSS) como divisor/fondo de acentos, platos como formas circulares con las fotos recortadas en círculo, naranja cálido `#ff9a3c` como acento, oscuro `#2a1410` para texto/footers. Distinta de Navidad (verde/estrellas), Juntos (celeste) y Coke Studio (nocturna) pero con el mismo acabado.
Estructura e interacciones:
1. Hero a pantalla completa con la foto, título que entra por palabras, botón "Contanos"; reloj/“mundo en pausa”: un elemento decorativo (por ejemplo un ícono de notificaciones/pantalla que se va apagando o un reloj cuyas agujas se frenan) que se anima al entrar.
2. **Una pausa para compartir**: copy oficial + temporizador de pausa propio y funcional: elegir 15 / 30 / 45 min, anillo SVG que se vacía, tiempo MM:SS, botones Empezar / Pausar / Reiniciar; al empezar la sección se "oscurece" suavemente (modo pausa) con el mensaje "Dejá el celu, el mundo puede esperar."; al terminar, mensaje "¡Buen provecho!" (+ sonido NO). Accesible (`role="timer"`, aria-live pausado, no anunciar cada segundo). Con movimiento reducido sin transiciones largas. Foto de lasagna.
3. **Descubrí momentos para frenar**: 3 tarjetas con las fotos en forma de plato; "Reservar momento" abre un panel inline con día (próximos 7 días, `select`) y hora (`input type=time`) y genera y descarga un archivo `.ics` real (Blob, evento de 1 h, título "<momento> — el mundo puede esperar", sin datos de relleno); luego botón "Invitar por WhatsApp" (`https://wa.me/?text=` con el texto codificado "Te invito a frenar: <momento>, <día> a las <hora>"). Tarjetas con tilt/hover y `aria-expanded` en el botón.
4. **Compartí con quien quieras**: encuesta de 3 opciones (radio con tarjetas grandes e íconos/emoji), "Enviar" (no hay backend: guardar en `localStorage` solo la elección y mostrar "¡Gracias por elegir!" con la animación); no inventar porcentajes ni resultados de otros usuarios.
5. Redes y cierre ("Hay momentos en los que el mundo puede esperar." + enlaces a Tienda online `SHOP` de src/data/products.js y a la marca `/brands/coca-cola`).
Accesibilidad: un solo h1, foco visible, contraste AA, teclado completo, sin desborde horizontal a 390 px. Sin "Fuente" ni nombres de medios. Español rioplatense (voseo) para texto propio; copy oficial literal.

## Log
- L1: "tambien seguir con https://www.coca-cola.com/ar/es/offerings/coca-cola-y-tus-comidas y con https://www.coca-cola.com/ar/es/offerings/coke-studio siguiendo el estilo que venimos realizando en las anteriores"
- L2: Criterios heredados del feedback en Navidad: "que la fuente no se diga", "poner una img real", animaciones y transiciones. Sin commits (no pedidos).
- L3: Hallazgos de la investigación: cuenta regresiva y "Agregar al calendario" oficiales con datos de relleno rotos (fin antes que inicio) → se reemplazan por funciones propias reales; tarjetas oficiales son recordatorios de calendario sin recetas.
