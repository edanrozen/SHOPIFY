const { chromium, devices } = require('playwright');
const fs=require('fs');
const OUT='/home/user/SHOPIFY/variants/dofek/qa/2026-11-30';
const PDP='https://dofek.shop/products/'+encodeURIComponent('מגן-ברך-dofek-תמיכה-ויציבות-בכל-צעד');
(async()=>{
const b=await chromium.launch({executablePath:'/opt/pw-browsers/chromium',args:['--no-sandbox','--disable-dev-shm-usage','--disable-gpu']});
const out={};
for(const mode of ['mobile','desktop']){
 const dev=mode==='desktop'?{viewport:{width:1440,height:900}}:{...devices['iPhone 13']};
 const c=await b.newContext({...dev,locale:'he-IL'}); const p=await c.newPage();
 let st=0; for(let i=0;i<5;i++){try{st=(await p.goto(PDP,{waitUntil:'load',timeout:60000})).status();break;}catch(e){await p.waitForTimeout(8000);}}
 await p.waitForTimeout(9000);
 out[mode]={status:st};
 out[mode].overflow=await p.evaluate(()=>{
   const dw=document.documentElement.scrollWidth, iw=innerWidth;
   const bad=[]; if(dw>iw+2){ document.querySelectorAll('*').forEach(e=>{const r=e.getBoundingClientRect();
     if(r.right>iw+4||r.left<-4){ bad.push({tag:e.tagName,cls:(e.className||'').toString().slice(0,60),left:Math.round(r.left),right:Math.round(r.right),w:Math.round(r.width),ox:getComputedStyle(e).overflowX}); } }); }
   return {docScrollW:dw,innerW:iw,canScrollX:(()=>{const b=document.body;window.scrollTo(99999,0);const x=window.scrollX;window.scrollTo(0,0);return x;})(),offenders:bad.slice(0,12)};
 });
 if(mode==='mobile'){
  out.links=await p.evaluate(()=>Array.from(new Set(Array.from(document.querySelectorAll('a[href]')).map(a=>a.href).filter(h=>/^https?:/.test(h)))));
  out.anchors=await p.evaluate(()=>{const a=Array.from(document.querySelectorAll('a[href^="#"]')).map(x=>x.getAttribute('href'));
    return a.map(h=>({href:h,target:h==='#'?null:!!document.querySelector(h)}));});
  out.h1=await p.evaluate(()=>Array.from(document.querySelectorAll('h1')).map(e=>e.innerText.trim()));
  out.altsOldName=await p.evaluate(()=>Array.from(document.querySelectorAll('img[alt]')).map(i=>i.alt).filter(a=>/מגן ?ה?ברך/.test(a)).length);
  out.altsTotal=await p.evaluate(()=>document.querySelectorAll('img[alt]').length);
  out.looxQuotes=await p.evaluate(()=>{const t=document.body.innerText;const m=t.match(/.{0,60}מגן ?ה?ברך.{0,60}/g)||[];return m.slice(0,10);});
 }
 await c.close();
}
fs.writeFileSync(OUT+'/data/06-links-overflow.json',JSON.stringify(out,null,2));
console.log(JSON.stringify(out,null,2).slice(0,6000));
await b.close();})();
