# Replicar el sitio de Coca-Cola AR: sección Marcas
Proyecto: `coca-cola-ar-web` (React + Vite). Primera etapa de "replicar toda la página": listado de marcas y una página por marca.
Etapas siguientes (otras secciones) quedan fuera de esta feature hasta que el usuario las pida.

## Specs
- S1: "quiero que repliques toda la pagina primero vamos con la seccion de marcas como esta en https://www.coca-cola.com/ar/es/brands"
- S2: "una vez que apretas en una marca te lleva en cada una de su seccion https://www.coca-cola.com/ar/es/brands/coca-cola"
- S3: "seguir el diseño que elegimos y mejorar con la standar que hicimos el home"
- S4: "despues seguiremos con las siguientes secciones" (no implementar otras secciones ahora)
- S5: "la parte de la bebida de http://localhost:5173/#/brands/schweppes no se ve nada como esta en la otra" (replicar el contenido de bebida de https://www.coca-cola.com/ar/es/brands/schweppes)
- S6: "mejores el diseño la parte de la nv cuando pasas por descubri se ve muy simple"
- S7: "la tipografia de lpagina no me gusta siento que no va con la pagina"
- S8: "el banner que se mueve solo quiero que cada marca tenga su color Coca‑Cola Fanta Sprite Powerade smartwater AdeS"
- S9: "la seccion de promociones no se ve nada de diseño se ve muy simple"

## Tasks
- T1 (S1,S2) [HECHA]: Relevar /brands y las páginas de cada marca. Ruta: gentle-ai-explore + scripts de extracción (research/). 13 páginas, 29 imágenes procesadas. Commit: n/a (el proyecto no tiene Git)
- T2 (S3) [HECHA]: Routing (HashRouter, rutas /brands/...) y layout compartido; Header con menús desplegables y menú móvil. Ruta: inline. Commit: n/a
- T3 (S1,S3) [HECHA]: Listado /brands con filtro por categoría y orden. Ruta: inline. Commit: n/a
- T4 (S2,S3) [HECHA]: Páginas de marca (brand / hub / line) para 6 marcas y sus subpáginas; Schweppes solo puerta de edad. Ruta: inline. Commit: n/a
- T5 (S3) [HECHA salvo cierre]: Verificación: build limpio, 16 rutas sin errores, contraste AA de 30 productos (mín. 4,67:1), interacción, celular 390 px, npm audit 0. Ruta: inline. Commit: n/a

- T6 (S5) [HECHA]: Contenido de bebida de Schweppes. La página oficial está tras una puerta de edad que no se salta; se usó el catálogo público de la tienda oficial (tienda.coca-cola.com.ar): 6 sabores, formatos, descripciones. Ruta: gentle-ai-explore (fuentes públicas) + inline.
- T7 (S7) [HECHA]: Tipografía nueva (Bricolage Grotesque + Figtree, autoalojadas con fontsource). Ruta: inline.
- T8 (S6) [HECHA]: Menús de Descubrí/Impacto/Comprar rediseñados (mega-menú con tarjetas, imagen y descripción). Ruta: inline.
- T9 (S8) [HECHA]: Cinta de marcas con el color de cada marca. Ruta: inline.
- T10 (S9) [HECHA]: Sección Promociones rediseñada. Ruta: inline.
- T11 [HECHA]: Verificación de T6–T10: build limpio, 16 rutas sin errores, 10 escenarios de interacción, celular 390 px sin desborde, contraste AA, npm audit 0.

## Log
- L1: "ok quiero que repliques toda la pagina primero vamos con la seccion de marcas como esta en https://www.coca-cola.com/ar/es/brands y una vez que apretas en una marca te lleva en cada una de su seccion https://www.coca-cola.com/ar/es/brands/coca-cola, seguir el diseño que elegimos y mejorar con la standar que hicimos el home, despues seguiremos con las siguientes secciones"
- L2: Hallazgos: el sitio original promete un orden de clasificación pero no tiene control (se implementó filtro + orden); typos ("Pobrá", "bebia"), alt text erróneos y enlace roto de YouTube de AdeS en el original (corregidos); Schweppes está tras puerta de edad (no se reproduce contenido); el contador de Lollapalooza muestra ceros de relleno (no se replica).
- L3: Sin Git en la carpeta: no hay commits por unidad de trabajo. Decisión pendiente del usuario (inicializar repositorio).
- L4: "https://www.coca-cola.com/ar/es/brands/schweppes la parte de la bebida de http://localhost:5173/#/brands/schweppes no se ve nada como esta en la otra ademas quiero que mejores el diseño la parte de la nv cuando pasas por descubri se ve muy simple ademas la tipografia de lpagina no me gusta siento que no va con la pagina y ademas esta parte el banner que se mueve solo quiero que cada marca tenga su color Coca‑Cola Fanta Sprite Powerade smartwater AdeS Coca‑Cola Fanta Sprite Powerade y tambien la seccion de promociones no se ve nada de diseño se ve muy simple Promociones [...] mejorar esos por ahora"
- L5: Decisiones: (a) la puerta de edad de Schweppes se mantiene; el contenido tras ella sale solo de fuentes públicas (catálogo de la tienda oficial), no de la página con puerta; (b) las descripciones de los menús son adaptaciones breves del copy oficial; (c) pendiente del usuario: si tiene el texto oficial de la página de Schweppes, pasarlo para igualarlo.
- L6: "hay varios errores primero quiero que el estilo de esa nav sea al producto que corresponde no sempre con ese estilo segundo no se puede seleccionar de descubri osea el desplegable no me deja seleccionar al bajar ya se esconde de nuevo 3 [Fanta] esa parte se ve fea solo dice fanta [Schweppes] y esta img se ve fea se ve fuera de cuadro y sacar esto Nombres, formatos y características según el catálogo público de la tienda oficial de Coca‑Cola Argentina. Tome con moderación, prohibida su venta a menores de 18 años [Powerade] aca la amrca se ve feo, y aca [tarjetas] cuando despliegop uno de la informacion se ve que se despliega las otras tambien"
- Tareas L6: T12 paneles del menú con el color del producto; T13 el desplegable no debe cerrarse al bajar el mouse; T14 quitar el banner de Fanta (solo muestra el logo); T15 imagen de Schweppes con resto fuera de la silueta + quitar la nota; T16 logo de marca del encabezado; T17 tarjetas de producto con altura independiente; T18 verificación.
- L7: T12–T18 [HECHAS y verificadas]: paneles del menú con el color del producto (probado en Fanta, Powerade e inicio); desplegable estable (puente de hover de 40 px + 200 ms de tolerancia, 0 puntos fuera del menú en vertical y diagonal; la causa era overflow:hidden recortando el puente); banner de Fanta quitado; nota de fuente y línea legal de Schweppes quitadas; recortes de Ginger Ale, Salty Lemon y Tónica Zero reprocesados con medición de silueta (Tónica Zero usa la foto de lata 310 ml); logo de marca en círculo de 112 px; tarjetas de producto con altura independiente. 16 rutas sin errores, celular 390 px sin desborde.
