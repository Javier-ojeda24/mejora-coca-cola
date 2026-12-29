// Catalogue of the brands section of coca-cola.com/ar/es (all copy, names and legal text come from the official pages).
// Product description + nutrition paragraphs live in nutrition.json (generated from the crawled pages).
import nutrition from "./nutrition.json";
import { asset, SITE } from "./products.js";

// desc / formats are optional overrides (Schweppes comes from the store catalogue, not from the brand pages).
const P = (id, brand, name, tag, big, bg, ink, glow, file, desc, formats) => ({
  id, brand, name, tag, big, bg, ink, glow, img: asset(file),
  desc: desc ?? (nutrition[id]?.desc || ""),
  info: nutrition[id]?.info || [],
  formats: formats || [],
});

export const PRODUCT_BY_ID = Object.fromEntries(
  [
    P("coca-original", "coca-cola", "Coca‑Cola® Sabor Original", "Sabor Original", "Coca‑Cola", "#ea0000", "#ffffff", "#ff4d4d", "coca-original.webp"),
    P("coca-liviano", "coca-cola", "Coca‑Cola® Sabor Liviano", "Sabor Liviano", "Liviano", "#e4e4e6", "#1a1a1a", "#ffffff", "coca-liviano.webp"),
    P("coca-zero", "coca-cola", "Coca‑Cola Zero", "Zero", "Zero", "#121212", "#ffffff", "#ea0000", "coca-zero.webp"),
    P("fanta-pomelo", "fanta", "Fanta Pomelo", "Pomelo", "Pomelo", "#14532d", "#f4ffc2", "#a7d129", "fanta-pomelo.webp"),
    P("fanta-naranja", "fanta", "Fanta Naranja", "Naranja", "Naranja", "#ff9a1f", "#2a1205", "#ffc266", "fanta-lata.webp"),
    P("fanta-naranja-zero", "fanta", "Fanta Naranja Zero", "Naranja · Sin azúcares", "Fanta", "#f58220", "#2a1205", "#ffb066", "fanta-naranja.webp"),
    P("sprite-lima", "sprite", "Sprite Sabor Lima‑Limón", "Lima‑Limón", "Sprite", "#067a38", "#ffffff", "#7be05a", "sprite-lima.webp"),
    P("sprite-zero", "sprite", "Sprite Zero", "Zero · Sin azúcares", "Zero", "#0b3d22", "#efffd2", "#8bd13a", "sprite-zero.webp"),
    P("pwd-mountain", "powerade", "Powerade Mountain Blast", "Mountain Blast · ION4", "Mountain", "#0a4fd6", "#ffffff", "#4fa3ff", "pwd-mountain.webp"),
    P("pwd-gold", "powerade", "Powerade Gold Rush", "Gold Rush · ION4", "Gold Rush", "#f2b705", "#1f1500", "#ffe27a", "pwd-gold.webp"),
    P("pwd-manzana", "powerade", "Powerade Manzana", "Manzana · ION4", "Manzana", "#4d7c0f", "#f7ffe0", "#b7e04a", "pwd-manzana.webp"),
    P("pwd-uva", "powerade", "Powerade Uva", "Uva · ION4", "Uva", "#4c1d95", "#ffffff", "#a78bfa", "pwd-uva.webp"),
    P("pwd-naranja", "powerade", "Powerade Naranja", "Naranja · ION4", "Naranja", "#ea580c", "#1c0a00", "#ffb066", "pwd-naranja.webp"),
    P("pwd-tropical", "powerade", "Powerade Frutas Tropicales", "Frutas Tropicales · ION4", "Tropical", "#c8102e", "#ffffff", "#ff6b6b", "pwd-tropical.webp"),
    P("sw-473-singas", "smartwater", "Smartwater® sin gas", "Lata 473 ml", "Lata", "#dbeafe", "#0b2a6b", "#ffffff", "sw-473-a.webp"),
    P("sw-473-congas", "smartwater", "Smartwater® con gas", "Lata 473 ml", "Con gas", "#7cc4f0", "#052a47", "#e0f4ff", "sw-473-b.webp"),
    P("sw-591-singas", "smartwater", "Smartwater® sin gas", "Botella 591 ml", "smartwater", "#bfe3f5", "#06304a", "#ffffff", "sw-591.webp"),
    P("sw-591-congas", "smartwater", "Smartwater® con gas", "Botella 591 ml", "Con gas", "#2ba8e0", "#03263a", "#b8ecff", "sw-congas.webp"),
    P("sw-991-singas", "smartwater", "Smartwater® sin gas", "Botella 991 ml", "991 ml", "#cfeaf7", "#06304a", "#ffffff", "sw-991.webp"),
    P("sw-1500-singas", "smartwater", "Smartwater® sin gas", "Botella 1.5 Lts", "1.5 Lts", "#a8dcf2", "#06304a", "#ffffff", "sw-1500.webp"),
    P("ades-naranja", "ades", "Soja + Jugo de Naranja", "Frutales", "Naranja", "#f58a1f", "#2a1205", "#ffc27a", "ades-naranja.webp"),
    P("ades-manzana", "ades", "Soja + Jugo de Manzana", "Frutales", "Manzana", "#8fb339", "#1a2a05", "#d4f08a", "ades-manzana.webp"),
    P("ades-durazno", "ades", "Soja + Jugo de Durazno", "Frutales", "Durazno", "#e8806a", "#2a0e08", "#ffc1b3", "ades-durazno.webp"),
    P("ades-anana", "ades", "Soja + Jugo de Ananá", "Frutales", "Ananá", "#f2c230", "#2a1e00", "#fff0a0", "ades-anana.webp"),
    P("ades-tropicales", "ades", "Soja + Jugo de Frutas Tropicales", "Frutales", "Tropicales", "#ff8a65", "#2a0e08", "#ffd0c0", "ades-tropicales.webp"),
    P("ades-frutilla", "ades", "Soja sabor Frutilla", "Frutales", "Frutilla", "#c23b63", "#ffffff", "#ff8fb0", "ades-frutilla.webp"),
    P("ades-almendra", "ades", "AdeS Almendra", "Semillas", "Almendra", "#d9b38c", "#2a1b0a", "#f5e0c8", "ades-almendra.webp"),
    P("ades-almendra-sin", "ades", "AdeS Almendra Sin Azúcar", "Semillas", "Sin azúcar", "#8cc3b0", "#0a2a22", "#d2f0e6", "ades-almendra-sin.webp"),
    P("ades-almendra-vainilla", "ades", "AdeS Almendra Sabor Vainilla", "Semillas", "Vainilla", "#f0d9a0", "#3a2a05", "#fff4d0", "ades-almendra-vainilla.webp"),
    P("ades-soja", "ades", "Soja sabor Natural", "Semillas", "Soja", "#d9d6b0", "#2a2a0a", "#f5f3d0", "ades-soja.webp"),
    // Schweppes: names, formats and features from the public catalogue of tienda.coca-cola.com.ar
    P("sch-tonica", "schweppes", "Schweppes Tónica", "Con azúcares", "Tónica", "#f2c500", "#1a1400", "#ffe566", "sch-tonica.webp", "Agua tónica con azúcares.", ["Lata 310 ml", "Botella 1,5 L"]),
    P("sch-tonica-zero", "schweppes", "Schweppes Tónica Zero", "Zero azúcares", "Zero", "#121212", "#f5d000", "#8a7400", "sch-tonica-zero.webp", "Agua tónica, zero azúcares.", ["Lata 310 ml", "Lata 354 ml"]),
    P("sch-pomelo-zero", "schweppes", "Schweppes Pomelo Zero", "Zero azúcares", "Pomelo", "#0a7c99", "#ffffff", "#5fd3f3", "sch-pomelo-zero.webp", "Sabor pomelo, zero azúcares.", ["Lata 310 ml", "Botella 500 ml", "Botella 1,5 L", "Botella 2,25 L"]),
    P("sch-ginger-ale", "schweppes", "Schweppes Ginger Ale", "Con azúcares · Jengibre", "Ginger Ale", "#1f4d2f", "#f6e7a0", "#4e8f62", "sch-ginger-ale.webp", "Sabor jengibre, con azúcares. Nuevo.", ["Lata 310 ml"]),
    P("sch-citrus", "schweppes", "Schweppes Citrus", "Con azúcares", "Citrus", "#7cb342", "#14260a", "#c5e88a", "sch-citrus.webp", "Sabor cítrico, con azúcares.", ["Botella 1,5 L"]),
    P("sch-salty-lemon", "schweppes", "Schweppes Salty Lemon", "Con azúcares", "Salty Lemon", "#a8d5ba", "#0f2b1c", "#e6fff0", "sch-salty-lemon.webp", "Tónica, con limón y un toque de sal. Con azúcares.", ["Lata 310 ml"]),
  ].map((p) => [p.id, p])
);
const prods = (ids) => ids.map((id) => PRODUCT_BY_ID[id]);

// Brand index tabs, exactly as on /ar/es/brands. Order of tiles is the site's order.
export const CATEGORIES = [
  { id: "todas", label: "Todas las marcas", brands: ["coca-cola", "fanta", "sprite", "schweppes", "ades", "powerade", "smartwater"] },
  { id: "alcoholicas", label: "Bebidas Alcohólicas", brands: ["schweppes"] },
  { id: "carbonatadas", label: "Bebidas Carbonatadas", brands: ["coca-cola", "fanta", "sprite"] },
  { id: "hidratacion", label: "Hidratación", brands: ["powerade"] },
];

const ig = (h) => ({ label: "Instagram", href: `https://www.instagram.com/${h}` });
const fb = (h) => ({ label: "Facebook", href: `https://www.facebook.com/${h}` });
const yt = (h) => ({ label: "YouTube", href: `https://www.youtube.com/${h}` });

export const BRANDS_INFO = {
  "coca-cola": { id: "coca-cola", name: "Coca‑Cola", logo: "coca-cola-logo-arg.png", palette: ["coca-original", "coca-zero", "coca-liviano"], social: [ig("cocacolaar/"), yt("user/cocacola")] },
  fanta: { id: "fanta", name: "Fanta", logo: "fanta_logo.png", social: [ig("fanta_ar/"), fb("fantaargentina/")] },
  sprite: { id: "sprite", name: "Sprite", logo: "sprite-logo.png", social: [fb("spritear/"), ig("spritear/?hl=es-la")] },
  schweppes: { id: "schweppes", name: "Schweppes", logo: "Logo_Schweppes.png", social: [] },
  ades: { id: "ades", name: "AdeS", logo: "ades_logo_enhanced.png", social: [fb("adesargentina"), ig("ades_argentina"), yt("@adesargentina")] },
  powerade: { id: "powerade", name: "Powerade", logo: "logo_pwd.png", social: [ig("poweradear/?hl=es"), fb("poweradeargentina")] },
  smartwater: { id: "smartwater", name: "smartwater", logo: "smartwater-logo_750x750.png", social: [ig("smartwaterar")] },
};

const OFFICIAL = (p) => `${SITE}${p}`;

// Page tree. key = path after /brands/. type: brand | line | hub | gate
export const PAGES = {
  "coca-cola": {
    type: "brand", brand: "coca-cola", crumb: "Productos de Coca‑Cola Argentina",
    h1: "Coca‑Cola", lead: "Coca‑Cola Sabor Original es la bebida gaseosa favorita del mundo y se ha disfrutado desde 1886.",
    products: prods(["coca-original", "coca-zero", "coca-liviano"]),
    productsTitle: "Productos",
    campaigns: [
      { img: "b-xmas.jpg", alt: "Familia brindando en una mesa navideña", title: "¡La espera terminó!", text: "En estas fiestas, conectá con la magia y creá recuerdos inolvidables.", cta: "Sumate", href: OFFICIAL("/offerings/navidad") },
      { img: "b-lolla.webp", alt: "Coca‑Cola Lollapalooza", title: "¡Se viene el Lollapalooza!", text: "Guardá tus tapas doradas. Muy pronto vas a conocer todas las novedades.", cta: "Conocé Coke Studio", href: OFFICIAL("/offerings/coke-studio") },
    ],
    teaser: { img: "b-lasagna.webp", alt: "Mesa con lasaña para compartir", title: "Hay momentos que merecen una pausa", text: "Frená, disfrutá lo que tienes enfrente y hacé de tu comida un momento especial con Coca‑Cola.", cta: "Descubre", href: OFFICIAL("/offerings/coca-cola-y-tus-comidas") },
  },
  fanta: {
    type: "brand", brand: "fanta", crumb: "Fanta Naranja Sin Azúcares",
    h1: "La diversión nunca termina", lead: "El universo Fanta te trae sabores, experiencias y sorpresas. Preparate para más.",
    products: prods(["fanta-naranja-zero", "fanta-pomelo", "fanta-naranja"]),
    subnav: [{ label: "Fanta", to: "fanta" }, { label: "Productos", to: "fanta/productos" }],
    ended: { img: "b-fanta-cinemark.webp", alt: "Promoción Fanta + Cinemark", kicker: "Fanta + Cinemark", title: "Esta promo llegó a su fin", text: "El 2x1 en entradas de Fanta + Cinemark ya terminó. ¡Gracias por ser parte y compartir el terror con Fanta!" },
    explore: { img: "b-fanta-sabores.webp", alt: "Botella de Fanta sabor pomelo", title: "Los sabores de Fanta son otro nivel", text: "Solo o con tus amigos, disfrutá el sabor original de Fanta.", cta: "Quiero explorar", to: "fanta/productos" },
  },
  "fanta/productos": {
    type: "line", brand: "fanta", crumb: "Productos de Fanta", h1: "Productos de Fanta",
    products: prods(["fanta-pomelo", "fanta-naranja", "fanta-naranja-zero"]),
    subnav: [{ label: "Fanta", to: "fanta" }, { label: "Productos", to: "fanta/productos" }],
    back: { label: "Volver a Fanta", to: "fanta" },
  },
  sprite: {
    type: "brand", brand: "sprite", crumb: "Sprite", h1: "Tu Sprite de siempre pero más refrescante",
    lead: "Refrescate con el flow de estas nuevas presentaciones.",
    products: prods(["sprite-lima", "sprite-zero"]),
    carousel: [
      { img: "b-sprite-1.webp", alt: "Sprite Zero, nueva fórmula" },
      { img: "b-sprite-2.webp", alt: "Sprite, nuevas presentaciones" },
      { img: "b-sprite-3.webp", alt: "Sprite, siempre refrescante" },
    ],
    explore: { title: "Productos", text: "Refrescate con el flow de estas nuevas presentaciones.", cta: "Ver productos", to: "sprite/productos" },
    recycle: {
      img: "b-sprite-reciclar.webp", alt: "Botella de Sprite lista para reciclar", title: "Transparente pero más verde", kicker: "¿Cómo reciclarla?",
      steps: ["Vaciala", "Aplastala", "Cerrala", "Depositá las botellas de pet"],
    },
  },
  "sprite/productos": {
    type: "line", brand: "sprite", crumb: "Productos de Sprite", h1: "Sabores de Sprite",
    products: prods(["sprite-lima", "sprite-zero"]),
    note: { title: "Nuestro nuevo sabor irresistible", text: "¡Sprite ahora tiene un nuevo sabor irresistible! Con una nueva fórmula que resalta más el sabor característico." },
    back: { label: "Volver a Sprite", to: "sprite" },
  },
  powerade: {
    type: "brand", brand: "powerade", crumb: "Powerade", h1: "Explore nuestra variedad de sabores Powerade",
    lead: "La bebida deportiva completa, con ION 4, que aporta los 4 electrolitos que perdes al transpirar: sodio, potasio, calcio, magnesio.",
    products: prods(["pwd-gold", "pwd-mountain", "pwd-manzana", "pwd-uva", "pwd-naranja", "pwd-tropical"]),
    productsTitle: "Sabores",
  },
  smartwater: {
    type: "brand", brand: "smartwater", crumb: "smartwater", h1: "Elegí smart®, ahora en lata", lead: "smartwater®",
    heroImg: "b-smart-lata.webp",
    products: prods(["sw-473-singas", "sw-473-congas", "sw-591-singas", "sw-591-congas", "sw-991-singas", "sw-1500-singas"]),
    productsTitle: "Productos",
  },
  ades: {
    type: "hub", brand: "ades", crumb: "AdeS", eyebrow: "La bebida que hace la diferencia", h1: "Tan nutritivo como placentero",
    heroImg: "b-ades-hero.webp",
    products: prods(["ades-naranja", "ades-manzana", "ades-durazno", "ades-anana", "ades-tropicales", "ades-frutilla", "ades-almendra", "ades-soja"]),
    cards: [
      { label: "Frutales", img: "b-ades-frutales.webp", alt: "Tres botellas AdeS sabores Frutales", to: "ades/frutales" },
      { label: "Semillas", img: "b-ades-semillas.webp", alt: "Dos botellas AdeS Semillas: almendras y soja natural", to: "ades/semillas" },
    ],
  },
  "ades/frutales": {
    type: "line", brand: "ades", crumb: "AdeS Frutales", h1: "Productos",
    products: prods(["ades-naranja", "ades-manzana", "ades-durazno", "ades-anana", "ades-tropicales", "ades-frutilla"]),
    back: { label: "Volver a AdeS", to: "ades" },
  },
  "ades/semillas": {
    type: "hub", brand: "ades", crumb: "AdeS Semillas", h1: "Productos", eyebrow: "AdeS Semillas",
    lead: "Probá AdeS a base de Soja y a base de Almendras. Descubrí las bebidas nutritivas de Coca‑Cola Argentina. La bebida que hace la diferencia.",
    products: prods(["ades-almendra", "ades-soja"]),
    cards: [
      { label: "AdeS Almendra", text: "Bebida a base de Almendras.", cta: "Explorar productos", img: "ades-almendra.webp", alt: "Botella de litro AdeS sabor Almendra", to: "ades/semillas/almendra", product: true },
      { label: "AdeS Soja natural", text: "Bebida a base de Soja.", cta: "Explorar productos", img: "ades-soja.webp", alt: "Botella de litro AdeS Soja natural", to: "ades/semillas/soja", product: true },
    ],
    back: { label: "Volver a AdeS", to: "ades" },
  },
  "ades/semillas/almendra": {
    type: "line", brand: "ades", crumb: "AdeS Almendra", h1: "Productos AdeS Almendra",
    products: prods(["ades-almendra", "ades-almendra-sin", "ades-almendra-vainilla"]),
    back: { label: "Volver a Semillas", to: "ades/semillas" },
  },
  "ades/semillas/soja": {
    type: "line", brand: "ades", crumb: "AdeS Soja", h1: "Productos",
    products: prods(["ades-soja"]),
    back: { label: "Volver a Semillas", to: "ades/semillas" },
  },
  // Behind the age gate (as on the official site). The content below uses only public catalogue data.
  schweppes: {
    type: "gate", brand: "schweppes", crumb: "Schweppes", h1: "Schweppes",
    content: {
      type: "brand", brand: "schweppes", crumb: "Schweppes", h1: "Schweppes",
      lead: "Tónica, Pomelo Zero, Ginger Ale, Citrus y Salty Lemon.",
      products: prods(["sch-tonica", "sch-tonica-zero", "sch-pomelo-zero", "sch-ginger-ale", "sch-citrus", "sch-salty-lemon"]),
      productsTitle: "Sabores y formatos",
      shop: "https://tienda.coca-cola.com.ar/schweppes",
    },
  },
};
