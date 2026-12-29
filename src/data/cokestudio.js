import { SITE } from "./products.js";

export const CS_URL = `${SITE}/offerings/coke-studio`;
export const ROSTER = (slug) => `${CS_URL}/roster/${slug}`;

export const MARQUEE = ["Lollapalooza", "NewJeans", "Karol G", "Peggy Gou", "Coke Studio", "Dale play a la alegría"];

export const SUBNAV = [
  { id: "promos", label: "Promociones" },
  { id: "experiencias", label: "Experiencias" },
  { id: "beat", label: "Armá tu beat" },
  { id: "lista", label: "La lista" },
];

export const CAMPAIGN = {
  title: "Lollapalooza 2026 llegó a su fin",
  strong: "Gracias por ser parte de esta experiencia",
  body: "Vivimos días llenos de música, energía y momentos inolvidables. Gracias por acompañarnos y hacer de esta edición algo único.",
  facts: [
    ["13–15 de marzo de 2026", "Tres días de música"],
    ["Hipódromo de San Isidro", "Buenos Aires"],
    ["Coke Studio", "Con la activación de Coca‑Cola"],
  ],
  alt: "Una chica baila con los ojos cerrados y un vaso rojo de Coca‑Cola en la mano, bajo luces de colores",
};

export const BACKSTORY = [
  ["2008", "Coke Studio nace en Pakistán."],
  ["2023", "Llega a la Argentina en el Lollapalooza."],
  ["2026", "Vuelve al Hipódromo de San Isidro."],
];

export const PROMOS = [
  {
    id: "karol",
    title: "Dale estilo a tu pantalla con el fondo de Karol G",
    text: "Este es el regalo que todo verdadero fan de Karol G debe tener.",
    cta: "Conseguilo ahora",
    href: ROSTER("karol-g/karol-g-promo-wallpaper"),
    img: "cs-promo-karol.jpg",
    alt: "Karol G con el pelo rosa y musculosa negra sobre un fondo rosa con ondas rojas",
  },
  {
    id: "peggy",
    title: "Tu pantalla con el fondo de Peggy Gou",
    text: "Dale un remix a tu pantalla al estilo Peggy Gou.",
    cta: "Conseguila ahora",
    href: ROSTER("peggy-gou/peggy-gou-promo-wallpaper"),
    img: "cs-promo-peggy.jpg",
    alt: "Peggy Gou con un tapado de piel rojo sobre un fondo rojo con ondas",
  },
  {
    id: "peggy-auto",
    title: "Autógrafo digital de Peggy Gou",
    text: "Tené tu foto autografiada de la artista.",
    cta: "Conseguila ahora",
    href: ROSTER("peggy-gou/peggy-gou-promo-autograph"),
    img: "cs-promo-peggy-auto.jpg",
    alt: "Peggy Gou riendo con un tapado de piel rojo sobre fondo blanco",
  },
  {
    id: "newjeans",
    title: "Foto digital autografiada de NewJeans por Coke Studio",
    text: "¡Descargá tu regalo! Fotos de Coke Studio firmadas por NewJeans!",
    cta: "Tenelas ahora",
    href: ROSTER("newjeans/newjeans-promo-autograph"),
    img: "cs-promo-newjeans.jpg",
    alt: "Las cinco integrantes de NewJeans posan juntas sobre un fondo verde agua con ondas rojas",
  },
];

export const EXPERIENCES = [
  {
    id: "game",
    title: "La carrera de Peggy Gou a Puglia: el juego",
    text: "Ayudá a Peggy a \"Encontrar el camino\" a su evento en vivo de Coke Studio. ¡Esquivá obstáculos, recogé power-ups y bailá al ritmo de su última canción! ¿Estás listo para una aventura mágica?",
    cta: "Jugá ahora",
    href: "https://bit.ly/findthewaygame",
    img: "cs-exp-game.jpg",
    alt: "Escena del juego en pixel art: Peggy sostiene dos discos de vinilo frente al mar, con una botella y una Vespa amarilla",
  },
  {
    id: "interview",
    title: "Entrevista de NewJeans con Coke Studio",
    text: "¡Descubrí más acerca de NewJeans en Coke Studio! La banda responde a las preguntas más populares en esta entrevista que no podés dejar de ver.",
    cta: "Ir ahora",
    href: ROSTER("newjeans/interview"),
    img: "cs-exp-interview.jpg",
    alt: "NewJeans posa en grupo sobre fondo blanco",
  },
  {
    id: "live",
    title: "Coke Studio: Live ft. NewJeans",
    text: "Descubrí la interpretación de la nueva canción de NewJeans del show de Coke Studio en Tokio.",
    extra: "Experimentá la premier digital de Coke Studio: Live ft. NewJeans, mientras tocan su último hit \"How Sweet\".",
    cta: "Ir ahora",
    href: ROSTER("newjeans/digital-premiere"),
    img: "cs-exp-live.jpg",
    alt: "Un grupo de amigos levanta vasos rojos de Coca‑Cola al cielo, gritando de alegría",
  },
];

export const MAGIC = {
  kicker: "Momentos de magia",
  title: "Peggy Gou en directo",
  text: "La DJ estrella puso su sello personal en una sesión de preguntas y respuestas en vivo con sus fans. Una de las muchas experiencias exclusivas que solo, Coke Studio, te puede traer.",
  cta: "Saber más",
  video: { id: "npANlvj9GlA", title: "Peggy Gou en directo en Coke Studio" },
  img: "cs-magic.jpg",
  alt: "Peggy Gou mezclando en una consola de DJ bajo luces rojas, con el aro luminoso de Coke Studio detrás",
};

export const LIST = {
  title: "La lista de Coke Studio",
  text: "¡Estate alerta para más anuncios y actualizaciones emocionantes! Nuevas canciones y mucho más en la temporada 2025 de Coke Studio.",
  tiles: [
    { name: "NewJeans", slug: "newjeans", img: "cs-tile-newjeans.jpg", alt: "NewJeans: cinco integrantes posando juntas" },
    { name: "Karol G", slug: "karol-g", img: "cs-tile-karol.jpg", alt: "Karol G junto a una remera roja de Coke Studio colgada de un tendedero" },
    { name: "Peggy Gou", slug: "peggy-gou", img: "cs-tile-peggy.jpg", alt: "Peggy Gou con un tapado de piel rojo" },
    { name: "Lollapalooza 2025", slug: "lollapalooza-2025", img: "cs-tile-lolla.jpg", alt: "Amigos brindando con vasos rojos de Coca‑Cola en el Lollapalooza" },
  ],
  lineup: {
    title: "Line Up Lollapalooza Argentina 2025: Tres días imperdibles",
    days: [
      ["Viernes 21", "Justin Timberlake, Alanis Morissette"],
      ["Sábado 22", "Shawn Mendes, Tool"],
      ["Domingo 23", "Olivia Rodrigo, Tan Biónica, Rüfüs Du Sol"],
    ],
    href: ROSTER("lollapalooza-2025"),
    cta: "Reviví los Mejores Momentos",
  },
};

export const HERO = {
  kicker: "Dale play a la alegría",
  alt: "Un grupo de amigos se saca una selfie en un parque de diversiones de noche, riendo y con vasos rojos de Coca‑Cola",
};

/* ---------- Armá tu beat ---------- */
export const STEPS = 8;
export const TRACKS = [
  { id: "kick", name: "Bombo", color: "#ff4040" },
  { id: "snare", name: "Caja", color: "#ff5c8a" },
  { id: "hat", name: "Hi-hat", color: "#ffd24d" },
  { id: "clap", name: "Palmas", color: "#7fe0ff" },
];
export const BPM_MIN = 80;
export const BPM_MAX = 140;
export const BPM_DEFAULT = 112;
/** Four-on-the-floor starter so the grid is not empty. */
export const START_PATTERN = [
  [1, 0, 0, 0, 1, 0, 0, 0],
  [0, 0, 0, 0, 1, 0, 0, 0],
  [0, 0, 1, 0, 0, 0, 1, 0],
  [0, 0, 0, 0, 0, 0, 0, 1],
];
