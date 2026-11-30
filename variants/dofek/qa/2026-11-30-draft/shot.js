const { chromium } = require('playwright');
const PREVIEW = '188936552500';
const SLUG = encodeURI('מגן-ברך-dofek-תמיכה-ויציבות-בכל-צעד');
const URL = `https://dofek.shop/products/${SLUG}?preview_theme_id=${PREVIEW}`;
(async () => {
  const b = await chromium.launch({ executablePath:'/opt/pw-browsers/chromium', args:['--no-sandbox'] });
  const p = await b.newPage({ viewport:{width:390,height:664}, deviceScaleFactor:2,
    locale:'he-IL', timezoneId:'Asia/Jerusalem',
    userAgent:'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1' });
  const errs = [];
  p.on('console', m => { if (m.type()==='error') errs.push(m.text().slice(0,150)); });
  const r = await p.goto(URL, { waitUntil:'networkidle', timeout:90000 });
  await p.waitForTimeout(2500);

  const m = await p.evaluate(() => {
    const q = s => document.querySelector(s);
    const rect = el => { if(!el) return null; const r = el.getBoundingClientRect(); return { docY: Math.round(r.top+window.scrollY), h: Math.round(r.height) }; };
    const t = document.body.innerText;
    const bar = q('[data-dp-bar]');
    return {
      status_title: document.title,
      h1: q('h1') ? q('h1').innerText.trim() : null,
      atc: rect(q('.dp__atc')),
      sizes: rect(q('[data-dp-opt="2"]')),
      guide: rect(q('.dp__guide')),
      sizechart: rect(q('#dp-sizechart')),
      pageHeight: Math.round(document.body.scrollHeight),
      barAtTop: bar ? { lit: bar.classList.contains('is-on'), ariaHidden: bar.getAttribute('aria-hidden'), text: bar.innerText.replace(/\s+/g,' ').trim().slice(0,70) } : null,
      has: {
        hekef: t.includes('היקף ירך'),
        tbl: t.includes('טבלת מידות') || t.includes('מדריך מידות'),
        range: t.includes('36–42'),
        tahlif: t.includes('תחליף'),
        oldName: (t.match(/מגן ברך/g)||[]).length,
        newName: (t.match(/תומך ברך/g)||[]).length,
      },
      tables: document.querySelectorAll('table').length,
      dialog: !!q('[data-ds-modal]'),
      hOverflow: document.scrollingElement.scrollWidth,
      priceCount: (t.match(/199\.99/g)||[]).length,
    };
  });
  console.log(JSON.stringify({ http: r.status(), ...m, consoleErrors: errs.slice(0,6) }, null, 1));

  await p.screenshot({ path:'01-fold.png' });
  await p.evaluate(() => window.scrollTo(0, 900));
  await p.waitForTimeout(600);
  await p.screenshot({ path:'02-buy.png' });
  // open the size modal
  const g = await p.$('[data-ds-open]');
  if (g) { await g.click(); await p.waitForTimeout(900); await p.screenshot({ path:'03-modal.png' }); 
    const open = await p.evaluate(()=>{const d=document.querySelector('[data-ds-modal]');return d? d.open : null;});
    console.log('modal open:', open);
    await p.keyboard.press('Escape'); await p.waitForTimeout(400);
    console.log('after Escape:', await p.evaluate(()=>{const d=document.querySelector('[data-ds-modal]');return d? d.open : null;}));
  } else { console.log('NO [data-ds-open] FOUND'); }
  await b.close();
})();
