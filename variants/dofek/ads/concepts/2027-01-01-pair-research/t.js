const {chromium}=require('playwright');const fs=require('fs');const u=f=>'data:image/png;base64,'+fs.readFileSync(f).toString('base64');
const font='<meta charset=utf8><link href="https://fonts.googleapis.com/css2?family=Heebo:wght@700;800;900&display=block" rel="stylesheet">';
const base='*{margin:0;box-sizing:border-box}body{width:1080px;direction:rtl;font-family:Heebo;position:relative;overflow:hidden;color:#0B1725}';
const gift=s=>{const h=s?1920:1440;return [h,`${font}<style>${base}body{height:${h}px;background:url(${u(s?'2.png':'1.png')}) center/cover}
.t{position:absolute;top:${s?255:34}px;left:0;right:0;text-align:center}.a{font-weight:900;font-size:${s?134:126}px;line-height:1;letter-spacing:-4px}.a b{color:#F2600C;display:block}
.c{display:inline-block;margin-top:18px;background:#0B1725;color:#fff;font-weight:800;font-size:${s?52:50}px;line-height:1;padding:17px 38px 20px;border-radius:14px}
.m{position:absolute;left:${s?60:44}px;${s?'left:690px;top:1168px':'left:800px;top:770px'};background:#F2600C;color:#0B1725;font-weight:900;font-size:46px;line-height:1;padding:13px 26px 16px;border-radius:12px;transform:rotate(-5deg)}
.f{position:absolute;left:0;right:0;bottom:0;height:64px;padding:0 44px;background:#0B1725;color:#fff;align-items:center;display:${s?'none':'flex'};justify-content:space-between;font-weight:800;font-size:${s?38:38}px;line-height:1}.f i{width:3px;height:36px;background:#F2600C}</style>
<div class=t><div class=a>קונים זוג.<b>הגרביים עלינו.</b></div><div class=c>מבצע סוף השנה בדופק</div></div><div class=m>מתנה</div>
<div class=f><span>מהדקים בגלגלת</span><i></i><span>בלי סקוטש</span><i></i><span>משלוח חינם עד הבית</span></div>`]};
const pair=s=>{const h=s?1920:1440,bt=s?590:360;return [h,`${font}<style>${base}body{height:${h}px;background:#0B1725}
.p{position:absolute;left:0;right:0;top:${bt}px;bottom:0;background:url(${u(s?'4.png':'5.png')}) ${s?'center 62%':'center'}/cover}
.b{position:absolute;top:0;left:0;right:0;height:${bt}px;background:#0A45B0;color:#fff;text-align:center;padding-top:${s?250:46}px}.a{font-weight:900;font-size:138px;line-height:1;letter-spacing:-4px}
.s{font-weight:800;font-size:56px;line-height:1;margin-top:26px}.g{position:absolute;left:50%;transform:translateX(-50%);white-space:nowrap;${s?'top:1480px':'bottom:44px'};background:#FF7A1A;font-weight:900;font-size:${s?50:50}px;line-height:1;padding:22px 38px 26px;border-radius:14px}</style>
<div class=p></div><div class=b><div class=a>אחד לו. אחד לה.</div><div class=s>מבצע סוף השנה בדופק</div></div><div class=g>קונים זוג, מקבלים גרביים במתנה</div>`]};
const J={'gift-feed':()=>gift(0),'gift-story':()=>gift(1),'couple-feed':()=>pair(0),'couple-story':()=>pair(1)};
(async()=>{const b=await chromium.launch();await Promise.all(process.argv.slice(2).map(async n=>{const [h,html]=J[n]();const p=await b.newPage({viewport:{width:1080,height:h}});await p.setContent(html,{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:n+'.jpg',type:'jpeg',quality:92})}));await b.close()})()
