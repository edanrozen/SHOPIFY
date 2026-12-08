const { chromium, devices } = require('playwright');
const fs=require('fs');
const OUT='/home/user/SHOPIFY/variants/dofek/qa/2026-11-30';
const PDP='https://dofek.shop/products/'+encodeURIComponent('מגן-ברך-dofek-תמיכה-ויציבות-בכל-צעד');
(async()=>{
const b=await chromium.launch({executablePath:'/opt/pw-browsers/chromium',args:['--no-sandbox','--disable-dev-shm-usage','--disable-gpu']});
const c=await b.newContext({...devices['iPhone 13'],locale:'he-IL',timezoneId:'Asia/Jerusalem'});
const p=await c.newPage(); const out={},posts=[],cons=[];
p.on('request',r=>{if(/\/cart\/(add|change|update)/.test(r.url()))posts.push({url:r.url(),post:(r.postData()||'').slice(0,1200)});});
p.on('console',m=>{if(m.type()==='error')cons.push(m.text().slice(0,160));});
p.on('pageerror',e=>cons.push('pageerror: '+String(e.message).slice(0,160)));
const getCart=async()=>{for(let i=0;i<8;i++){const r=await p.evaluate(()=>fetch('/cart.js',{headers:{Accept:'application/json'}}).then(async r=>({s:r.status,j:r.ok?await r.json():null})).catch(e=>({s:0})));if(r.s===200)return r.j;await p.waitForTimeout(6000);}return{err:'429'};};
out.status=(await p.goto(PDP,{waitUntil:'load',timeout:60000})).status();
await p.waitForTimeout(9000);
// deal bars
out.dealBars=await p.evaluate(()=>Array.from(document.querySelectorAll('[class*=kaching] [class*=bar],[class*=kaching] label')).map(e=>{const r=e.getBoundingClientRect();return{cls:(e.className||'').toString().slice(0,70),txt:(e.innerText||'').replace(/\s+/g,' ').trim().slice(0,110),docY:Math.round(r.top+scrollY),h:Math.round(r.height)}}).filter(x=>x.h>10));
// click the 2-pack bar (the one mentioning 259 or 2)
const idx=await p.evaluate(()=>{const bars=Array.from(document.querySelectorAll('.kaching-bundles__bar'));
 const i=bars.findIndex(e=>/259\.99/.test(e.innerText||''));if(i<0)return -1;
 const rb=bars[i].querySelector('input[type=radio]')||bars[i].querySelector('.kaching-bundles__bar-radio')||bars[i];
 rb.click(); return i;});
out.clickedBarIdx=idx;
await p.waitForTimeout(4000);
await p.screenshot({path:OUT+'/shots/2pack-01-selected.png',timeout:30000}).catch(()=>{});
// set every size select inside kaching to XXL
out.selects=await p.evaluate(()=>{const ss=Array.from(document.querySelectorAll('[class*=kaching] select,[class*=Kaching] select'));const res=[];
 ss.forEach((s,i)=>{const opts=Array.from(s.options).map(o=>o.value);
  if(opts.includes('XXL')){s.value='XXL';s.dispatchEvent(new Event('change',{bubbles:true}));}
  res.push({i,opts,value:s.value});});return res;});
await p.waitForTimeout(3500);
out.selectsAfter=await p.evaluate(()=>Array.from(document.querySelectorAll('[class*=kaching] select')).map(s=>s.value));
out.kachingText=await p.evaluate(()=>{const e=document.querySelector('[class*=kaching]');return e?(e.innerText||'').replace(/\s+/g,' ').slice(0,500):null;});
await p.screenshot({path:OUT+'/shots/2pack-02-sizes.png',timeout:30000}).catch(()=>{});
out.atcState=await p.evaluate(()=>{const e=document.querySelector('.dp__atc');if(!e)return null;const r=e.getBoundingClientRect();const s=getComputedStyle(e);return{docY:Math.round(r.top+scrollY),h:Math.round(r.height),disp:s.display,vis:s.visibility,op:s.opacity,disabled:e.disabled,txt:(e.innerText||'').trim()};});
try{ await p.locator('.dp__atc').first().click({timeout:20000,force:true}); }catch(e){ out.err=String(e.message).slice(0,200); }
await p.waitForTimeout(9000);
const cj=await getCart();
out.cart=cj.err?cj:{count:cj.item_count,total:cj.total_price,items:(cj.items||[]).map(i=>({t:i.title,vid:i.variant_id,vt:i.variant_title,q:i.quantity,price:i.price,line:i.final_line_price}))};
out.posts=posts; out.console=[...new Set(cons)];
await p.screenshot({path:OUT+'/shots/2pack-03-after.png',timeout:30000}).catch(()=>{});
fs.writeFileSync(OUT+'/data/2pack-XXL.json',JSON.stringify(out,null,2));
console.log(JSON.stringify(out,null,2).slice(0,5000));
await b.close();})();
