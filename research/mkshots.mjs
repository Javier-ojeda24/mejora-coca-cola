// Dev tool: dist/shot_*.html = built index.html + a tiny script that opens a menu / passes the age gate, for screenshots.
import fs from "fs";
const h = fs.readFileSync("dist/index.html", "utf8");
const lib = `var $$=function(s){return [].slice.call(document.querySelectorAll(s))};var at=function(ms,fn){setTimeout(function(){try{fn()}catch(e){}},ms)};
var setSel=function(el,v){Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype,'value').set.call(el,String(v));el.dispatchEvent(new Event('change',{bubbles:true}))};
var eager=function(){$$('img').forEach(function(i){i.loading='eager'})};`;
const shots = {
  d: `at(1200,function(){$$('.nav__btn')[0].click();eager()});`,
  i: `at(1200,function(){$$('.nav__btn')[1].click();eager()});`,
  b: `at(1200,function(){$$('.nav__more')[0].click()});`,
  sch: `at(1200,function(){var s=$$('.gate select');setSel(s[0],15);setSel(s[1],3);setSel(s[2],1990);$$('.gate button[type=submit]')[0].click()});at(2200,eager);`,
  eager: `at(1000,eager);at(2500,eager);`,
  schlast: `at(1200,function(){var q=$$('.gate select');setSel(q[0],15);setSel(q[1],3);setSel(q[2],1990);$$('.gate button[type=submit]')[0].click()});at(2200,function(){var l=$$('.lid');l[l.length-1].click();eager()});`,
  cardopen: `at(1200,function(){$$('.prod__info summary')[1].click();eager()});`,
};
for (const [n, body] of Object.entries(shots)) fs.writeFileSync(`dist/shot_${n}.html`, h.replace("<body>", () => `<body><script>${lib}${body}</script>`));
console.log("shots:", Object.keys(shots).join(", "));
