// Dev tool: builds dist/act_*.html = built index.html + a scripted interaction scenario that writes its results into document.title.
import fs from "fs";
const h = fs.readFileSync("dist/index.html", "utf8");
const lib = `
window.__e=[];window.addEventListener('error',function(e){__e.push(e.message)});window.addEventListener('unhandledrejection',function(e){__e.push(String(e.reason))});
var R={};var $=function(s){return document.querySelector(s)},$$=function(s){return [].slice.call(document.querySelectorAll(s))};
var T=function(el){return el?el.textContent.replace(/\\s+/g,' ').trim():null};
var setSel=function(el,v){Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype,'value').set.call(el,String(v));el.dispatchEvent(new Event('change',{bubbles:true}))};
var key=function(el,k){el.dispatchEvent(new KeyboardEvent('keydown',{key:k,bubbles:true}))};
var at=function(ms,fn){setTimeout(function(){try{fn()}catch(e){R['ERR@'+ms]=String(e)}},ms)};
var done=function(ms){at(ms,function(){R.errors=window.__e;document.title=JSON.stringify(R)})};
`;
const scenarios = {
  index: `
at(1500,function(){R.all=$$('.bcard__name').map(T)});
at(1800,function(){$('[data-id=carbonatadas]').click()});
at(2600,function(){R.carbonatadas=$$('.bcard__name').map(T);R.tabSel=$$('[role=tab]').map(function(t){return t.getAttribute('aria-selected')})});
at(2900,function(){setSel($('.bidx__sort select'),'za')});
at(3700,function(){R.sortZA=$$('.bcard__name').map(T)});
at(3900,function(){setSel($('.bidx__sort select'),'az')});
at(4700,function(){R.sortAZ=$$('.bcard__name').map(T);key($('[data-id=carbonatadas]'),'ArrowRight')});
at(5500,function(){R.afterArrow=$$('.bcard__name').map(T);R.focusIsHidratacion=document.activeElement&&document.activeElement.getAttribute('data-id')});
at(5800,function(){key($('[data-id=hidratacion]'),'ArrowRight')});
at(6600,function(){R.wrapToTodas=$$('.bcard__name').length;$('.bcard').click()});
at(7600,function(){R.hashAfterClick=location.hash;R.h1=T($('h1'))});
done(8000);`,
  header: `
at(1500,function(){R.popHiddenAtStart=$$('.nav__pop').map(function(p){return p.hidden});var b=$$('.nav__btn')[0];R.btn=T(b);b.click()});
at(2000,function(){var p=$$('.nav__pop')[0];R.descubriOpen=!p.hidden;R.descubriLinks=[].slice.call(p.querySelectorAll('a')).map(T);R.expanded=$$('.nav__btn')[0].getAttribute('aria-expanded');key(document,'Escape')});
at(2500,function(){R.afterEscape=$$('.nav__pop')[0].hidden;$$('.nav__more')[0].click()});
at(3000,function(){var p=$$('.nav__pop')[2];R.comprarOpen=!p.hidden;R.comprarLinks=[].slice.call(p.querySelectorAll('a')).map(T)});
at(3300,function(){var a=$$('.nav__main a.l')[0];R.marcasLink=T(a)+' '+a.getAttribute('href');a.click()});
at(4200,function(){R.hash=location.hash;R.h1=T($('h1'))});
at(4500,function(){var l=$('header.nav a[aria-label]');l.click()});
at(5400,function(){R.backHome=location.hash;R.h1b=T($('h1'))});
done(5800);`,
  prod: `
at(1500,function(){var d=$$('.prod__info');R.cards=$$('.prod').length;R.openAtStart=d.map(function(x){return x.open});d[0].querySelector('summary').click()});
at(2200,function(){var d=$$('.prod__info')[0];R.firstOpen=d.open;R.legalParas=d.querySelectorAll('.prod__legal p').length;R.legalH=[].slice.call(d.querySelectorAll('.prod__legal h4')).map(T);R.sample=T(d.querySelector('.prod__legal p')).slice(0,90);$('.pick__arrow--next').click()});
at(3200,function(){R.nameAfterNext=T($('.pick__name'));R.count=T($('.pick__count'));key(window,'ArrowRight')});
at(4300,function(){R.nameAfterKey=T($('.pick__name'))});
done(4600);`,
  sprite: `
at(1500,function(){R.slides=$$('.car__slide').length;R.tr0=$('.car__track').style.transform;$('.car__btn--next').click()});
at(2200,function(){R.tr1=$('.car__track').style.transform;$('.car__btn--prev').click();$('.car__btn--prev').click()});
at(3000,function(){R.tr2=$('.car__track').style.transform;R.dots=$$('.car__dots button').map(function(b){return b.getAttribute('aria-current')});R.steps=$$('.recycle li').map(T)});
done(3300);`,
  gateinvalid: `at(1500,function(){$('.gate button[type=submit]').click()});at(2200,function(){R.msg=T($('.gate__err'))});done(2500);`,
  gatedenied: `at(1500,function(){var s=$$('.gate select');var y=new Date().getFullYear()-10;setSel(s[0],1);setSel(s[1],1);setSel(s[2],y);});at(2000,function(){$('.gate button[type=submit]').click()});at(2700,function(){R.title=T($('.gate h2'));R.text=T($('.gate p'));R.form=!!$('.gate form')});done(3000);`,
  menu: `
at(1500,function(){$$('.nav__btn')[0].click()});
at(2200,function(){var p=$('.nav__pop.mega');R.descubriVisible=!p.hidden;var r=p.getBoundingClientRect();R.descubriRect=[Math.round(r.left),Math.round(r.right),Math.round(r.top),Math.round(r.bottom)];R.vw=innerWidth;R.cards=p.querySelectorAll('.mcard').length;R.titles=[].slice.call(p.querySelectorAll('.mcard b')).map(T);R.hrefs=[].slice.call(p.querySelectorAll('.mcard')).map(function(a){return a.getAttribute('href').split('/').slice(-1)[0]});[].slice.call(p.querySelectorAll('img')).forEach(function(i){i.loading='eager'})});
at(3400,function(){var imgs=[].slice.call($('.nav__pop.mega').querySelectorAll('img'));R.imgsOk=imgs.every(function(i){return i.complete&&i.naturalWidth>0});R.imgCount=imgs.length;key(document,'Escape')});
at(3900,function(){R.closedByEscape=$('.nav__pop.mega').hidden;$$('.nav__btn')[1].click()});
at(4600,function(){var p=$$('.nav__pop.mega')[1];R.impactoVisible=!p.hidden;R.impactoCards=p.querySelectorAll('.mcard').length;var r=p.getBoundingClientRect();R.impactoRect=[Math.round(r.left),Math.round(r.right)];[].slice.call(p.querySelectorAll('img')).forEach(function(i){i.loading='eager'})});
at(5800,function(){var imgs=[].slice.call($$('.nav__pop.mega')[1].querySelectorAll('img'));R.impactoImgsOk=imgs.every(function(i){return i.complete&&i.naturalWidth>0});key(document,'Escape')});
at(6300,function(){$('.nav__more').click()});
at(7000,function(){var p=$('.nav__pop.buy');R.buyVisible=!p.hidden;R.buyItems=[].slice.call(p.querySelectorAll('.bitem b')).map(T);var r=p.getBoundingClientRect();R.buyRect=[Math.round(r.left),Math.round(r.right)]});
done(7400);`,
  gatepass: `
at(1500,function(){var s=$$('.gate select');setSel(s[0],15);setSel(s[1],3);setSel(s[2],1990)});
at(2000,function(){$('.gate button[type=submit]').click()});
at(2900,function(){R.h1=T($('h1'));R.gateGone=!$('.gate');R.prods=$$('.prod').length;R.names=$$('.prod h3').map(T);R.formats=$$('.prod')[2]&&$$('.prod')[2].querySelectorAll('.prod__formats li').length;R.selector=!!$('.pick');R.heroCta=$('.pick__info .btn').getAttribute('href');R.heroCtaText=T($('.pick__info .btn'));R.note=T($('.srcnote'));R.sessionFlag=sessionStorage.getItem('age-ok')});
done(3300);`,
  home: `
at(2000,function(){var l=$$('.ribbon__i').slice(0,6);R.ribbonLinks=l.map(function(a){return T(a)+':'+getComputedStyle(a).color});R.ribbonHidden=$$('.ribbon__i[aria-hidden=true]').length;R.ribbonFocusable=$$('.ribbon__i:not([tabindex="-1"])').length;R.promoA=!!$('.promoA');R.promoB=!!$('.promoB');R.stamp=T($('.promoB__stamp'));R.promoLinks=$$('.promoA a, .promoB a').map(function(a){return T(a)});R.oldCards=$$('.pcard').length});
done(2400);`,
  hovergap: `
at(1500,function(){var b=$$('.nav__btn')[0];b.click();R.btn=T(b)});
at(2200,function(){
  var li=$$('.nav__item')[0],b=$$('.nav__btn')[0],p=$('.nav__pop.mega');
  var br=b.getBoundingClientRect(),pr=p.getBoundingClientRect();
  R.gap=[Math.round(br.bottom),Math.round(pr.top)];
  var x=Math.round(br.left+br.width/2),bad=[],n=0;
  for(var y=Math.round(br.bottom);y<=Math.round(pr.top)+20;y+=2){n++;var el=document.elementFromPoint(x,y);if(!el||!li.contains(el))bad.push(y+':'+(el?el.tagName+'.'+(el.className||'').toString().slice(0,18):'null'))}
  R.pointsChecked=n;R.pointsOutsideMenu=bad.slice(0,6);R.noBridgeGaps=bad.length===0;
  // diagonal path from the button to the middle of the panel
  var bad2=0,steps=20;for(var k=0;k<=steps;k++){var xx=Math.round(br.left+br.width/2+(pr.left+pr.width/2-(br.left+br.width/2))*k/steps),yy=Math.round(br.bottom-6+(pr.top+90-(br.bottom-6))*k/steps);var e2=document.elementFromPoint(xx,yy);if(!e2||!li.contains(e2))bad2++}
  R.diagonalPathOutside=bad2;
});
done(2600);`,
  navstyle: `
at(1500,function(){$$('.nav__btn')[0].click()});
at(2300,function(){var h=$('.mega__head'),sec=$('.pick,.phero');var cs=getComputedStyle(h),ss=getComputedStyle(sec);R.headBg=cs.backgroundColor;R.headInk=cs.color;R.sectionBg=ss.getPropertyValue('--bg').trim();R.sectionInk=ss.getPropertyValue('--ink').trim();R.accent=getComputedStyle($('.nav__pop')).getPropertyValue('--accent').trim().slice(0,40);$$('.nav__btn')[1].click()});
at(3000,function(){var ic=$$('.nav__more')[0];ic.click()});
at(3600,function(){var ib=$('.bitem__ic');R.buyIconBg=getComputedStyle(ib).backgroundColor;R.buyIconColor=getComputedStyle(ib).color});
done(3900);`,
  fanta: `
at(1800,function(){R.banner=$$('.banner').length;R.subnav=T($('.subnav'));R.endedCard=!!$('.camp--ended');R.camps=$$('.camp').length;var lg=$('.bhead__logo');var r=lg.getBoundingClientRect();R.logo=[Math.round(r.width),Math.round(r.height)];var im=lg.querySelector('img').getBoundingClientRect();R.logoImgInside=im.left>=r.left&&im.right<=r.right&&im.top>=r.top&&im.bottom<=r.bottom;R.logoRound=getComputedStyle(lg).borderRadius});
done(2200);`,
  cards: `
at(1800,function(){var cs=$$('.prod');R.cards=cs.length;R.h0=cs.map(function(c){return Math.round(c.getBoundingClientRect().height)});R.sameRowTops=cs.slice(0,3).map(function(c){return Math.round(c.getBoundingClientRect().top)});cs[1].querySelector('summary').click()});
at(2500,function(){var cs=$$('.prod');R.h1=cs.map(function(c){return Math.round(c.getBoundingClientRect().height)});R.open=cs.map(function(c){var d=c.querySelector('.prod__info');return d?d.open:null});R.othersUnchanged=R.h0[0]===R.h1[0]&&R.h0[2]===R.h1[2];R.openedGrew=R.h1[1]>R.h0[1]});
done(2900);`,
  schnote: `
at(1500,function(){var s=$$('.gate select');setSel(s[0],15);setSel(s[1],3);setSel(s[2],1990);$('.gate button[type=submit]').click()});
at(2500,function(){R.srcnote=$$('.srcnote').length;R.bodyHasLegalLine=$('main').textContent.indexOf('prohibida su venta')>=0;R.bodyHasSourceNote=$('main').textContent.indexOf('cat\u00e1logo p\u00fablico')>=0;R.prods=$$('.prod').length});
done(2900);`,
};
for (const [name, body] of Object.entries(scenarios)) {
  fs.writeFileSync(`dist/act_${name}.html`, h.replace("<body>", () => `<body><script>${lib}${body}</script>`));
}
console.log("scenarios:", Object.keys(scenarios).join(", "));
