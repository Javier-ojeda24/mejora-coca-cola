// Usage: node embed.js <template.src.html> <output.html>
// 1) {{INCLUDE:path}} (relative to src/) is inlined recursively.
// 2) {{IMG:file}} becomes a base64 data URI from ./assets so artboards stay self-contained.
const fs=require("fs"),path=require("path");
const [,, src, out]=process.argv;
const mime={".jpg":"image/jpeg",".png":"image/png",".svg":"image/svg+xml",".webp":"image/webp"};
const inc=(s)=>s.replace(/\{\{INCLUDE:([^}]+)\}\}/g,(_,p)=>inc(fs.readFileSync(path.join(__dirname,p),"utf8")));
let html=inc(fs.readFileSync(src,"utf8"));
html=html.replace(/\{\{IMG:([^}]+)\}\}/g,(_,n)=>{
  const p=path.join(__dirname,"assets",n);
  if(!fs.existsSync(p)) throw new Error("missing asset "+n);
  return "data:"+mime[path.extname(n)]+";base64,"+fs.readFileSync(p).toString("base64");
});
const probe=html.replace(/<svg[\s\S]*?<\/svg>/g,"").replace(/href="https?:\/\/[^"]*"/g,"");
if(/(src|url\()\s*=?\s*["']?https?:\/\//.test(probe)) console.warn("WARN: external src/url() found");
fs.writeFileSync(out,html);
console.log("wrote",out,(html.length/1024).toFixed(0)+"KB");
