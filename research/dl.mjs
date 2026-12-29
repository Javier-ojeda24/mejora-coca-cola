import fs from "fs";
const html = fs.readdirSync("raw").map((f) => fs.readFileSync("raw/" + f, "utf8")).join("\n");
const DELIM = new Set([34, 39, 32, 44, 40, 41, 60, 62, 38, 59, 10, 13, 9]);
const tokens = []; { let cur = ""; for (let k = 0; k < html.length; k++) { if (DELIM.has(html.charCodeAt(k))) { if (cur) tokens.push(cur); cur = ""; } else cur += html[k]; } if (cur) tokens.push(cur); }
const idx = new Map(); for (const raw of tokens) { if (!raw.startsWith("/content/dam/")) continue; const parts = raw.split("/"); let last = parts.pop(); if (last.startsWith("width") && parts.length > 3) last = parts.pop(); const path = parts.concat(last).join("/"); if (!idx.has(last)) idx.set(last, path); }
const find = (base) => idx.get(base) || null;
// [file name on the site, local name, mode]  mode: flood (white bg -> alpha), none (already transparent), plain (banner/photo)
const jobs = [
 ["es_coca-cola-sabor-liviano_prod_orginal-bottle_750x750_v1.jpg","coca-liviano","flood"],
 ["latadesktop.png","fanta-lata","flood"],
 ["pwd_uva_500_ml_producto.png","pwd-uva","none"],["pwd_naranja_500_ml_producto.png","pwd-naranja","none"],["pwd_manzana_product.png","pwd-manzana","none"],
 ["producto-473-750x750y.png","sw-473-a","none"],["producto-473-750x750.png","sw-473-b","none"],["producto-991_750x750.png","sw-991","none"],["producto-1500_750x750.png","sw-1500","none"],
 ["manzana.jpg","ades-manzana","flood"],["anana.jpg","ades-anana","flood"],["frutas-tropicales.jpg","ades-tropicales","flood"],
 ["almendras.jpg","ades-almendra","flood"],["almendra-sin-azucar.jpg","ades-almendra-sin","flood"],["almendra-vainilla.jpg","ades-almendra-vainilla","flood"],["soja-natural.jpg","ades-soja","flood"],
 ["countdownnew.jpg","b-lolla","plain"],["lasagna_1198x898.jpg","b-lasagna","plain"],
 ["hero_desktop_2560x1440-recovered.jpg","b-fanta-hero","plain"],["general_card_fanta_halloween_ar_cinemark.jpg","b-fanta-cinemark","plain"],["cardproductosdesk.png","b-fanta-sabores","plain"],
 ["38881_ARG_CAROUSEL_NOSUGAR_1440x810_V2.png","b-sprite-1","plain"],["38137_ARG_HOMEBRAND_1440x810_V2.png","b-sprite-2","plain"],["38137_ARG_HOMEBRAND_1440x810_TWINNING_V2.jpg","b-sprite-3","plain"],["38137_ARG_HOMEBRAND_1280x1024_V2.jpg","b-sprite-reciclar","plain"],
 ["banner-desktop-legal_1440x810.jpg","b-smart-lata","plain"],
 ["46037_ARG_BANNERSONEXP_1440X810_V2.jpg","b-ades-hero","plain"],["frutales-580X580px.jpg","b-ades-frutales","plain"],["46037_ARG_BANNERSONEXP_SEMILLAS_580X580_V1.jpg","b-ades-semillas","plain"],
];
const out = [];
for (const [base, name, mode] of jobs) {
  const p = find(base);
  if (!p) { console.log("NOT FOUND", base); continue; }
  const ext = base.split(".").pop();
  const file = `assets/${name}.${ext}`;
  const r = await fetch("https://www.coca-cola.com" + p, { headers: { "User-Agent": "Mozilla/5.0" } });
  if (!r.ok) { console.log("HTTP", r.status, base); continue; }
  fs.writeFileSync(file, Buffer.from(await r.arrayBuffer()));
  out.push({ name, file, mode });
  console.log("ok", name, mode, (fs.statSync(file).size / 1024).toFixed(0) + "KB", p.replace("/content/dam/onexp/", ""));
}
fs.writeFileSync("assets/jobs.json", JSON.stringify(out));
