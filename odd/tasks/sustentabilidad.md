# Página "Sustentabilidad" (/sustainability)
Proyecto `coca-cola-ar-web` (React + Vite). Sección "Impacto > Sustentabilidad" del sitio oficial (https://www.coca-cola.com/ar/es/sustainability).

## Specs
- S1: "ahora falta esta https://www.coca-cola.com/ar/es/sustainability y esta https://www.coca-cola.com/ar/es/social y esta https://www.coca-cola.com/ar/es/sustainability/aliados"
- S2: (criterio del usuario en secciones anteriores) "con un diseño que siga con la app ademas que sea estilo ... con animaciones y transiciones donde se vea lo que es la marca"
- S3: (idem) "poner una img real buscar cual es el mejor para eso"
- S4: (idem) "que la fuente no se diga" (ningún "Fuente: ..." ni nombres de medios en la página)
- S5: (idem) "que este lo mejor de coca cola"

## Tasks
- T1 (S1-S5) [PENDIENTE]: Página `/sustainability` + datos + estilos + imágenes. Ruta: gentle-ai-worker. El parent hace el cableado (App.jsx, main.jsx, Header.jsx, README.md): NO tocar esos archivos. Otros workers construyen en paralelo Social, Aliados y el hero del Home con archivos disjuntos.
- T2 (S1-S5) [PENDIENTE]: QA. Ruta: gentle-ai-explore.

## Material oficial (copy exacto)
Hero: H1 "SUSTENTABILIDAD" · "Como una compañía total de bebidas, estamos guiados por nuestro propósito de refrescar al mundo y hacer la diferencia." · "Nuestro objetivo es hacer crecer nuestro negocio de manera que impulsemos cambios positivos y contribuyamos a un futuro más sostenible para nuestro planeta." Imagen: `https://www.coca-cola.com/content/dam/onexp/ar/es/sustainability/new-sustainability/coca_banner-desktop_1440x810.jpg` (1440×810, collage de 4 paneles: mujer con fardos de botellas plásticas, manos bajo una canilla, agricultor entre cultivos, fruto de castaña de cajú; sin texto; ondas naranjas/turquesa abajo) y móvil `.../new-sustainability/banner_mobile_sust.jpg` (600×800). Se sirven como WebP aunque terminen en .jpg (convertir con ffmpeg si hace falta; fallback `/width1338.jpg`).
Tres bloques con acordeón (8 paneles en total; los íconos son ilustraciones 1102×827 WebP con la palabra baked-in: `.../new-sustainability/agua.png` ("Agua", círculo blanco con gota sobre fondo turquesa), `.../new-sustainability/ko_banners-web_es_envases.png` ("Envases", fondo naranja), `.../new-sustainability/emision.png` ("Emisiones", fondo verde). Mirarlas y recortar solo el pictograma si conviene; no es obligatorio usarlas):
**1. Agua**
- "Priorizar el reabastecimiento de agua": "Desde 2015, hemos devuelto a la naturaleza y a las comunidades más del 100% del agua utilizada en nuestros productos terminados a nivel global, en términos agregados. De cara al futuro, también buscamos devolver el 100% del agua total utilizada en cada una de nuestras más de 200 ubicaciones de alto riesgo* en todo el sistema Coca‑Cola para el año 2035."
- "Adoptando un enfoque local": "Tenemos operaciones en todo el mundo y, dado que obtenemos agua a nivel local, también buscamos alcanzar una reposición del 100% en cada una de nuestras más de 200 ubicaciones de alto riesgo* en todo el sistema Coca‑Cola para el año 2035. Estas ubicaciones representan casi un tercio de nuestras operaciones** a nivel global."
- *"Las ubicaciones se identificaron tras un extenso análisis actualizado en 2024 utilizando la herramienta Aqueduct 4.0 del Instituto de Recursos Mundiales y las evaluaciones a nivel de sistema de Coca‑Cola de cada instalación de producción." **"El sistema Coca‑Cola está formado por más de 200 socios embotelladores y 950 instalaciones de producción. Para evaluar las ubicaciones de alto riesgo, se analizaron aproximadamente 720 instalaciones, excluyendo a los fabricantes contratados por terceros."
**2. Envases**
- "Diseño": "Aspiramos a utilizar entre un 35% y un 40% de material reciclado* en nuestros envases primarios (plástico, vidrio y aluminio), incluyendo aumentar el uso de plástico reciclado a un 30% o 35% a nivel global para el año 2035."
- "Colaborar para recolectar": "Ayudar a garantizar la recolección del 70% al 75% del equivalente al número de botellas y latas introducidas en el mercado anualmente para el año 2035."
- "Objetivo para envases": "Nuestro objetivo es utilizar entre un 35% y un 40% de material reciclado* en nuestros envases primarios (plástico, vidrio y aluminio), incluyendo aumentar el uso de plástico reciclado a un 30% o 35% a nivel global para el año 2035."
- "Objetivo para recolección": "Nuestro objetivo es ayudar a garantizar la recolección del 70% al 75% del equivalente al número de botellas y latas introducidas en el mercado anualmente para el año 2035."
- *"La empresa seguirá cumpliendo la normativa local, incluso cuando se exijan porcentajes más elevados de contenido reciclado."
**3. Emisiones**
- "Reduciendo emisiones": "Establecimos un objetivo para reducir nuestras emisiones de Alcance 1, 2 y 3 en línea con una trayectoria de 1.5°C para el año 2035, partiendo de una línea base de 2019.*"
- "Objetivo": "Nuestro objetivo es reducir nuestras emisiones de Alcance 1, 2 y 3 en línea con una trayectoria de 1.5°C para el año 2035, tomando 2019 como línea base.**" "Lograr esta ambición requiere inversiones adicionales en nuevas tecnologías y fuentes renovables, además de trabajar con socios embotelladores franquiciatarios y proveedores para reducir sus emisiones directas, que corresponden a las emisiones de Alcance 3 de la empresa."
- *"Excluyendo los negocios adquiridos por la empresa, incluidos BODYARMOR, CHI, Costa, doğadan, fairlife e innocent. La empresa espera preparar estos negocios para su integración en su trayectoria de 1.5°C a lo largo del tiempo." **"Se excluirán de este objetivo los negocios adquiridos por la empresa, como BODYARMOR, CHI, Costa, doğadan, fairlife e innocent. La empresa espera preparar estos negocios para integrarlos en su trayectoria de 1,5°C con el tiempo."
Cifras (todas metas a 2035; son objetivos GLOBALES de The Coca‑Cola Company, aclararlo en la UI sin citar medios): >100 % del agua devuelta desde 2015; 100 % de reposición en >200 ubicaciones de alto riesgo para 2035 (casi un tercio de las operaciones); 35–40 % de material reciclado en envases primarios; 30–35 % de plástico reciclado; 70–75 % de recolección; trayectoria de 1,5 °C para emisiones de Alcance 1, 2 y 3 con base 2019. Hechos adicionales verificados: estas metas de 2035 reemplazan metas ambientales anteriores. NO usar metas viejas ("Un mundo sin residuos", 100 % reciclable, 50 % de contenido reciclado a 2030), ni cifras de Argentina no verificadas.
Enlaces: Aliados por el agua → interna `/sustainability/aliados` (usar `<Link>`); Social → interna `/social`.

## Diseño (decisiones del parent para T1)
Patrón de referencia (leerlos): `src/pages/Navidad.jsx` + `src/navidad.css`, `src/pages/JuntosEnTodas.jsx` + `src/juntos.css`, `src/pages/Comidas.jsx`, `src/pages/CokeStudio.jsx`; Header + Crumbs ("Coca‑Cola AR › Sustentabilidad"), `data-reveal`, `var(--disp)`/`var(--sans)`, `var(--boing)`/`var(--ease)`, `prefers-reduced-motion` respetado. Prefijo `su`, estilos en `src/sustentabilidad.css` (NO importarlo en main.jsx).
Estética: natural y tecnológica a la vez: verdes y turquesas (`#0b3d22`, `#067a38`, `#1fb5a3`, `#bfe3f5`, `#f5a623` naranja de envases) sobre crema `#fff6e5`/blanco, con rojo Coke como acento puntual; formas orgánicas, hojas/gotas/flechas de reciclaje dibujadas en SVG propio; números grandes. Distinta de Navidad (verde pino + estrellas) y de Aliados (agua azul) pero con el mismo acabado.
Estructura e interacciones:
1. Hero con el collage oficial a pantalla completa bajo degradado, H1 "Sustentabilidad" con letras que entran, los dos párrafos oficiales, y tres botones-ancla (Agua · Envases · Emisiones) que hacen scroll suave; migas.
2. Tres pilares como **pestañas grandes** (Agua / Envases / Emisiones) con color, ícono SVG animado propio y transición del panel; cada panel muestra las meta-cifras como **contadores animados** (con "para 2035" y etiqueta "Meta global") y debajo los textos oficiales literales dentro de un acordeón accesible (`<button aria-expanded>`), notas al pie (*, **) visibles en pequeño dentro del panel.
3. Visualizaciones propias simples y honestas: Agua: gota que se llena hasta 100 % (>100 % devuelto desde 2015, 100 % en +200 ubicaciones); Envases: dos anillos de progreso hacia 35–40 % reciclado y 70–75 % recolección (son METAS, mostrarlas como metas, no como avance actual); Emisiones: una línea de trayectoria 2019 → 2035 esquemática (sin valores inventados, solo los hitos 2019 base y 2035 meta 1,5 °C).
4. Banda "Hacemos crecer el negocio y cuidamos el planeta" con el propósito oficial "refrescar al mundo y hacer la diferencia".
5. Tarjetas de continuación hacia Aliados por el agua (`/sustainability/aliados`) y Social (`/social`).
Accesibilidad: un solo h1, foco visible, contraste AA, teclado (pestañas con flechas), sin desborde horizontal a 390 px, alt en imágenes, decorativos `aria-hidden`. Sin "Fuente" ni nombres de medios. Español rioplatense (voseo) para texto propio; copy oficial literal. Imágenes: originales en `research/sustentabilidad/`, usadas en `public/images/su-*` (ver cada una con Read; ≤ 300 KB cada una).

## Log
- L1: "ahora falta esta https://www.coca-cola.com/ar/es/sustainability y esta https://www.coca-cola.com/ar/es/social y esta https://www.coca-cola.com/ar/es/sustainability/aliados"
- L2: Criterios heredados: "que la fuente no se diga", "poner una img real", animaciones y transiciones, estilo de las páginas anteriores. Sin commits.
