// Datos de la página /social. Copy oficial literal; texto propio en voseo.
import { asset } from "./products.js";

export const DISCOVER_URL = "https://www.coca-colacompany.com/sustainability";
export const CONTACT_URL = "https://www.coca-cola.com/ar/es/about-us/contact-us";

export const OFFICIAL = {
  title: "Las personas importan: Diversidad e inclusión",
  h1: "La gente es importante",
  intro: [
    "Creemos que un lugar de trabajo diverso, equitativo e inclusivo nos fortalece como empresa, nos permite crear un mejor futuro compartido para los empleados y las comunidades, empodera el acceso a la igualdad de oportunidades y genera sentido de pertenencia en nuestros lugares de trabajo y en la sociedad.",
    "Hace tiempo que sabemos que nuestro negocio es tan fuerte como las comunidades a las que servimos con orgullo, y además de nuestros propios empleados, también trabajamos para generar un impacto positivo en las vidas de los consumidores, clientes y sociedades de todo el mundo.",
  ],
  // Palabras que se subrayan al entrar (se buscan dentro de los párrafos oficiales).
  highlights: ["diverso", "equitativo", "inclusivo", "comunidades", "sentido de pertenencia", "impacto positivo"],
  teaser:
    "Estamos tomando medidas para crear un mejor futuro compartido mediante inversiones en empoderamiento económico; diversidad, equidad e inclusión; además de las donaciones a través de la Fundación Coca‑Cola.",
  cta: "Descubrir más",
  areasTitle: "Nuestras áreas sociales de interés",
  reportsTitle: "Nuestros objetivos, iniciativas y avances globales en materia de sustentabilidad",
  questionsTitle: "¿Todavía tenés preguntas?",
  questionsCta: "Hacé tu pregunta",
};

export const HERO_IMG = {
  src: asset("so-amor.png"),
  alt: "Dos latas de Coca‑Cola con la palabra “love” escrita en la tipografía de la marca",
};

export const AREAS = [
  {
    id: "dei",
    title: "Diversidad, equidad e inclusión",
    text: "La diversidad, la equidad y la inclusión están en el centro de nuestros valores y nuestra estrategia de crecimiento, y juegan un papel esencial en el éxito de nuestra empresa.",
    href: "https://www.coca-colacompany.com/about-us/people-and-communities",
    img: asset("so-dei.jpg"),
    alt: "Cuatro personas de diferentes etnias conversando entre sí",
    color: "#ffb703",
    pos: "50% 30%",
  },
  {
    id: "comunidades",
    title: "Personas y comunidades",
    text: "Apoyamos a las comunidades en las que vivimos y trabajamos para que logren más, en especial en tiempos de necesidad.",
    href: "https://www.coca-colacompany.com/about-us/people-and-communities",
    img: asset("so-comunidad.jpg"),
    alt: "Una pequeña tienda minorista de Coca-Cola con paneles solares en el techo",
    color: "#8ecae6",
    pos: "70% 50%",
  },
  {
    id: "deportes",
    title: "Deportes y entretenimiento",
    text: "Conectar con los consumidores a través de asociaciones deportivas, musicales, de videojuegos y películas forma parte del ADN de The Coca-Cola Company.",
    href: "https://www.coca-colacompany.com/about-us/sports-and-entertainment",
    img: asset("so-deportes.png"),
    alt: "Logo de Coca-Cola iluminado en el techo del estadio de campo de juego",
    color: "#ff7a59",
    pos: "55% 55%",
  },
  {
    id: "derechos",
    title: "Derechos humanos",
    text: "El respeto a los derechos humanos es un valor fundamental para nosotros. Nuestras formas de operar crean un negocio más sustentable que haga un cambio en la vida de las personas, las comunidades y nuestro planeta.",
    href: "https://www.coca-colacompany.com/about-us/human-rights",
    img: asset("so-derechos.jpg"),
    alt: "Una trabajadora mujer en una plantación de té recolectando hojas de té",
    color: "#6a994e",
    pos: "35% 40%",
  },
];

export const REPORTS = [
  {
    id: "informe",
    title: "Informe ambiental, social y de gobierno corporativo de 2021",
    text: "Creamos marcas y productos que la gente ama, mientras construimos un futuro más sustentable para nuestro negocio y para el planeta. Hacemos todo esto mientras nos mantenemos fieles a nuestro propósito: refrescar al mundo y generar un impacto positivo.",
    cta: "Ver cómo",
    href: "https://www.coca-colacompany.com/reports/business-and-sustainability-report",
    img: asset("so-informe.jpg"),
    alt: "A la izquierda, filas de paneles solares sobre un campo verde; a la derecha, una joven sonriente se lava las manos en una canilla",
  },
  {
    id: "recursos",
    title: "Centro de recursos de sustentabilidad",
    text: "Este recurso brinda una descripción general de nuestros esfuerzos para crear un negocio más sustentable y un mejor futuro compartido, que genere un impacto positivo en la vida de las personas, las comunidades y nuestro planeta.",
    cta: "Explorá nuestros objetivos e iniciativas",
    href: "https://www.coca-colacompany.com/sustainability-resource-center",
    img: asset("so-recursos.jpg"),
    alt: "Un agricultor sonriente cosecha papas en un campo bajo un cielo azul con nubes",
  },
];

// "Sumá tu gesto"
export const GESTURES = [
  { id: "escuchar", label: "Escuchar", say: "Escucho a los demás", color: "#8ecae6" },
  { id: "incluir", label: "Incluir", say: "Hay lugar para todos", color: "#ffb703" },
  { id: "ayudar", label: "Ayudar", say: "Te doy una mano", color: "#ff7a59" },
  { id: "ensenar", label: "Enseñar", say: "Comparto lo que sé", color: "#6a994e" },
];

export const PALETTE = {
  skins: ["#f6d3b3", "#e6b48a", "#c98d62", "#a66b43", "#7a4a2d", "#54331f"],
  shirts: ["#e60000", "#ffb703", "#8ecae6", "#ff7a59", "#6a994e", "#b5179e", "#1d1411", "#ffffff"],
  hairs: ["#1d1411", "#3b241a", "#7a4a2d", "#c9a227", "#b5651d", "#8d8d8d"],
  styles: ["short", "bun", "long", "curly", "cap", "bald", "afro", "braids"],
  extras: ["none", "glasses", "none", "scarf", "none", "none"],
};

// Figuras de la multitud decorativa del hero (de izquierda a derecha).
export const HERO_CROWD = [
  { skin: 3, shirt: 2, hair: 0, style: "afro", extra: "none", h: 0.9, wave: true },
  { skin: 0, shirt: 3, hair: 3, style: "long", extra: "glasses", h: 1, wave: false },
  { skin: 4, shirt: 1, hair: 0, style: "short", extra: "none", h: 1.12, wave: true },
  { skin: 1, shirt: 4, hair: 1, style: "bun", extra: "none", h: 0.96, wave: false },
  { skin: 2, shirt: 5, hair: 0, style: "braids", extra: "none", h: 1.06, wave: true },
  { skin: 5, shirt: 7, hair: 0, style: "cap", extra: "glasses", h: 0.88, wave: false },
  { skin: 0, shirt: 6, hair: 5, style: "bald", extra: "none", h: 1.14, wave: true },
  { skin: 3, shirt: 2, hair: 2, style: "curly", extra: "scarf", h: 0.94, wave: false },
];

// En Argentina (solo hechos verificados; sin cifras de mujeres alcanzadas en Argentina).
export const ARGENTINA = {
  title: "En Argentina",
  lead: "Programas que abren puertas: capacitación, primeras experiencias y oportunidades para quienes recién empiezan.",
  stat: { value: 4000, prefix: "+", label: "jóvenes capacitados", note: "ProgramON (Emprendidos + Primer Envión), cifra hasta 2021." },
  primer: {
    title: "ProgramON Primer Envión",
    text: "Talleres para jóvenes que quieren dar sus primeros pasos en el mundo del trabajo.",
    facts: [
      { big: "100 %", small: "online y gratuitos" },
      { big: "17–24", small: "años" },
      { big: "90 min", small: "por taller" },
    ],
    topics: ["Armado de CV", "Entrevistas laborales", "Habilidades para el mercado laboral"],
  },
  cinco: {
    title: "5by20",
    text: "Programa global de Coca‑Cola de empoderamiento económico de mujeres, con la meta de llegar a 5 millones de beneficiarias en todo el mundo. En Argentina se desarrolló junto a UKRA y Fundación Global.",
    big: "5 millones",
    small: "de beneficiarias: meta global",
  },
};
