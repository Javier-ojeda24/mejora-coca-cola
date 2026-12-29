// Copy for /coca-cola-y-tus-comidas. Official strings are kept literal (incl. U+2011 in "Coca‑Cola").
export const HERO = {
  title: "Hay momentos en los que el mundo puede esperar",
  lead: "Cada persona tiene su forma de disfrutar esos momentos. Queremos conocer la tuya.",
  cta: "Contanos",
};

export const PAUSA = {
  title: "Una pausa para compartir",
  lead: "Entre tareas y reuniones, también hay tiempo para sentarse a la mesa y disfrutar el almuerzo con tus compañeros.",
  options: [15, 30, 45],
  waiting: "Dejá el celu, el mundo puede esperar.",
  done: "¡Buen provecho!",
};

export const MOMENTOS_TITLE = "Descubrí momentos para frenar";

export const MOMENTOS = [
  { id: "cena", title: "Cena con amigos", text: "Guardate un espacio para dejar todo de lado, sentarte a la mesa y disfrutar.", img: "cm-pizza.jpg", alt: "Una pareja comparte una pizza con vasos de Coca‑Cola Zero", hour: "21:00" },
  { id: "trabajo", title: "Almuerzo en el trabajo", text: "Hacete un lugar entre tareas y reuniones para alejarte de la pantalla y disfrutar el almuerzo.", img: "cm-pasta.jpg", alt: "Una pareja comparte un plato de espagueti con Coca‑Cola Zero", hour: "13:00" },
  { id: "finde", title: "Almuerzo de finde", text: "Dejá el apuro para otro momento y disfrutá de sentarte a la mesa sin mirar el reloj.", img: "cm-pollo.jpg", alt: "Una familia disfruta pollo asado en la mesa con Coca‑Cola Zero", hour: "13:30" },
];

export const ENCUESTA = {
  title: "Compartí con quien quieras",
  question: "¿Cómo preferís disfrutar tus comidas?",
  lead: "Elegí tu opción, así podemos conocerte mejor y pensar experiencias para vos.",
  options: [
    { id: "delivery", label: "Pidiendo delivery", img: "cm-emoji-pizza.png", alt: "Emoji de pizza" },
    { id: "casa", label: "Cocinando en casa", img: "cm-emoji-fried_egg.png", alt: "Emoji de sartén con huevo" },
    { id: "fuera", label: "Saliendo a comer fuera", img: "cm-emoji-hamburger.png", alt: "Emoji de hamburguesa" },
  ],
  send: "Enviar",
  thanks: "¡Gracias por elegir!",
  thanksText: "Lo que elegiste nos ayuda a conocerte y pensar experiencias para vos.",
  storeKey: "cm-eleccion",
};

export const REDES = [
  { id: "facebook", label: "Facebook", href: "https://www.facebook.com/CocaColaCoAr" },
  { id: "instagram", label: "Instagram", href: "https://www.instagram.com/cocacolaar" },
  { id: "youtube", label: "YouTube", href: "https://www.youtube.com/user/cocacola" },
];

export const MARQUEE = ["Mesa servida", "Sin apuro", "Sin pantallas", "Para compartir", "El mundo puede esperar", "#AFKMeals"];

const pad = (n) => String(n).padStart(2, "0");
/** Local date as YYYYMMDDTHHMMSS (floating time, no timezone surprises). */
const stamp = (d) => `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}T${pad(d.getHours())}${pad(d.getMinutes())}00`;
const esc = (s) => s.replace(/[\\;,]/g, (m) => `\\${m}`).replace(/\r?\n/g, "\\n");

/** Next `n` days starting today: [{ value: "YYYY-MM-DD", label: "Hoy" | "Mañana" | "lunes 4/8" }]. */
export function nextDays(n = 7, from = new Date()) {
  const names = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];
  return Array.from({ length: n }, (_, i) => {
    const d = new Date(from.getFullYear(), from.getMonth(), from.getDate() + i);
    const value = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
    const base = `${names[d.getDay()]} ${d.getDate()}/${d.getMonth() + 1}`;
    return { value, label: i === 0 ? `Hoy, ${base}` : i === 1 ? `Mañana, ${base}` : base };
  });
}

/** Parses "YYYY-MM-DD" + "HH:MM" into a local Date, or null when invalid. */
export function parseSlot(day, time) {
  const d = /^(\d{4})-(\d{2})-(\d{2})$/.exec(day || "");
  const t = /^(\d{2}):(\d{2})$/.exec(time || "");
  if (!d || !t) return null;
  const date = new Date(+d[1], +d[2] - 1, +d[3], +t[1], +t[2]);
  return Number.isNaN(date.getTime()) ? null : date;
}

/** Real RFC 5545 calendar file: one event, 1 hour long. */
export function buildIcs(title, start, now = new Date()) {
  const end = new Date(start.getTime() + 60 * 60 * 1000);
  const utc = `${now.getUTCFullYear()}${pad(now.getUTCMonth() + 1)}${pad(now.getUTCDate())}T${pad(now.getUTCHours())}${pad(now.getUTCMinutes())}${pad(now.getUTCSeconds())}Z`;
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Coca-Cola AR//Comidas//ES",
    "CALSCALE:GREGORIAN",
    "BEGIN:VEVENT",
    `UID:${stamp(start)}-${Math.abs([...title].reduce((h, c) => (h * 31 + c.charCodeAt(0)) | 0, 7))}@coca-cola-comidas`,
    `DTSTAMP:${utc}`,
    `DTSTART:${stamp(start)}`,
    `DTEND:${stamp(end)}`,
    `SUMMARY:${esc(`${title} — el mundo puede esperar`)}`,
    "END:VEVENT",
    "END:VCALENDAR",
    "",
  ].join("\r\n");
}

export const inviteUrl = (title, dayLabel, time) =>
  `https://wa.me/?text=${encodeURIComponent(`Te invito a frenar: ${title}, ${dayLabel} a las ${time}`)}`;
