const { chromium, devices } = require('playwright');
const fs=require('fs');
const OUT='/home/user/SHOPIFY/variants/dofek/qa/2026-11-30';
const PDP='https://dofek.shop/products/'+encodeURIComponent('מגן-ברך-dofek-תמיכה-ויציבות-בכל-צעד');
(async()=>{
const b=await chromium.launch({executablePath:'/opt/pw-browsers/chromium',args:['--no-sandbox','--disable-dev-shm-usage','--disable-gpu']});
const c=await b.newContext({...devices['iPhone 13'],locale:'he-IL',timezoneId:'Asia/Jerusalem'});
const p=await c.newPage(); const out={},cons=[];
p.on('console',m=>{if(m.type()==='error')cons.push(m.text().slice(0,160));});
p.on('pageerror',e=>cons.push('pageerror: '+String(e.message).slice(0,160)));
const go=async(u)=>{let l;for(let i=0;i<6;i++){try{return await p.goto(u,{waitUntil:'domcontentloaded',timeout:60000});}catch(e){l=e;await p.waitForTimeout(10000);}}throw l;};
out.pdp=(await go(PDP)).status(); await p.waitForTimeout(9000);
await p.locator('.dp__atc').first().click({timeout:20000,force:true}).catch(e=>out.e1=String(e.message).slice(0,120));
await p.waitForTimeout(8000);
// navigate to cart by clicking a cart link in page
try{
  const link=p.locator('a[href="/cart"], a[href*="/cart"]').first();
  out.cartLinkCount=await link.count();
  if(out.cartLinkCount){ await link.click({timeout:20000,force:true}); await p.waitForTimeout(8000); }
}catch(e){ out.clickNavErr=String(e.message).slice(0,160); }
if(!/\/cart/.test(p.url())){ try{ out.gotoCart=(await go('https://dofek.shop/cart')).status(); }catch(e){ out.gotoCartErr=String(e.message).slice(0,160); } }
out.urlNow=p.url();
if(/\/cart/.test(out.urlNow)){
  await p.waitForTimeout(4000);
  out.cartPage=await p.evaluate(()=>({title:document.title.slice(0,80),
    text:(document.body.innerText||'').replace(/\s+/g,' ').slice(0,600),
    hasNew:/תומך ברך/.test(document.body.innerText), hasOld:/מגן ברך/.test(document.body.innerText),
    hasXLL:/XLL/.test(document.body.innerText)}));
  await p.screenshot({path:OUT+'/shots/cart-page.png',timeout:30000,fullPage:true}).catch(()=>{});
  const co=p.locator('button,a,input[type=submit]').filter({hasText:/לתשלום|checkout|המשך/}).first();
  out.coCount=await co.count();
  if(out.coCount){ try{ await co.click({timeout:25000,force:true}); await p.waitForTimeout(12000);}catch(e){out.coErr=String(e.message).slice(0,160);} }
  out.checkoutUrl=p.url();
  out.checkout=await p.evaluate(()=>({title:document.title.slice(0,80),bodyLen:(document.body.innerText||'').length,
    email:!!document.querySelector('input[type=email],input[name*=email]'),
    money:((document.body.innerText||'').match(/[\d.,]+\s*₪/g)||[]).slice(0,8),
    hasNew:/תומך ברך/.test(document.body.innerText), hasOld:/מגן ברך/.test(document.body.innerText), hasXLL:/XLL/.test(document.body.innerText)}));
  await p.screenshot({path:OUT+'/shots/checkout.png',timeout:30000}).catch(()=>{});
}
out.console=[...new Set(cons)];
fs.writeFileSync(OUT+'/data/05-cart-checkout.json',JSON.stringify(out,null,2));
console.log(JSON.stringify(out,null,2).slice(0,5000));
await b.close();})();
