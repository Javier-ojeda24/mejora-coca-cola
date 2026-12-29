// Official copy of coca-cola.com/ar/es/sustainability (texts are literal). The goals are GLOBAL goals of The Coca‑Cola Company, all for 2035.

export const OFFICIAL = {
  lead: "Como una compañía total de bebidas, estamos guiados por nuestro propósito de refrescar al mundo y hacer la diferencia.",
  text: "Nuestro objetivo es hacer crecer nuestro negocio de manera que impulsemos cambios positivos y contribuyamos a un futuro más sostenible para nuestro planeta.",
  purpose: "refrescar al mundo y hacer la diferencia",
};

// Shown wherever a figure appears: these are not Argentina-only numbers.
export const SCOPE_NOTE = "Metas globales de The Coca‑Cola Company para todo el sistema Coca‑Cola. No son cifras de Argentina.";

/**
 * A stat is `parts` (one number, or a range of two) wrapped in prefix/suffix.
 * `tag` says what kind of number it is: a goal ("Meta global · 2035") or a result already reached ("Desde 2015").
 */
export const PILLARS = [
  {
    id: "agua",
    name: "Agua",
    kicker: "Primer pilar",
    headline: "Devolver el agua que usamos",
    tone: "#1fb5a3",
    deep: "#0b5f63",
    soft: "#d7f3ef",
    photo: "su-agua.webp",
    photoAlt: "Dos pares de manos reciben agua de una canilla sobre un balde blanco",
    pictogram: "su-ic-agua.webp",
    stats: [
      { parts: [100], prefix: ">", suffix: " %", label: "del agua utilizada en nuestros productos terminados, devuelta a la naturaleza y a las comunidades desde 2015, a nivel global y en términos agregados", tag: "Desde 2015" },
      { parts: [100], suffix: " %", label: "de reposición del agua total utilizada en cada una de nuestras ubicaciones de alto riesgo", tag: "Meta global · 2035" },
      { parts: [200], prefix: "+", label: "ubicaciones de alto riesgo en todo el sistema Coca‑Cola: casi un tercio de nuestras operaciones", tag: "Alcance de la meta" },
    ],
    blocks: [
      {
        title: "Priorizar el reabastecimiento de agua",
        text: "Desde 2015, hemos devuelto a la naturaleza y a las comunidades más del 100% del agua utilizada en nuestros productos terminados a nivel global, en términos agregados. De cara al futuro, también buscamos devolver el 100% del agua total utilizada en cada una de nuestras más de 200 ubicaciones de alto riesgo* en todo el sistema Coca‑Cola para el año 2035.",
      },
      {
        title: "Adoptando un enfoque local",
        text: "Tenemos operaciones en todo el mundo y, dado que obtenemos agua a nivel local, también buscamos alcanzar una reposición del 100% en cada una de nuestras más de 200 ubicaciones de alto riesgo* en todo el sistema Coca‑Cola para el año 2035. Estas ubicaciones representan casi un tercio de nuestras operaciones** a nivel global.",
      },
    ],
    notes: [
      "* Las ubicaciones se identificaron tras un extenso análisis actualizado en 2024 utilizando la herramienta Aqueduct 4.0 del Instituto de Recursos Mundiales y las evaluaciones a nivel de sistema de Coca‑Cola de cada instalación de producción.",
      "** El sistema Coca‑Cola está formado por más de 200 socios embotelladores y 950 instalaciones de producción. Para evaluar las ubicaciones de alto riesgo, se analizaron aproximadamente 720 instalaciones, excluyendo a los fabricantes contratados por terceros.",
    ],
  },
  {
    id: "envases",
    name: "Envases",
    kicker: "Segundo pilar",
    headline: "Que los envases vuelvan a ser envases",
    tone: "#f5a623",
    deep: "#8a4b00",
    soft: "#ffe9c4",
    photo: "su-envases.webp",
    photoAlt: "Una trabajadora con cofia y guantes clasifica botellas plásticas para reciclar",
    pictogram: "su-ic-envases.webp",
    stats: [
      { parts: [35, 40], suffix: " %", label: "de material reciclado en nuestros envases primarios (plástico, vidrio y aluminio)", tag: "Meta global · 2035" },
      { parts: [30, 35], suffix: " %", label: "de plástico reciclado a nivel global dentro de esa meta", tag: "Meta global · 2035" },
      { parts: [70, 75], suffix: " %", label: "del equivalente al número de botellas y latas introducidas en el mercado anualmente, recolectado", tag: "Meta global · 2035" },
    ],
    blocks: [
      {
        title: "Diseño",
        text: "Aspiramos a utilizar entre un 35% y un 40% de material reciclado* en nuestros envases primarios (plástico, vidrio y aluminio), incluyendo aumentar el uso de plástico reciclado a un 30% o 35% a nivel global para el año 2035.",
      },
      {
        title: "Colaborar para recolectar",
        text: "Ayudar a garantizar la recolección del 70% al 75% del equivalente al número de botellas y latas introducidas en el mercado anualmente para el año 2035.",
      },
      {
        title: "Objetivo para envases",
        text: "Nuestro objetivo es utilizar entre un 35% y un 40% de material reciclado* en nuestros envases primarios (plástico, vidrio y aluminio), incluyendo aumentar el uso de plástico reciclado a un 30% o 35% a nivel global para el año 2035.",
      },
      {
        title: "Objetivo para recolección",
        text: "Nuestro objetivo es ayudar a garantizar la recolección del 70% al 75% del equivalente al número de botellas y latas introducidas en el mercado anualmente para el año 2035.",
      },
    ],
    notes: ["* La empresa seguirá cumpliendo la normativa local, incluso cuando se exijan porcentajes más elevados de contenido reciclado."],
  },
  {
    id: "emisiones",
    name: "Emisiones",
    kicker: "Tercer pilar",
    headline: "Una trayectoria de 1,5 °C",
    tone: "#067a38",
    on: "#ffffff",
    deep: "#0b3d22",
    soft: "#d6efd9",
    photo: "su-emisiones.webp",
    photoAlt: "Un agricultor con gorra amarilla trabaja entre plantas verdes",
    pictogram: "su-ic-emisiones.webp",
    stats: [
      { parts: [1.5], decimals: 1, suffix: " °C", label: "trayectoria para nuestras emisiones de Alcance 1, 2 y 3", tag: "Meta global · 2035" },
      { parts: [2019], plain: true, label: "es el año de la línea base desde la que medimos la reducción", tag: "Línea base" },
      { parts: [3], label: "alcances de emisiones incluidos: 1, 2 y 3, con socios embotelladores franquiciatarios y proveedores", tag: "Alcance de la meta" },
    ],
    blocks: [
      {
        title: "Reduciendo emisiones",
        text: "Establecimos un objetivo para reducir nuestras emisiones de Alcance 1, 2 y 3 en línea con una trayectoria de 1.5°C para el año 2035, partiendo de una línea base de 2019.*",
      },
      {
        title: "Objetivo",
        text: "Nuestro objetivo es reducir nuestras emisiones de Alcance 1, 2 y 3 en línea con una trayectoria de 1.5°C para el año 2035, tomando 2019 como línea base.** Lograr esta ambición requiere inversiones adicionales en nuevas tecnologías y fuentes renovables, además de trabajar con socios embotelladores franquiciatarios y proveedores para reducir sus emisiones directas, que corresponden a las emisiones de Alcance 3 de la empresa.",
      },
    ],
    notes: [
      "* Excluyendo los negocios adquiridos por la empresa, incluidos BODYARMOR, CHI, Costa, doğadan, fairlife e innocent. La empresa espera preparar estos negocios para su integración en su trayectoria de 1.5°C a lo largo del tiempo.",
      "** Se excluirán de este objetivo los negocios adquiridos por la empresa, como BODYARMOR, CHI, Costa, doğadan, fairlife e innocent. La empresa espera preparar estos negocios para integrarlos en su trayectoria de 1,5°C con el tiempo.",
    ],
  },
];

export const MARQUEE = ["Agua", "Envases", "Emisiones", "Meta 2035", "Refrescar al mundo", "Hacer la diferencia"];

export const NEXT = [
  {
    id: "aliados",
    to: "/sustainability/aliados",
    kicker: "Agua",
    title: "Aliados por el agua",
    text: "Conocé más sobre esta iniciativa y cómo el agua vuelve a las comunidades.",
    cta: "Conocer la iniciativa",
  },
  {
    id: "social",
    to: "/social",
    kicker: "Personas",
    title: "Social",
    text: "Diversidad e inclusión: un entorno diverso y equitativo nos fortalece.",
    cta: "Ver Social",
  },
];
