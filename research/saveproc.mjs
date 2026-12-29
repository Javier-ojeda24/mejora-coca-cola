// Dev tool: reads the DOM dumped from proc.html and writes the processed WebP files into public/images.
import fs from "fs";
const dom = fs.readFileSync(process.argv[2], "utf8");
const m = dom.match(/<pre id="o">([\s\S]*?)<\/pre>/);
if (!m || m[1] === "WORKING") { console.error("processing did not finish"); process.exit(1); }
const json = m[1].split("&amp;").join("&").split("&lt;").join("<").split("&gt;").join(">").split("&quot;").join('"');
const out = JSON.parse(json);
const meta = {};
for (const [name, v] of Object.entries(out)) {
  const file = `../public/images/${name}.webp`;
  fs.writeFileSync(file, Buffer.from(v.data.split(",")[1], "base64"));
  meta[name] = [v.w, v.h];
  console.log(name.padEnd(24), `${v.w}x${v.h}`.padEnd(10), (fs.statSync(file).size / 1024).toFixed(0) + "KB");
}
fs.writeFileSync("assets/meta.json", JSON.stringify(meta));
