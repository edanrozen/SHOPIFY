const { chromium, devices } = require('playwright');
const fs=require('fs');
const OUT='/home/user/SHOPIFY/variants/dofek/qa/2026-11-30';
const PDP='https://dofek.shop/products/'+encodeURIComponent('מגן-ברך-dofek-תמיכה-ויציבות-בכל-צעד');
const DESK=process.argv[2]==='desktop';
(async()=>{
const b=await chromium.launch({executablePath:'/opt/pw-browsers/chromium',args:['--no-sandbox','--disable-dev-shm-usage','--disable-gpu']});
const dev=DESK?{viewport:{width:1440,height:900},deviceScaleFactor:1}:{...devices['iPhone 13']};
const c=await b.newContext({...dev,locale:'he-IL',timezoneId:'Asia/Jerusalem'});
const p=await c.newPage();
const go=async(u)=>{let last;for(let i=0;i<6;i++){try{return await p.goto(u,{waitUntil:'load',timeout:60000});}catch(e){last=e;await p.waitForTimeout(8000);}}throw last;};
const out={mode:DESK?'desktop':'mobile'},cons=[];
p.on('console',m=>{if(m.type()==='error')cons.push(m.text().slice(0,160));});
p.on('pageerror',e=>cons.push('pageerror: '+String(e.message).slice(0,160)));
const getCart=async()=>{for(let i=0;i<8;i++){const r=await p.evaluate(()=>fetch('/cart.js',{headers:{Accept:'application/json'}}).then(async r=>({s:r.status,j:r.ok?await r.json():null})).catch(()=>({s:0})));if(r.s===200)return r.j;await p.waitForTimeout(6000);}return{err:'429'};};
out.status=(await go(PDP)).status();
await p.waitForTimeout(9000);
// geometry + RTL + tables + size-guidance presence
out.geom=await p.evaluate(()=>{
 const G=s=>{const e=document.querySelector(s);if(!e)return null;const r=e.getBoundingClientRect();return{docY:Math.round(r.top+scrollY),h:Math.round(r.height)}};
 return { dir:document.documentElement.dir||getComputedStyle(document.body).direction, lang:document.documentElement.lang,
  atc:G('.dp__atc'), sizeRowLabels:(()=>{const e=document.querySelector('input[name=dp-opt-2]');const l=e&&e.closest('label');if(!l)return null;const r=l.getBoundingClientRect();return{docY:Math.round(r.top+scrollY)}})(),
  kaching:G('.kaching-bundles'),
  tables:Array.from(document.querySelectorAll('table')).map(t=>{const r=t.getBoundingClientRect();const pp=t.parentElement;
    return{cls:(t.className||'').toString(),docY:Math.round(r.top+scrollY),w:Math.round(r.width),h:Math.round(r.height),scrollW:t.scrollWidth,clientW:t.clientWidth,
    parent:pp?{cls:(pp.className||'').toString().slice(0,60),ox:getComputedStyle(pp).overflowX,sw:pp.scrollWidth,cw:pp.clientWidth}:null,
    dir:getComputedStyle(t).direction, first:(t.innerText||'').replace(/\s+/g,' ').slice(0,80)}}),
  sizeGuide: { hasHeqef:/היקף ירך/.test(document.body.innerText), hasTavlat:/טבלת מידות/.test(document.body.innerText),
    hasRange:/36\s*[–-]\s*42/.test(document.body.innerText), hasKg:/ק״ג|ק"ג/.test(document.body.innerText) },
  docH:document.documentElement.scrollHeight, vw:innerWidth,
  descBlocks: Array.from(document.querySelectorAll('.rte,[class*=description],[class*=product__desc]')).map(e=>({cls:(e.className||'').toString().slice(0,50),len:(e.innerText||'').length})),
  h1: Array.from(document.querySelectorAll('h1')).map(e=>(e.innerText||'').trim()),
  overflowX: document.documentElement.scrollWidth>innerWidth+2 ? {sw:document.documentElement.scrollWidth,iw:innerWidth} : null
 };});
// sticky bar
await p.evaluate(()=>window.scrollTo(0,Math.round(document.documentElement.scrollHeight*0.55)));
await p.waitForTimeout(3000);
out.sticky=await p.evaluate(()=>Array.from(document.querySelectorAll('*')).filter(e=>{const s=getComputedStyle(e);return (s.position==='fixed'||s.position==='sticky')&&e.getBoundingClientRect().height>30&&/סל|קנ|רכיש|הוספ|לתשלום/.test(e.innerText||'')}).slice(0,6).map(e=>({tag:e.tagName,cls:(e.className||'').toString().slice(0,70),txt:(e.innerText||'').replace(/\s+/g,' ').trim().slice(0,70),pos:getComputedStyle(e).position})));
await p.screenshot({path:OUT+'/shots/'+out.mode+'-sticky.png',timeout:30000}).catch(()=>{});
const sb=p.locator('button,a').filter({hasText:/^הוספה לסל$/});
out.atcButtonsCount=await sb.count();
// click the sticky one (not .dp__atc)
const nonMain=p.locator('button:not(.dp__atc)').filter({hasText:/^הוספה לסל$/}).first();
out.stickyBtnCount=await nonMain.count();
if(out.stickyBtnCount){ try{await nonMain.click({timeout:20000,force:true});}catch(e){out.stickyErr=String(e.message).slice(0,160);} }
await p.waitForTimeout(8000);
const cj=await getCart();
out.cartAfterSticky=cj.err?cj:{count:cj.item_count,total:cj.total_price,items:(cj.items||[]).map(i=>({t:i.title.slice(0,50),vid:i.variant_id,vt:i.variant_title,q:i.quantity,line:i.final_line_price}))};
try{
// /cart page
const cr=await go('https://dofek.shop/cart');
out.cartPage={status:cr.status(),url:p.url()};
await p.waitForTimeout(4000);
out.cartPageText=await p.evaluate(()=>(document.body.innerText||'').replace(/\s+/g,' ').slice(0,500));
await p.screenshot({path:OUT+'/shots/'+out.mode+'-cart.png',timeout:30000,fullPage:true}).catch(()=>{});
// checkout
const co=p.locator('button,a,input[type=submit]').filter({hasText:/לתשלום|צ׳קאאוט|checkout|המשך/}).first();
out.checkoutBtn=await co.count();
if(out.checkoutBtn){ try{ await Promise.all([p.waitForURL(/checkout|checkouts/,{timeout:45000}).catch(()=>{}), co.click({timeout:20000,force:true})]); }catch(e){out.coErr=String(e.message).slice(0,160);} }
await p.waitForTimeout(8000);
out.checkoutUrl=p.url();
out.checkoutHasForm=await p.evaluate(()=>({email:!!document.querySelector('input[type=email],input[name*=email]'),
  total:(Array.from(document.querySelectorAll('*')).map(e=>e.innerText||'').join(' ').match(/\d+[.,]\d\d\s*₪/g)||[]).slice(0,6),
  title:document.title.slice(0,80), bodyLen:(document.body.innerText||'').length,
  hasProductName:/תומך ברך/.test(document.body.innerText), hasOldName:/מגן ברך/.test(document.body.innerText)}));
await p.screenshot({path:OUT+'/shots/'+out.mode+'-checkout.png',timeout:30000}).catch(()=>{});
}catch(e){ out.navErr=String(e.message).slice(0,200); }
out.console=[...new Set(cons)];
fs.writeFileSync(OUT+'/data/04-'+out.mode+'.json',JSON.stringify(out,null,2));
console.log(JSON.stringify(out,null,2).slice(0,7000));
await b.close();})();
