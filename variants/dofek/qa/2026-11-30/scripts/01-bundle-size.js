// Lucas / DOFEK regression 2026-11-30 — Kaching bundle + size picker after XLL->XXL rename
const { chromium, devices } = require('playwright');
const fs = require('fs');
const OUT = '/home/user/SHOPIFY/variants/dofek/qa/2026-11-30';
const PDP = 'https://dofek.shop/products/' + encodeURIComponent('מגן-ברך-dofek-תמיכה-ויציבות-בכל-צעד');
const SIZE = process.argv[2] || 'XXL';
const TAG  = process.argv[3] || ('run-' + SIZE);

(async () => {
  const b = await chromium.launch({ executablePath:'/opt/pw-browsers/chromium', args:['--no-sandbox','--disable-dev-shm-usage','--disable-gpu'] });
  const c = await b.newContext({ ...devices['iPhone 13'], locale:'he-IL', timezoneId:'Asia/Jerusalem' });
  const p = await c.newPage();
  const out = { size: SIZE, tag: TAG }, posts = [], cons = [], errs = [], netfail = [];
  p.on('request', r => { if (/\/cart\/(add|change|update|clear)/.test(r.url())) posts.push({ url:r.url(), post:r.postData() }); });
  p.on('response', r => { if (r.status() >= 400) errs.push({ s:r.status(), url:r.url().slice(0,160), t:r.request().resourceType() }); });
  p.on('console', m => { if (m.type()==='error'||m.type()==='warning') cons.push({ type:m.type(), text:m.text().slice(0,300) }); });
  p.on('pageerror', e => cons.push({ type:'pageerror', text:String(e.message).slice(0,300) }));
  p.on('requestfailed', r => netfail.push({ url:r.url().slice(0,140), err:r.failure()&&r.failure().errorText }));

  const resp = await p.goto(PDP, { waitUntil:'load', timeout:60000 });
  out.pdpStatus = resp.status();
  await p.waitForTimeout(8000);
  await p.evaluate(()=>fetch('/cart/clear.js',{method:'POST'}));
  await p.waitForTimeout(1500);

  // --- picker inventory
  out.pickers = await p.evaluate(() => {
    const g=[];
    document.querySelectorAll('input[type=radio], select').forEach(e=>{
      const r=e.getBoundingClientRect();
      const lab=(e.closest('label')?.innerText||e.labels?.[0]?.innerText||e.getAttribute('value')||'').trim();
      const opts = e.tagName==='SELECT' ? Array.from(e.options).map(o=>o.value) : null;
      g.push({ name:e.name, tag:e.tagName, value:e.value, opts, label:lab.replace(/\s+/g,' ').slice(0,40),
        checked:e.checked, docY:Math.round(r.top+scrollY),
        inKaching: !!e.closest('[class*=kaching],[class*=Kaching]'), vis:r.width>0&&r.height>0 });
    });
    return g;
  });
  // kaching config from inline script
  out.kachingSizeLabels = await p.evaluate(() => {
    const txt = Array.from(document.querySelectorAll('[class*=kaching],[class*=Kaching]')).map(e=>e.innerText||'').join(' | ');
    return { hasXLL: /XLL/.test(txt), hasXXL: /XXL/.test(txt),
             optionTexts: Array.from(document.querySelectorAll('[class*=kaching] select option,[class*=Kaching] select option')).map(o=>o.value+'|'+o.textContent.trim()) };
  });
  out.pageTextHasXLL = await p.evaluate(()=>/XLL/.test(document.body.innerText));
  out.pageTextHasXXL = await p.evaluate(()=>/XXL/.test(document.body.innerText));

  // --- geometry: ATC, size table, decision point
  out.geometry = await p.evaluate(() => {
    const G = s => { const e=document.querySelector(s); if(!e) return null; const r=e.getBoundingClientRect();
      return { docY:Math.round(r.top+scrollY), h:Math.round(r.height), w:Math.round(r.width) }; };
    const tables = Array.from(document.querySelectorAll('table')).map(t=>{ const r=t.getBoundingClientRect();
      return { cls:(t.className||'').toString(), docY:Math.round(r.top+scrollY), w:Math.round(r.width), h:Math.round(r.height),
               scrollW:t.scrollWidth, clientW:t.clientWidth, overflowParent:(()=>{const pp=t.parentElement; return pp?{cls:(pp.className||'').toString().slice(0,60),ox:getComputedStyle(pp).overflowX,sw:pp.scrollWidth,cw:pp.clientWidth}:null})(),
               head:(t.innerText||'').replace(/\s+/g,' ').slice(0,120) }; });
    return { atc: G('.dp__atc'), sizeRow: G('input[name=dp-opt-2]') , tables,
      docHeight: document.documentElement.scrollHeight, vw: innerWidth,
      sizeTableLike: Array.from(document.querySelectorAll('*')).filter(e=>/היקף ירך/.test(e.textContent||'') && e.children.length<4).map(e=>({tag:e.tagName,cls:(e.className||'').toString().slice(0,50)})).slice(0,5)
    };
  });

  // --- select the size in the THEME picker
  out.clickedTheme = await p.evaluate((S) => {
    const cands = Array.from(document.querySelectorAll('label,button,[role=radio]'))
      .filter(e=>!e.closest('[class*=kaching],[class*=Kaching]') && (e.innerText||'').trim()===S);
    if(!cands.length) return { found:0 };
    const el=cands[cands.length-1], r=el.getBoundingClientRect(); el.click();
    return { found:cands.length, docY:Math.round(r.top+scrollY) };
  }, SIZE);
  await p.waitForTimeout(4000);

  out.afterSelect = await p.evaluate(() => ({
    url: location.href,
    themeChecked: Array.from(document.querySelectorAll('input[type=radio]')).filter(e=>e.checked && !e.closest('[class*=kaching],[class*=Kaching]')).map(e=>e.value),
    hiddenIdSelect: (document.querySelector('select[name=id]')||{}).value,
    hiddenIdOptions: Array.from(document.querySelectorAll('select[name=id] option')).map(o=>o.value+'|'+o.textContent.trim()),
    kachingChecked: Array.from(document.querySelectorAll('input[type=radio]')).filter(e=>e.checked && e.closest('[class*=kaching],[class*=Kaching]')).map(e=>e.value),
    kachingSelects: Array.from(document.querySelectorAll('[class*=kaching] select,[class*=Kaching] select')).map(s=>({val:s.value,opts:Array.from(s.options).map(o=>o.value)})),
    priceShown: Array.from(document.querySelectorAll('.dp__price,.kaching-bundles__bar-price')).map(e=>(e.innerText||'').trim())
  }));
  await p.screenshot({ path: OUT+'/shots/'+TAG+'-01-picker.png', timeout:30000 }).catch(()=>{});

  // --- add to cart via main button
  await p.locator('.dp__atc').first().scrollIntoViewIfNeeded();
  await p.screenshot({ path: OUT+'/shots/'+TAG+'-02-before-atc.png', timeout:30000 }).catch(()=>{});
  await p.locator('.dp__atc').first().click({ timeout:15000 }).catch(e=>out.clickErr=String(e.message).slice(0,200));
  await p.waitForTimeout(7000);
  const cart = await p.evaluate(()=>fetch('/cart.js',{headers:{Accept:'application/json'}}).then(r=>r.json()).catch(e=>({err:String(e)})));
  out.cart = { count: cart.item_count, total: cart.total_price,
    items:(cart.items||[]).map(i=>({ title:i.title, variant_id:i.variant_id, variant_title:i.variant_title, q:i.quantity, price:i.price, line:i.final_line_price, props:i.properties })) };
  out.cartAddPosts = posts;
  await p.screenshot({ path: OUT+'/shots/'+TAG+'-03-after-atc.png', timeout:30000 }).catch(()=>{});

  out.console = cons; out.httpErrors = errs; out.netfail = netfail;
  fs.writeFileSync(OUT+'/data/'+TAG+'.json', JSON.stringify(out,null,2));
  console.log(JSON.stringify({ size:SIZE, clickedTheme:out.clickedTheme, afterSelect:out.afterSelect,
    cart:out.cart, posts:out.cartAddPosts, geometry:out.geometry,
    kaching:out.kachingSizeLabels, hasXLL:out.pageTextHasXLL, hasXXL:out.pageTextHasXXL,
    consoleErrs:cons.length, http:errs.slice(0,10), netfail:netfail.slice(0,10) },null,2));
  await b.close();
})();
