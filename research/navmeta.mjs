// Dev tool: for each public page linked from the header menus, prints its title, meta description and main images.
import fs from "fs";
const pages = ["offerings/navidad", "offerings/coca-cola-y-tus-comidas", "offerings/juntos-en-todas", "offerings/coke-studio", "sustainability", "social", "sustainability/aliados", "offerings/links-a-tiendas"];
const DELIM = new Set([34, 39, 32, 44, 40, 41, 60, 62, 38, 59, 10, 13, 9]);
const tokens = (h) => { const out = []; let cur = ""; for (let k = 0; k < h.length; k++) { if (DELIM.has(h.charCodeAt(k))) { if (cur) out.push(cur); cur = ""; } else cur += h[k]; } if (cur) out.push(cur); return out; };
const meta = (h, name) => { const i = h.indexOf(name); if (i < 0) return null; const j = h.indexOf("content=", i); if (j < 0) return null; const q = h[j + 8]; return h.slice(j + 9, h.indexOf(q, j + 9)); };
const result = {};
for (const p of pages) {
  const r = await fetch("https://www.coca-cola.com/ar/es/" + p, { headers: { "User-Agent": "Mozilla/5.0" } });
  const h = await r.text();
  const title = (h.match(/<title>([^<]*)<\/title>/) || [])[1];
  const desc = meta(h, 'name="description"');
  const og = meta(h, 'property="og:image"');
  const imgs = [...new Set(tokens(h.slice(h.indexOf("<body"))).filter((t) => t.startsWith("/content/dam/") && /\.(jpg|jpeg|png|webp)/.test(t) && !t.includes("/icons/")).map((t) => { const parts = t.split("/"); let last = parts.pop(); if (last.startsWith("width")) last = parts.pop(); return parts.concat(last).join("/"); }))].slice(0, 4);
  result[p] = { status: r.status, finalUrl: r.url.replace("https://www.coca-cola.com", ""), title, desc, og, imgs };
  console.log("\n##", p, r.status, r.url.replace("https://www.coca-cola.com", ""));
  console.log(" title:", title);
  console.log(" desc :", desc);
  console.log(" imgs :", imgs.map((i) => i.replace("/content/dam/onexp/", "")).join("\n        "));
}
fs.writeFileSync("assets/navmeta.json", JSON.stringify(result, null, 1));
