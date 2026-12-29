// Dev tool: downloads the thumbnails used by the header mega-menus and writes assets/jobs-nav.json for mkproc.mjs.
import fs from "fs";
const base = "https://www.coca-cola.com/content/dam/onexp/ar/es/";
const jobs = [
  ["offerings/juntos-en-todas/2025/banner_desktop_abuela_nieta.jpg", "nav-juntos"],
  ["sustainability/new-sustainability/coca_banner-desktop_1440x810.jpg", "nav-sust"],
  ["social/shared-future-diversity-inclusion.jpeg", "nav-social"],
  ["sustainability/aliados-por-el-agua/aliados_por_el_agua_ar_desktop.jpg", "nav-aliados"],
];
const out = [];
for (const [p, name] of jobs) {
  const r = await fetch(base + p, { headers: { "User-Agent": "Mozilla/5.0" } });
  if (!r.ok) { console.log("HTTP", r.status, p); continue; }
  const ext = p.split(".").pop();
  const file = `assets/${name}.${ext}`;
  fs.writeFileSync(file, Buffer.from(await r.arrayBuffer()));
  out.push({ name, file, mode: "plain", max: 720 });
  console.log("ok", name, (fs.statSync(file).size / 1024).toFixed(0) + "KB");
}
fs.writeFileSync("assets/jobs-nav.json", JSON.stringify(out));
