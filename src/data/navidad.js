// Content for /navidad. Official copy comes from coca-cola.com/ar/es/offerings/navidad (and its two promo pages);
// the history timeline is built only from public sources, each one named on its card.

export const OFFICIAL_NAVIDAD = "https://www.coca-cola.com/ar/es/offerings/navidad";

export const MARQUEE = ["Compartí", "Brindá", "Juntos", "Fiestas", "En familia", "Mesa grande"];

// Three small "moments" next to the toast. Editorial copy for this redesign (not official text).
export const MOMENTS = [
  { n: "01", title: "La mesa grande", text: "Sillas de más, platos que van y vienen y alguien que siempre llega tarde con el postre." },
  { n: "02", title: "El brindis", text: "Un segundo en que todos levantan el vaso al mismo tiempo. Nadie mira el reloj." },
  { n: "03", title: "La sobremesa", text: "Cuando ya se comió todo y nadie se quiere levantar. Ahí pasan las mejores historias." },
];

// "Best of Coca-Cola at Christmas": public facts only; the stage draws its own illustration for each one.
export const TIMELINE = [
  {
    year: "1931",
    tab: "El Papá Noel",
    art: "santa",
    tone: "#d60000",
    title: "Nace el Papá Noel de Coca‑Cola",
    text: "El ilustrador Haddon Sundblom pinta un Santa cercano y de buen humor. Sus ilustraciones para la marca se publicaron hasta 1964.",
  },
  {
    year: "1993",
    tab: "Los osos polares",
    art: "bear",
    tone: "#14529e",
    title: "Llegan los osos polares",
    text: "La campaña “Siempre Coca‑Cola” presenta al oso polar animado en el aviso “Northern Lights”, y se vuelve un símbolo de la marca.",
  },
  {
    year: "1995",
    tab: "La caravana",
    art: "truck",
    tone: "#a50d0d",
    title: "“Holidays Are Coming”",
    text: "Los camiones iluminados aparecen por primera vez en un aviso de TV y se vuelven la señal de que las fiestas ya llegan.",
  },
  {
    year: "2021",
    tab: "Magia de verdad",
    art: "magia",
    tone: "#8a5a00",
    title: "“La Navidad es mágica cuando la compartimos”",
    text: "La campaña Magia de verdad pone el foco en los vínculos y en estar juntos, con un corto dirigido por Sam Brown.",
  },
  {
    year: "2022",
    tab: "Siempre encuentra la manera",
    art: "casa",
    tone: "#0f6b43",
    title: "“La Navidad siempre encuentra la manera”",
    text: "Historias de personas que superan obstáculos para reunirse, contadas en una serie de antología navideña.",
  },
  {
    year: "2023",
    tab: "Pequeños gestos",
    art: "gestos",
    tone: "#c4122f",
    title: "“Despertá la magia navideña que vive en vos”",
    text: "Una campaña sobre los pequeños gestos, acompañada por la donación de más de 20.000 comidas para familias de todo el país.",
  },
  {
    year: "2025",
    tab: "Mi Papel Mágico",
    art: "papel",
    tone: "#1b3f8c",
    title: "“Mi Papel Mágico”",
    text: "Por WhatsApp, una foto propia se convierte en un papel de regalo personalizado para envolver con los tuyos.",
  },
];

// Promo Vasos, as published on the official promo page. Valid 02/11/2026 – 31/12/2026 or until stock runs out.
export const PROMO_VASOS = {
  ends: "2026-12-31T23:59:59",
  zones: [
    {
      id: "interior",
      label: "Interior",
      note: "Del 2/11 al 31/12/2026 o hasta agotar stock.",
      options: [
        "2 retornables (Coca‑Cola, Zero, Fanta o Sprite) + $4.500: llevás 1 vaso de aluminio mágico de Navidad.",
        "2 no retornables de 1,5 L (Coca‑Cola y/o Zero) + $4.500: llevás el vaso y una Coca‑Cola Zero de 600 ml.",
      ],
    },
    {
      id: "caba",
      label: "CABA y GBA",
      note: "Del 16/11 al 31/12/2026 o hasta agotar stock.",
      options: [
        "3 botellas de 2,25 o 2,5 L (Original, Zero o Liviano) + $4.500: llevás el vaso y una Zero de 2,25 o 2,5 L.",
        "3 botellas de 600 ml + $4.500: llevás el vaso.",
      ],
    },
  ],
  legal: "Máximo 1 canje por transacción. Los términos y condiciones pueden variar en cada provincia: consultá el detalle en la página oficial. Consultas: 0800‑888‑8888.",
};

// El Regalo Más Esperado: ended on 27/12/2026 23:59.
export const REGALO = {
  steps: [
    "Buscá las tapas plateadas con QR en tu comercio más cercano.",
    "Escaneá el QR de la tapa.",
    "Cargá el código que está debajo de la tapa.",
    "¡Ya estás participando por grandes premios!",
  ],
  prizes: ["Cupones de Cinemark, McDonald's y Mercado Libre", "Un auto 0 km por semana"],
};

export const CARD_MESSAGES = [
  "Esta mesa es más linda con vos.",
  "Que no falte un brindis, ni una risa.",
  "Lo mejor de las fiestas es estar juntos.",
  "Gracias por compartir otro año.",
];

export const CARD_THEMES = [
  { id: "rojo", label: "Rojo Coca‑Cola", bg: "#e60000", ink: "#ffffff", accent: "#ffd166" },
  { id: "pino", label: "Verde pino", bg: "#0b3d22", ink: "#fff6e5", accent: "#ff8a80" },
  { id: "nieve", label: "Nieve", bg: "#fff6e5", ink: "#7a0000", accent: "#e60000" },
];
