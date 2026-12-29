const RM=matchMedia("(prefers-reduced-motion: reduce)").matches;
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
function reveal(){
  if(RM||!("IntersectionObserver" in window)){$$("[data-reveal]").forEach(e=>e.classList.add("in"));return}
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.12});
  $$("[data-reveal]").forEach((el,i)=>{el.style.setProperty("--ri",(i%6));io.observe(el)});
  setTimeout(()=>$$("[data-reveal]:not(.in)").forEach(e=>{if(e.getBoundingClientRect().top<innerHeight)e.classList.add("in")}),1500);
}
function bubbles(host,n,o={}){
  const {min=6,max=26,dur=[7,15],cls="bub"}=o;
  for(let i=0;i<n;i++){
    const s=document.createElement("span");s.className=cls;s.setAttribute("aria-hidden","true");
    const sz=min+Math.random()*(max-min);
    s.style.cssText=`--s:${sz.toFixed(1)}px;--l:${(Math.random()*100).toFixed(1)}%;--d:${(dur[0]+Math.random()*(dur[1]-dur[0])).toFixed(1)}s;--dl:${(-Math.random()*dur[1]).toFixed(1)}s;--dx:${((Math.random()-.5)*60).toFixed(0)}px`;
    host.appendChild(s);
  }
}
function fitWord(el,box,max){
  el.style.fontSize=max+"px";
  const w=el.scrollWidth,bw=box.clientWidth*0.94;
  if(w>bw) el.style.fontSize=Math.floor(max*bw/w)+"px";
}
function tilt(sel){
  if(RM) return;
  $$(sel).forEach(c=>{
    c.addEventListener("pointermove",e=>{const r=c.getBoundingClientRect();const x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.setProperty("--rx",(-y*7).toFixed(2)+"deg");c.style.setProperty("--ry",(x*9).toFixed(2)+"deg")});
    c.addEventListener("pointerleave",()=>{c.style.setProperty("--rx","0deg");c.style.setProperty("--ry","0deg")});
  });
}
document.documentElement.classList.add("js");
