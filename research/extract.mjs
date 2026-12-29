// Dev tool: turns raw brand-page HTML into ordered content blocks (headings, text, buttons, images).
import fs from "fs";
const dec = (s) => s.replace(/&#x2011;/g, "‑").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&#34;|&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&#61;/g, "=").replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16))).replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(+d));
const txt = (s) => dec(s.replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();
const bestSrc = (srcset) => { const c = srcset.split(",").map((x) => x.trim().split(/\s+/)).map(([u, w]) => [u, parseInt(w) || 0]).filter(([, w]) => w <= 1338); c.sort((a, b) => b[1] - a[1]); return c[0]?.[0] || srcset.split(",")[0].trim().split(/\s+/)[0]; };
for (const f of fs.readdirSync("raw")) {
  let h = fs.readFileSync("raw/" + f, "utf8");
  h = h.slice(h.indexOf("<body"));
  h = h.replace(/<script[\s\S]*?<\/script>/g, "").replace(/<style[\s\S]*?<\/style>/g, "").replace(/<noscript[\s\S]*?<\/noscript>/g, "").replace(/<!--[\s\S]*?-->/g, "");
  const blocks = [];
  const re = /<(h[1-6]|p|button|a|img|li)\b([^>]*)>([\s\S]*?)(?=<(?:h[1-6]|p|button|a|img|li)\b|$)/gi;
  let m;
  while ((m = re.exec(h))) {
    const [, tag, attrs, rest] = m;
    const t = tag.toLowerCase();
    if (t === "img") {
      const src = (attrs.match(/\bsrc="([^"]+)"/) || [])[1]; const alt = dec((attrs.match(/\balt="([^"]*)"/) || [])[1] || "");
      const ss = (attrs.match(/\bsrcset="([^"]+)"/) || [])[1];
      if (src && src.includes("/content/dam/")) blocks.push({ t: "img", src: ss ? bestSrc(ss) : src, alt });
      continue;
    }
    const body = txt(rest.split(/<\/(?:h[1-6]|p|button|a|li)>/i)[0]);
    if (!body || body.includes("<li>") || body.includes("&lt;") || body.length > 6000) continue;
    if (t === "a") { const href = dec((attrs.match(/\bhref="([^"]*)"/) || [])[1] || ""); blocks.push({ t: "a", text: body, href }); }
    else if (t === "li") continue;
    else blocks.push({ t, text: body });
  }
  // dedupe consecutive repeats
  const out = blocks.filter((b, i) => !(i && JSON.stringify(b) === JSON.stringify(blocks[i - 1])));
  fs.writeFileSync("pages/" + f.replace(".html", ".json"), JSON.stringify(out, null, 1));
  console.log(f.padEnd(34), out.length, "blocks");
}
