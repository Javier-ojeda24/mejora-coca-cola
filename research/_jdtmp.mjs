import { spawn } from "child_process";
const base = process.argv[2];
const chrome = spawn("C:/Program Files/Google/Chrome/Application/chrome.exe", ["--headless=new","--remote-debugging-port=9333","--user-data-dir="+process.env.TEMP+"/jdprof","--window-size=1280,900","--no-first-run","about:blank"],{stdio:"ignore"});
const sleep = (ms)=>new Promise(r=>setTimeout(r,ms));
let tabs; for (let i=0;i<40;i++){ try{ tabs = await (await fetch("http://127.0.0.1:9333/json")).json(); if(tabs.find(t=>t.type==="page")) break;}catch{} await sleep(250);}
const ws = new WebSocket(tabs.find(t=>t.type==="page").webSocketDebuggerUrl);
await new Promise(r=>ws.onopen=r);
let id=0; const pend=new Map();
ws.onmessage=(m)=>{const d=JSON.parse(m.data); if(d.id&&pend.has(d.id)){pend.get(d.id)(d);pend.delete(d.id);}};
const send=(method,params={})=>new Promise(r=>{const i=++id;pend.set(i,r);ws.send(JSON.stringify({id:i,method,params}));});
const ev=async(expr)=>{const r=await send("Runtime.evaluate",{expression:expr,awaitPromise:true,returnByValue:true}); if(r.result.exceptionDetails) throw new Error(JSON.stringify(r.result.exceptionDetails)); return r.result.result.value;};
const go=async(hash)=>{await send("Page.navigate",{url:base+"/#"+hash}); await sleep(1500); console.log("nav",hash,await ev("location.href")); await ev("location.reload()").catch(()=>{}); await sleep(2000); console.log("after reload",await ev("location.href"));};
await send("Page.enable");
const out={};
const st=`(sel)=>[...document.querySelectorAll(sel)].map(e=>({in:e.classList.contains('in'),op:getComputedStyle(e).opacity}))`;
// (a)
await send("Page.navigate",{url:base+"/"}); await sleep(1500);
await ev(`sessionStorage.clear()`); await go("/brands/schweppes");
out.a_before = await ev(`location.href+" | "+document.querySelectorAll(".gate").length+" gate; selects:"+document.querySelectorAll("select").length+" body:"+document.body.innerText.slice(0,80)`); console.log(out.a_before);
await ev(`(()=>{const set=(el,v)=>{Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype,'value').set.call(el,String(v));el.dispatchEvent(new Event('change',{bubbles:true}))};const s=document.querySelectorAll('.gate select');set(s[0],15);set(s[1],3);set(s[2],1990);document.querySelector('.gate button[type=submit]').click();})()`);
await sleep(2500);
out.a_after = await ev(`(()=>{const f=${st}; const gate=document.querySelectorAll('.gate').length; const all=f('#main [data-reveal]'); return {gate, total:all.length, notIn:all.filter(x=>!x.in).length, op0:all.filter(x=>x.op!=='1').length, cards:f('#main .prod, #main [data-reveal] .prod').length}})()`);
// (b)
await go("/coca-cola-y-tus-comidas");
out.b = await ev(`(async()=>{const sl=ms=>new Promise(r=>setTimeout(r,ms)); const f=${st};
 document.querySelector('#pregunta').scrollIntoView(); await sl(1500);
 document.querySelector('.cmopts label').click(); await sl(300);
 document.querySelector('.cmform button[type=submit]').click(); await sl(600);
 const thanks=!!document.querySelector('.cmthanks');
 [...document.querySelectorAll('.cmthanks button')][0].click(); await sl(2000);
 const form=document.querySelector('.cmform'); return {thanks, form:!!form, in:form&&form.classList.contains('in'), op:form&&getComputedStyle(form).opacity}})()`);
// (c)
await go("/navidad");
out.c = await ev(`(async()=>{const sl=ms=>new Promise(r=>setTimeout(r,ms)); const f=${st};
 const all=()=>f('#main [data-reveal]'); const n0=all(); 
 for(let y=0;y<=document.body.scrollHeight;y+=500){window.scrollTo(0,y);await sl(120);} await sl(1500);
 const n1=all(); return {total:n1.length, in_before:n0.filter(x=>x.in).length, in_after:n1.filter(x=>x.in).length, hidden:n1.filter(x=>x.op!=='1').length}})()`);
console.log(JSON.stringify(out,null,1));
ws.close(); chrome.kill(); process.exit(0);
