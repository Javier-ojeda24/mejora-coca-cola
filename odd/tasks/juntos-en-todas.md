# Página "Juntos en Todas" (/juntos-en-todas)
Proyecto `coca-cola-ar-web` (React + Vite). Siguiente sección del sitio oficial, tras Marcas y Navidad.
Material investigado: `research/juntos/page.md` (texto exacto, enlaces, tabla de imágenes) y las imágenes en `research/juntos/`.

## Specs
- S1: "https://www.coca-cola.com/ar/es/offerings/juntos-en-todas seguir con esto"
- S2: (criterio del usuario para la sección anterior, vale igual aquí) "quiero esta parte que sea especial con un diseño que siga con la app ademas que sea estilo ... con animaciones y transiciones donde se vea lo que es la marca"
- S3: (idem) "poner una img real buscar cual es el mejor para eso"
- S4: (idem) "que la fuente no se diga" (ningún texto "Fuente: ..." ni créditos de medios en la página)
- S5: (idem) "que este lo mejor de Coca cola"

## Tasks
- T1 (S1-S5) [PENDIENTE]: Página `/juntos-en-todas` + datos + estilos + ruta + enlace interno desde el menú Descubrí + README. Ruta: gentle-ai-worker. Superficies: ver "Allowed edit surfaces" del encargo.
- T2 (S1-S5) [PENDIENTE]: QA visual y funcional (1440 y 390 px, movimiento reducido, consola limpia). Ruta: gentle-ai-explore (solo lectura) y correcciones inline.

## Diseño (decisiones del parent para T1)
Reglas de la app: sigue `src/pages/Navidad.jsx` + `src/navidad.css` como patrón (prefijo de clases propio `jt`, `data-reveal` para revelar al scroll, `PageHero`-like hero con `<Header />` y migas con `Crumbs`, tipografías `var(--disp)` y `var(--sans)`, `var(--boing)`/`var(--ease)`, respetar `prefers-reduced-motion`, todo contenido visible sin JS de animación). Copiar los helpers que necesite (p. ej. nieve no hace falta aquí); NO editar Navidad.jsx ni navidad.css. Estilos en archivo nuevo `src/juntos.css` importado desde `src/main.jsx` después de navidad.css. Español rioplatense (voseo) en textos propios; texto oficial se copia tal cual.

Paleta: rojo Coca‑Cola `#e60000`, crema `#fff6e5`, celeste argentino `#8fc3ec` / `#5aa6de` como acento sutil (franja celeste-blanca-celeste como divisor entre secciones), oscuro cálido `#1d1411`. Todo texto con contraste AA.

Estructura (orden):
1. **Hero** a pantalla completa con la foto `banner_desktop_abuela_nieta.jpg` (móvil `banner_mobile_abuela_nieta.jpg`): la imagen trae texto legal abajo a la izquierda y una caja roja con logo abajo a la derecha (ver `research/juntos/page.md`; mirá la imagen y recortá/zoomeá con object-fit/object-position o tapá con degradado propio para que no se vean). Título gigante "Juntos en todas" (palabras que entran una a una), kicker "Una experiencia única de The Coca‑Cola Company", migas "Coca‑Cola AR › Juntos en Todas", botones "Ver el video" (scroll) y "Completá la frase" (scroll). Cinta (marquee) debajo con: "en los cumpleaños · en la mesa · en el barrio · en el café · en la ruta · en cada botella".
2. **Manifiesto**: el texto oficial "Hablamos como vivimos, porque de alguna manera u otra acá nunca dejamos de estar juntos. Juntos en Todas." grande, centrado, con las palabras que se iluminan una a una al hacer scroll (IntersectionObserver o scroll progress; con movimiento reducido todo ya iluminado).
3. **Video 1** (YouTube `f45FgoW836Y`): portada propia `portada_video_youtube.jpg` con botón de play grande que pulsa; al hacer clic se reemplaza por iframe `https://www.youtube-nocookie.com/embed/f45FgoW836Y?autoplay=1&rel=0` (sin cargar nada de YouTube antes del clic); enlace de respaldo "Verlo en YouTube". Marco con esquinas redondeadas y sombra, leve tilt al pasar el mouse.
4. **Completá la frase** (interactivo, propio): "Juntos en ___" con un rodillo animado que cambia de palabra (cumpleaños, la sobremesa, el barrio, el café, la ruta, cada brindis, los domingos) mientras no se elige; chips para elegir una; la frase elegida se ve en una tarjeta grande roja y hay botones "Mandar por WhatsApp" (`https://wa.me/?text=` + texto codificado) y "Copiar frase" con mensaje `role=status`. Opcional campo "Con" (nombre).
5. **Premios** (copy oficial exacto: título "PREMIOS", párrafo "Juntos en Todas fue reconocida por la industria…" y los tres textos de EFFIE AWARDS, OJO DE IBEROAMÉRICA, EIKON). Tres tarjetas propias con trofeo/estrella dibujado en SVG, número grande que cuenta de 0 a su valor al entrar en pantalla (Effie: 2 distinciones = 1 Latam Oro + 1 Argentina; Ojo: 1 Plata; EIKON: 3), tilt al hover. NO usar las fotos de premios (traen logos de terceros). Con movimiento reducido el número final se ve directo.
6. **Una receta mágica** (tarjeta de campaña): usar `brindis_full_bleed_desktop.jpg` recortado para ocultar la caja roja con logo (abajo izquierda) y el texto legal (abajo derecha) —o la versión móvil `full_mobile_bleed_new.jpg`—; texto oficial: pretítulo "Una receta mágica", título "Juntos en todas", párrafo "La compañía lanzó una nueva edición de su campaña nacional, desarrollada junto a la agencia Grey Argentina / Open X, que invita a celebrar la magia de los momentos cotidianos y refleja la esencia de los argentinos, destacando el valor de estar juntos en cada momento." y botón "Ver más" → `https://www.coca-cola.com/ar/es/media-center/juntos-en-todas` (enlace externo). Datos verificados que se pueden sumar como chips: "Lanzada en febrero de 2025", "Banda sonora: “Tu Amor”, de Pedro Aznar y Charly García", "Dirección: Lucas Shannon". Sin nombres de medios ni "Fuente".
7. **Cierre con video 2** (YouTube `8YwV7_vFiYk`, portada `thumbnail_desktop_juntos_en_todas_ar.jpg`, mismo patrón click-to-load) y el texto oficial "En cada botella, en cada historia y en cada barrio, hay algo más que una bebida:" / "hay un compromiso real con el desarrollo de la Argentina y con quienes la hacen crecer cada día."
8. **Seguí nuestras redes**: tres botones con icono SVG (Facebook `https://www.facebook.com/CocaColaCoAr`, Instagram `https://www.instagram.com/cocacolaar`, YouTube `https://www.youtube.com/user/cocacola`), con `aria-label`, `target="_blank" rel="noopener noreferrer"`.
Separadores entre secciones: franja celeste/blanca/celeste fina animada (se dibuja al entrar) o ola, a elección del writer, coherente.

Imágenes: copiar las que se usen a `public/images/` con prefijo `jt-` (se pueden redimensionar/convertir si hay herramienta disponible; si no, copiar tal cual; pesar < 400 KB cada una si es posible). Alt descriptivos en español. Imágenes de portada con `loading="lazy"` salvo el hero.

Integración: ruta `juntos-en-todas` en `src/App.jsx`; en `src/components/Header.jsx` el ítem DISCOVER "Juntos en Todas" gana `to: "/juntos-en-todas"` (ya existe soporte `MaybeLink`); README: fila en la tabla de páginas y "Done so far".

## Log
- L1: "https://www.coca-cola.com/ar/es/offerings/juntos-en-todas seguir con esto"
- L2: Criterios heredados de la sección Navidad (feedback del usuario): "esta parte poner una img real buscar cual es el mejor para eso y aca mejorar el diseño ... y que lñ fuente no se diga, y que este lo mejor de coca cola". Sin Git commits en esta tarea (el usuario no los pidió).
- L3: Investigación hecha por gentle-ai-explore: `research/juntos/page.md`. Hechos verificados: campaña nacional lanzada el 26/02/2025 (segunda edición); música "Tu Amor" (Pedro Aznar y Charly García); director Lucas Shannon; Ojo de Iberoamérica 2025 Plata y Effie LATAM 2025 Oro (Bebidas sin alcohol). Sin verificar: cantidad de Effie Argentina y EIKON (solo se citan como copy oficial de la página).
