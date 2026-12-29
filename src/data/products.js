// Real products from coca-cola.com/ar/es brand pages (names, taglines and formats as written on the site).
// Images live in /public/images and are resolved against Vite's BASE_URL so the build works from any folder.
const img = (name) => `${import.meta.env.BASE_URL}images/${name}`;

export const SHOP = "https://tienda.coca-cola.com.ar/";
const SITE = "https://www.coca-cola.com/ar/es";

export const BRANDS = [
  { id: "coca-cola", name: "Coca‑Cola", url: `${SITE}/brands/coca-cola` },
  { id: "fanta", name: "Fanta", url: `${SITE}/brands/fanta` },
  { id: "sprite", name: "Sprite", url: `${SITE}/brands/sprite` },
  { id: "powerade", name: "Powerade", url: `${SITE}/brands/powerade` },
  { id: "smartwater", name: "smartwater", url: `${SITE}/brands/smartwater` },
  { id: "ades", name: "AdeS", url: `${SITE}/brands/ades` },
];

// b = index in BRANDS. bg/ink/glow drive the whole hero palette when a product is selected.
export const PRODUCTS = [
  { b: 0, name: "Coca‑Cola Sabor Original", big: "Coca‑Cola", tag: "Sabor Original", desc: "Lo ‘urgente’ puede esperar, disfrutar juntos no.", bg: "#ea0000", ink: "#ffffff", glow: "#ff4d4d", img: img("coca-original.webp") },
  { b: 0, name: "Coca‑Cola Zero", big: "Zero", tag: "Zero", desc: "¿La mejor Coca‑Cola de todas? Gran sabor.", bg: "#121212", ink: "#ffffff", glow: "#ea0000", img: img("coca-zero.webp") },
  { b: 1, name: "Fanta Naranja Zero", big: "Fanta", tag: "Naranja · Sin azúcares", desc: "La diversión nunca termina.", bg: "#f58220", ink: "#2a1205", glow: "#ffb066", img: img("fanta-naranja.webp") },
  { b: 1, name: "Fanta Pomelo", big: "Pomelo", tag: "Pomelo", desc: "La diversión nunca termina.", bg: "#14532d", ink: "#f4ffc2", glow: "#a7d129", img: img("fanta-pomelo.webp") },
  { b: 2, name: "Sprite Lima‑Limón", big: "Sprite", tag: "Lima‑Limón", desc: "Tu Sprite de siempre pero más refrescante.", bg: "#067a38", ink: "#ffffff", glow: "#7be05a", img: img("sprite-lima.webp") },
  { b: 2, name: "Sprite Zero", big: "Zero", tag: "Zero · Sin azúcares", desc: "Transparente pero más verde.", bg: "#0b3d22", ink: "#efffd2", glow: "#8bd13a", img: img("sprite-zero.webp") },
  { b: 3, name: "Powerade Mountain Blast", big: "Mountain", tag: "Mountain Blast · ION4", desc: "Powerade con ION4: 4 electrolitos.", bg: "#0a4fd6", ink: "#ffffff", glow: "#4fa3ff", img: img("pwd-mountain.webp") },
  { b: 3, name: "Powerade Gold Rush", big: "Gold Rush", tag: "Gold Rush · ION4", desc: "Powerade con ION4: 4 electrolitos.", bg: "#f2b705", ink: "#1f1500", glow: "#ffe27a", img: img("pwd-gold.webp") },
  { b: 3, name: "Powerade Frutas Tropicales", big: "Tropical", tag: "Frutas Tropicales · ION4", desc: "Powerade con ION4: 4 electrolitos.", bg: "#c8102e", ink: "#ffffff", glow: "#ff6b6b", img: img("pwd-tropical.webp") },
  { b: 4, name: "smartwater sin gas", big: "smartwater", tag: "Sin gas · Botella 591 ml", desc: "Inspirada en las nubes. Hidratación que se siente.", bg: "#bfe3f5", ink: "#06304a", glow: "#ffffff", img: img("sw-591.webp") },
  { b: 4, name: "smartwater con gas", big: "Con gas", tag: "Con gas", desc: "Inspirada en las nubes. Hidratación que se siente.", bg: "#2ba8e0", ink: "#03263a", glow: "#b8ecff", img: img("sw-congas.webp") },
  { b: 5, name: "AdeS Soja + Jugo de Naranja", big: "Naranja", tag: "Soja + Jugo de Naranja", desc: "Tan nutritivo como placentero.", bg: "#f58a1f", ink: "#2a1205", glow: "#ffc27a", img: img("ades-naranja.webp") },
  { b: 5, name: "AdeS Soja + Jugo de Durazno", big: "Durazno", tag: "Soja + Jugo de Durazno", desc: "Tan nutritivo como placentero.", bg: "#e8806a", ink: "#2a0e08", glow: "#ffc1b3", img: img("ades-durazno.webp") },
  { b: 5, name: "AdeS Soja sabor Frutilla", big: "Frutilla", tag: "Soja sabor Frutilla", desc: "Tan nutritivo como placentero.", bg: "#c23b63", ink: "#ffffff", glow: "#ff8fb0", img: img("ades-frutilla.webp") },
];

export const BRAND_LOGOS = [
  { name: "Coca‑Cola", file: "coca-cola-logo-arg.png", url: `${SITE}/brands/coca-cola` },
  { name: "Fanta", file: "fanta_logo.png", url: `${SITE}/brands/fanta` },
  { name: "Sprite", file: "sprite-logo.png", url: `${SITE}/brands/sprite` },
  { name: "Schweppes", file: "Logo_Schweppes.png", url: `${SITE}/brands/schweppes` },
  { name: "Ades", file: "ades_logo_enhanced.png", url: `${SITE}/brands/ades` },
  { name: "Powerade", file: "logo_pwd.png", url: `${SITE}/brands/powerade` },
  { name: "Smartwater", file: "smartwater-logo_750x750.png", url: `${SITE}/brands/smartwater` },
].map((l) => ({ ...l, src: img(l.file) }));

export const asset = img;
export { SITE };
