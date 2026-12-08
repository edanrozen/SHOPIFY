const { chromium, devices } = require('playwright');
const fs=require('fs');
const OUT='/home/user/SHOPIFY/variants/dofek/qa/2026-11-30';
const PDP='https://dofek.shop/products/'+encodeURIComponent('מגן-ברך-dofek-תמיכה-ויציבות-בכל-צעד');
const SIZE=process.argv[2], TAG=process.argv[3], MODE=process.argv[4]||'main'; // main | sticky
(async()=>{
const b=await chromium.launch({executablePath:'/opt/pw-browsers/chromium',args:['--no-sandbox','--disable-dev-shm-usage','--disable-gpu']});
const dev = MODE==='desktop' ? {viewport:{width:1440,height:900}} : {...devices['iPhone 13']};
const c=await b.newContext({...dev,locale:'he-IL',timezoneId:'Asia/Jerusalem'});
const p=await c.newPage();
const out={size:SIZE,mode:MODE},posts=[],resps=[],cons=[];
p.on('request',r=>{if(/\/cart\/(add|change|update)/.test(r.url()))posts.push({t:Date.now(),url:r.url(),m:r.method(),post:(r.postData()||'').slice(0,900)});});
p.on('response',r=>{if(/\/cart\//.test(r.url())||r.status()>=400)resps.push({s:r.status(),url:r.url().slice(0,150)});});
p.on('console',m=>{if(m.type()==='error')cons.push(m.text().slice(0,200));});
p.on('pageerror',e=>cons.push('pageerror: '+String(e.message).slice(0,200)));
const getCart=async()=>{ for(let i=0;i<8;i++){ const r=await p.evaluate(()=>fetch('/cart.js',{headers:{Accept:'application/json'}}).then(async r=>({s:r.status,j:r.ok?await r.json():null})).catch(e=>({s:0,err:String(e)})));
  if(r.s===200) return r.j; await p.waitForTimeout(6000);} return {err:'cart.js never 200'};};
out.pdpStatus=(await p.goto(PDP,{waitUntil:'load',timeout:60000})).status();
await p.waitForTimeout(9000);
out.cartBefore=await getCart(); out.cartBefore={count:out.cartBefore.item_count,items:(out.cartBefore.items||[]).map(i=>i.variant_id)};
out.clicked=await p.evaluate(S=>{const a=Array.from(document.querySelectorAll('label,button,[role=radio]')).filter(e=>!e.closest('[class*=kaching],[class*=Kaching]')&&(e.innerText||'').trim()===S);if(!a.length)return{found:0};a[a.length-1].click();return{found:a.length};},SIZE);
await p.waitForTimeout(4000);
out.urlAfterSelect=p.url();
out.hiddenId=await p.evaluate(()=>(document.querySelector('select[name=id]')||{}).value);
out.themeChecked=await p.evaluate(()=>Array.from(document.querySelectorAll('input[type=radio]')).filter(e=>e.checked&&!e.closest('[class*=kaching]')).map(e=>e.value));
if(MODE==='sticky'){
  await p.evaluate(()=>window.scrollTo(0,document.body.scrollHeight*0.6)); await p.waitForTimeout(2500);
  out.stickyInventory=await p.evaluate(()=>Array.from(document.querySelectorAll('button,a')).filter(e=>{const r=e.getBoundingClientRect();const s=getComputedStyle(e.closest('[class*=sticky],[class*=bar]')||e);return r.height>20&&(s.position==='fixed'||s.position==='sticky');}).map(e=>({txt:(e.innerText||'').trim().slice(0,40),cls:(e.className||'').toString().slice(0,60)})));
  await p.screenshot({path:OUT+'/shots/'+TAG+'-sticky.png',timeout:30000}).catch(()=>{});
  const st=p.locator('[class*=sticky] button, [class*=sticky] a').filter({hasText:/סל|קנ|רכיש|הוספ/}).first();
  out.stickyCount=await st.count();
  if(out.stickyCount) await st.click({timeout:15000}).catch(e=>out.clickErr=String(e.message).slice(0,150));
} else {
  await p.locator('.dp__atc').first().scrollIntoViewIfNeeded();
  await p.locator('.dp__atc').first().click({timeout:15000}).catch(e=>out.clickErr=String(e.message).slice(0,150));
}
await p.waitForTimeout(9000);
const cj=await getCart();
out.cartAfter= cj.err?cj:{count:cj.item_count,total:cj.total_price,items:(cj.items||[]).map(i=>({title:i.title,vid:i.variant_id,vt:i.variant_title,q:i.quantity,price:i.price,line:i.final_line_price,bundle:!!(i.properties&&i.properties.__kaching_bundles)}))};
out.urlNow=p.url(); out.posts=posts; out.cartResponses=resps; out.console=[...new Set(cons)];
await p.screenshot({path:OUT+'/shots/'+TAG+'-after.png',timeout:30000}).catch(()=>{});
fs.writeFileSync(OUT+'/data/'+TAG+'.json',JSON.stringify(out,null,2));
console.log(JSON.stringify(out,null,2).slice(0,6000));
await b.close();})();
