const { chromium } = require('playwright');
const OUT='/home/user/SHOPIFY/variants/dofek/qa/2026-11-30/shots';
const PDP='https://dofek.shop/products/'+encodeURIComponent('מגן-ברך-dofek-תמיכה-ויציבות-בכל-צעד');
(async()=>{
const b=await chromium.launch({executablePath:'/opt/pw-browsers/chromium',args:['--no-sandbox','--disable-dev-shm-usage','--disable-gpu']});
const c=await b.newContext({viewport:{width:393,height:852},deviceScaleFactor:3,isMobile:true,hasTouch:true,locale:'he-IL',
 userAgent:'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1'});
const p=await c.newPage();
for(let i=0;i<5;i++){try{await p.goto(PDP,{waitUntil:'load',timeout:60000});break}catch(e){await p.waitForTimeout(8000)}}
await p.waitForTimeout(10000);
const shot=async(y,n)=>{await p.evaluate(yy=>window.scrollTo(0,yy),y);await p.waitForTimeout(1200);
 await p.screenshot({path:OUT+'/retina-'+n+'.png',timeout:40000,animations:'disabled'}).catch(e=>console.log('fail',n));};
await shot(900,'01-kaching-bundles');
await shot(1550,'02-size-picker-atc');
await shot(9100,'03-comparison-table');
console.log('vp',JSON.stringify(p.viewportSize()),'dpr',await p.evaluate(()=>devicePixelRatio));
await b.close();})();
