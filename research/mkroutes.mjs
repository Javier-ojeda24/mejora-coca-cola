// Dev tool: writes dist/t_probe.html = built index.html + a probe that reports errors, h1, product cards and broken images.
import fs from "fs";
const h = fs.readFileSync("dist/index.html", "utf8");
const probe = `
window.__e=[];window.addEventListener('error',function(e){__e.push(e.message)});window.addEventListener('unhandledrejection',function(e){__e.push(String(e.reason))});
setTimeout(function(){
  [].slice.call(document.images).forEach(function(i){i.loading='eager'});
  setTimeout(function(){
    var imgs=[].slice.call(document.images);
    var broken=imgs.filter(function(i){return i.complete&&i.naturalWidth===0}).map(function(i){return i.getAttribute('src')});
    var q=function(s){return document.querySelectorAll(s).length};
    var h1=document.querySelector('h1');
    document.title=JSON.stringify({route:location.hash,err:window.__e,h1:h1&&h1.textContent.trim().slice(0,60),prod:q('.prod'),sel:q('.pick'),rail:q('.lid'),camps:q('.camp'),tiles:q('.bcard'),imgs:imgs.length,broken:broken,footer:q('.ftr'),scrollW:document.documentElement.scrollWidth,clientW:document.documentElement.clientWidth});
  },1500);
},1500);`;
fs.writeFileSync("dist/t_probe.html", h.replace("<body>", () => "<body><script>" + probe + "</script>"));
console.log("probe written");
