// Dev tool: builds src/data/nutrition.json (description + legal/ingredient paragraphs per product)
// from the extracted brand pages in research/pages. Nothing is retyped by hand.
import fs from "fs";

const norm = (s) => s.split("\u2011").join("-").split("®").join("").trim().toLowerCase();
const page = (n) => JSON.parse(fs.readFileSync(`pages/${n}.json`, "utf8"));
const STOP = ["seguí nuestras redes", "sobre nosotros", "nuestro nuevo sabor irresistible", "hay momentos que merecen una pausa"];
const isCaps = (t) => t === t.toUpperCase() && t.length > 20;

// spec: [productId, headingText, headingTag]
const specs = {
  "brands_coca-cola": [["coca-original", "Coca-Cola Sabor Original", "h3"], ["coca-liviano", "Coca-Cola Sabor Liviano", "h3"], ["coca-zero", "Coca-Cola Zero", "h3"]],
  brands_fanta_productos: [["fanta-pomelo", "Fanta Pomelo", "h2"], ["fanta-naranja", "Fanta Naranja", "h2"], ["fanta-naranja-zero", "Fanta Naranja Zero", "h2"]],
  brands_sprite_productos: [["sprite-lima", "Sprite Sabor Lima-Limón", "h2"], ["sprite-zero", "Sprite Zero", "h2"]],
  brands_powerade: [["pwd-gold", "Powerade Gold Rush", "h2"], ["pwd-mountain", "Powerade Mountain Blast", "h2"], ["pwd-manzana", "Powerade Manzana", "h2"], ["pwd-uva", "Powerade Uva", "h2"], ["pwd-naranja", "Powerade Naranja", "h2"], ["pwd-tropical", "Powerade Frutas Tropicales", "h2"]],
  brands_smartwater: [["sw-473-singas", "Smartwater sin gas | Lata 473 ml", "h3"], ["sw-473-congas", "Smartwater con gas | Lata 473 ml", "h3"], ["sw-591-singas", "Smartwater sin gas | Botella 591 ml", "h3"], ["sw-591-congas", "Smartwater con gas | Botella 591 ml", "h3"], ["sw-991-singas", "Smartwater sin gas | Botella 991 ml", "h3"], ["sw-1500-singas", "Smartwater sin gas | Botella 1.5 Lts", "h3"]],
  brands_ades_frutales: [["ades-naranja", "Soja + Jugo de Naranja", "h2"], ["ades-manzana", "Soja + Jugo de Manzana", "h2"], ["ades-durazno", "Soja + Jugo de Durazno", "h2"], ["ades-anana", "Soja + Jugo de Ananá", "h2"], ["ades-tropicales", "Soja + Jugo de Frutas Tropicales", "h2"], ["ades-frutilla", "Soja sabor Frutilla", "h2"]],
  brands_ades_semillas_almendra: [["ades-almendra", "AdeS Almendra", "h2"], ["ades-almendra-sin", "AdeS Almendra Sin Azúcar", "h2"], ["ades-almendra-vainilla", "AdeS Almendra Sabor Vainilla", "h2"]],
  brands_ades_semillas_soja: [["ades-soja", "Soja sabor Natural", "h2"]],
};

const out = {};
for (const [file, list] of Object.entries(specs)) {
  const blocks = page(file);
  const at = list.map(([id, text, tag]) => ({ id, i: blocks.findIndex((b) => b.t === tag && norm(b.text) === norm(text)) }));
  for (const a of at) if (a.i < 0) console.log("HEADING NOT FOUND", file, a.id);
  const found = at.filter((a) => a.i >= 0).sort((x, y) => x.i - y.i);
  found.forEach((a, k) => {
    let end = k + 1 < found.length ? found[k + 1].i : blocks.length;
    for (let j = a.i + 1; j < end; j++) {
      const b = blocks[j];
      if ((b.t === "h2" || b.t === "h3" || b.t === "h4") && STOP.includes(norm(b.text))) { end = j; break; }
    }
    const paras = [];
    for (let j = a.i + 1; j < end; j++) {
      const b = blocks[j];
      if (b.t === "p") paras.push({ p: b.text });
      else if ((b.t === "h3" || b.t === "h2") && norm(b.text) === "ingredientes") paras.push({ h: "Ingredientes" });
    }
    let desc = "";
    if (paras.length && paras[0].p && !isCaps(paras[0].p)) desc = paras.shift().p;
    // drop empty marker at the end and tidy
    out[a.id] = { desc, info: paras.filter((x) => x.p || x.h) };
  });
}
fs.writeFileSync("../src/data/nutrition.json", JSON.stringify(out, null, 1));
for (const [id, v] of Object.entries(out)) console.log(id.padEnd(24), "desc:", v.desc ? v.desc.slice(0, 40).padEnd(40) : "(none)".padEnd(40), "| info paras:", v.info.length);
console.log("products:", Object.keys(out).length);
