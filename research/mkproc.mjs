// Dev tool: builds proc.html (Chrome canvas pipeline) from assets/jobs.json.
//  flood = white background -> transparent (flood-fill from the borders) + trim
//  none  = already transparent: just trim + downscale
//  plain = photo/banner: downscale to max 1400 px wide, no trimming
import fs from "fs";
const jobs = JSON.parse(fs.readFileSync(process.argv[2] || "assets/jobs.json", "utf8"));
const mime = { jpg: "image/jpeg", jpeg: "image/jpeg", png: "image/png" };
const items = jobs.map((j) => ({
  n: j.name,
  m: j.mode,
  max: j.max,
  smear: j.smear,
  src: "data:" + mime[j.file.split(".").pop()] + ";base64," + fs.readFileSync(j.file).toString("base64"),
}));
const page = `<!doctype html><body><pre id="o">WORKING</pre><script>
const items=${JSON.stringify(items)};
function load(s){return new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.src=s})}
(async()=>{const out={};
for(const it of items){
 const img=await load(it.src);
 const MAX=it.m==='plain'?(it.max||1400):900;
 const k=it.m==='plain'?Math.min(1,MAX/img.width):Math.min(1,MAX/Math.max(img.width,img.height));
 const w=Math.round(img.width*k),h=Math.round(img.height*k);
 const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(img,0,0,w,h);
 if(it.m==='plain'){out[it.n]={w,h,data:c.toDataURL('image/webp',0.82)};continue}
 const d=x.getImageData(0,0,w,h),p=d.data;
 const min=i=>Math.min(p[i],p[i+1],p[i+2]);
 if(it.m==='badge'){
  // Remove the red "x6" store badge and rebuild what it covered.
  // Packshots of cans/bottles are almost mirror-symmetric, so each row of the disc is rebuilt from the opposite half,
  // using the left silhouette edge to decide where the product really ends on the right.
  const isRed=i=>p[i]>170&&p[i+1]<120&&p[i+2]<120&&p[i]-p[i+1]>90;
  const nonBg=(i)=>!(p[i]>=238&&p[i+1]>=238&&p[i+2]>=238);
  // connected components of "red"; the badge is the compact, near-square, well-filled one of plausible size
  const lab=new Int32Array(w*h);let comp=0,best=null;
  for(let s0=0;s0<w*h;s0++){
   if(lab[s0]||!isRed(s0*4))continue;
   comp++;const st=[s0];lab[s0]=comp;let x0=w,y0=h,x1=-1,y1=-1,n=0;
   while(st.length){const q=st.pop();const qx=q%w,qy=(q/w)|0;n++;if(qx<x0)x0=qx;if(qx>x1)x1=qx;if(qy<y0)y0=qy;if(qy>y1)y1=qy;
    for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const nx=qx+dx,ny=qy+dy;if(nx<0||ny<0||nx>=w||ny>=h)continue;const ni=ny*w+nx;if(!lab[ni]&&isRed(ni*4)){lab[ni]=comp;st.push(ni)}}}
   const bw=x1-x0+1,bh=y1-y0+1;
   if(bw<w*0.04||bw>w*0.2||bh<h*0.04||bh>h*0.2)continue;
   const ratio=bw/bh,fill=n/(bw*bh);
   if(ratio<0.75||ratio>1.33||fill<0.35)continue;
   if(!best||n>best.n)best={n,x0,y0,x1,y1};
  }
  let bx0=0,by0=0,bx1=-1,by1=-1,cnt=0;
  if(best){bx0=best.x0;by0=best.y0;bx1=best.x1;by1=best.y1;cnt=best.n}
  if(cnt>50){
   const cx=(bx0+bx1)/2,cy=(by0+by1)/2,R=Math.max(bx1-bx0,by1-by0)/2+5;
   const inDisc=(xx,yy)=>{const dx=xx-cx,dy=yy-cy;return dx*dx+dy*dy<=R*R};
   // Measure the real silhouette from clean rows (outside the disc's vertical span): a can/bottle body is a cylinder,
   // so its left/right edges there give the silhouette and the axis of symmetry for the rows the badge covered.
   const rowEdges=(yy)=>{let l=-1,r=-1;for(let xx=0;xx<w;xx++){if(nonBg((yy*w+xx)*4)){l=xx;break}}for(let xx=w-1;xx>=0;xx--){if(nonBg((yy*w+xx)*4)){r=xx;break}}return [l,r]};
   const below=Math.ceil(cy+R)+14,above=Math.floor(cy-R)-14;
   const refRows=[];for(let k=0;k<24;k++){const y1=below+k*2,y2=above-k*2;if(y1<h)refRows.push(y1);if(y2>=0)refRows.push(y2)}
   const Ls=[],Rs=[];for(const yy of refRows){const [l,r]=rowEdges(yy);if(l>=0&&r>l&&r-l>w*0.12){Ls.push(l);Rs.push(r)}}
   const med=(a)=>a.length?a.sort((x,y)=>x-y)[Math.floor(a.length/2)]:-1;
   const L=med(Ls),Rr=med(Rs);
   if(L>=0&&Rr>L){
    const axis=(L+Rr)/2;
    const leftBadge=cx<axis;
    const src=new Uint8ClampedArray(p);
    for(let yy=Math.max(0,Math.floor(cy-R));yy<=Math.min(h-1,Math.ceil(cy+R));yy++){
     for(let xx=Math.max(0,Math.floor(cx-R));xx<=Math.min(w-1,Math.ceil(cx+R));xx++){
      if(!inDisc(xx,yy))continue;
      const i=(yy*w+xx)*4;
      const inside=xx>=L&&xx<=Rr;          // inside the cylinder silhouette
      if(!inside){p[i]=255;p[i+1]=255;p[i+2]=255;p[i+3]=255;continue}
      // source column: mirrored (default) or the nearest clean column beside the disc ("smear")
      let mx=it.smear?Math.floor(leftBadge?cx+R+2:cx-R-2):Math.round(2*axis-xx);
      if(mx<L||mx>Rr||inDisc(mx,yy)){mx=Math.floor(leftBadge?cx+R+2:cx-R-2)}
      mx=Math.max(0,Math.min(w-1,mx));
      const j=(yy*w+mx)*4;p[i]=src[j];p[i+1]=src[j+1];p[i+2]=src[j+2];p[i+3]=255;
     }
    }
   }
  }
 }
 if(it.m==='flood'||it.m==='badge'){
  const bg=new Uint8Array(w*h);const st=[];
  const isW=(i)=>min(i*4)>=238&&p[i*4+3]>200;
  const push=i=>{if(!bg[i]&&isW(i)){bg[i]=1;st.push(i)}};
  for(let a=0;a<w;a++){push(a);push((h-1)*w+a)}for(let b=0;b<h;b++){push(b*w);push(b*w+w-1)}
  while(st.length){const i=st.pop();const xx=i%w,yy=(i/w)|0;if(xx>0)push(i-1);if(xx<w-1)push(i+1);if(yy>0)push(i-w);if(yy<h-1)push(i+w)}
  const near=new Uint8Array(w*h);
  for(let yy=0;yy<h;yy++)for(let xx=0;xx<w;xx++){const i=yy*w+xx;if(bg[i])continue;let f=0;for(let dy=-2;dy<=2&&!f;dy++)for(let dx=-2;dx<=2;dx++){const X=xx+dx,Y=yy+dy;if(X>=0&&X<w&&Y>=0&&Y<h&&bg[Y*w+X]){f=1;break}}near[i]=f}
  for(let i=0;i<w*h;i++){ if(bg[i]){p[i*4+3]=0}else if(near[i]){const m=min(i*4);const a=m>=238?0:m<=205?1:(238-m)/33;p[i*4+3]=Math.round(255*a)} else p[i*4+3]=255 }
 }
 x.putImageData(d,0,0);
 let x0=w,y0=h,x1=0,y1=0;for(let yy=0;yy<h;yy++)for(let xx=0;xx<w;xx++){if(p[(yy*w+xx)*4+3]>10){if(xx<x0)x0=xx;if(xx>x1)x1=xx;if(yy<y0)y0=yy;if(yy>y1)y1=yy}}
 const pad=Math.round(h*0.01);x0=Math.max(0,x0-pad);y0=Math.max(0,y0-pad);x1=Math.min(w-1,x1+pad);y1=Math.min(h-1,y1+pad);
 const tw=x1-x0+1,th=y1-y0+1;const t=document.createElement('canvas');t.width=tw;t.height=th;t.getContext('2d').drawImage(c,x0,y0,tw,th,0,0,tw,th);
 out[it.n]={w:tw,h:th,data:t.toDataURL('image/webp',0.86)};
}
document.getElementById('o').textContent=JSON.stringify(out);
})();
</script>`;
fs.writeFileSync("proc.html", page);
console.log("proc.html", (page.length / 1024 / 1024).toFixed(1) + "MB for", items.length, "images");
