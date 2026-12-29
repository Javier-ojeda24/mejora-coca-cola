// Dev tool: dist/m_probe.html loads the app in a 390px iframe for the route in its own hash and reports layout metrics.
import fs from "fs";
const html = `<!doctype html><body style="margin:0;background:#777"><iframe id="f" width="390" height="900" style="border:0;display:block"></iframe><script>
var f=document.getElementById('f');f.src='./index.html#'+location.hash.slice(1);
var tall=location.search.indexOf('tall')>-1;if(tall)f.height=5200;
setTimeout(function(){
  var d=f.contentDocument,e=d.documentElement,w=f.contentWindow;
  var imgs=[].slice.call(d.images);imgs.forEach(function(i){i.loading='eager'});
  setTimeout(function(){
    var small=[].slice.call(d.querySelectorAll('a,button,summary,select')).filter(function(x){var r=x.getBoundingClientRect();var cs=getComputedStyle(x);return r.width>0&&r.height>0&&cs.visibility!=='hidden'&&(r.height<40)&&!x.closest('.ftr,.sr-only,.nav__sheet,.car__dots')}).slice(0,8).map(function(x){var r=x.getBoundingClientRect();return (x.className||x.tagName)+' '+Math.round(r.width)+'x'+Math.round(r.height)});
    var over=[].slice.call(d.querySelectorAll('main *, header *')).filter(function(x){var r=x.getBoundingClientRect();return r.width>0&&r.right>e.clientWidth+2&&getComputedStyle(x).position!=='fixed'&&!x.closest('.ribbon,.studio .out,.pick__big,.bub,.pick__tabs,.bidx__tabs,.pick__disc,.pick__ring,.car__track,.prod__word,.nav__sheet')}).slice(0,6).map(function(x){return x.tagName+'.'+(typeof x.className==='string'?x.className:'')});
    var broken=imgs.filter(function(i){return i.complete&&i.naturalWidth===0}).length;
    var burger=d.querySelector('.nav__burger');var vis=burger&&getComputedStyle(burger).display!=='none';
    var r={route:location.hash,scrollW:e.scrollWidth,clientW:e.clientWidth,burgerVisible:vis,navMainHidden:getComputedStyle(d.querySelector('.nav__main')).display==='none',small:small,overflowEls:over,broken:broken};
    if(burger&&vis&&!tall){burger.click();setTimeout(function(){var s=d.querySelector('.nav__sheet');r.sheetOpen=s&&!s.hidden;r.sheetLinks=s?s.querySelectorAll('a').length:0;document.title=JSON.stringify(r)},400)}
    else document.title=JSON.stringify(r);
  },1800);
},2200);
</script></body>`;
fs.writeFileSync("dist/m_probe.html", html);
console.log("mobile probe written");
