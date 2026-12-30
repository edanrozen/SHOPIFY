const {chromium}=require('playwright');const fs=require('fs');const u=f=>'data:image/png;base64,'+fs.readFileSync(f).toString('base64');
// r = inside of the ribbon frame; q = colour sample points
const I={1:{w:1086,h:1448,r:[112,355,866,115],q:[418,415]},2:{w:1086,h:1448,r:[108,344,870,115],q:[410,400]},3:{w:1122,h:1402,r:[136,333,850,113],q:[440,390]}};
(async()=>{const b=await chromium.launch();const p=await b.newPage();await p.setContent('<link href="https://fonts.googleapis.com/css2?family=Heebo:wght@900&display=block" rel="stylesheet"><p style="font:900 40px Heebo">משלוח</p>',{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);
for(const n of [1,2,3]){const o=I[n];const out=await p.evaluate(async({n,o,src,two})=>{const im=s=>new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.src=s});const a=await im(src);const c=document.createElement('canvas');c.width=o.w;c.height=o.h;const x=c.getContext('2d');x.drawImage(a,0,0);
const px=(X,Y)=>{const d=x.getImageData(X-3,Y-3,7,7).data;let s=[0,0,0];for(let i=0;i<d.length;i+=4){s[0]+=d[i];s[1]+=d[i+1];s[2]+=d[i+2]}return s.map(v=>Math.round(v/49))};
const [X,Y,W,H]=o.r;const col=px(...o.q);x.fillStyle=`rgb(${col})`;x.beginPath();x.roundRect(X,Y,W,H,H/2);x.fill();
x.save();x.direction='rtl';x.textAlign='center';x.textBaseline='middle';x.fillStyle='#04101f';x.font='900 64px Heebo';x.translate(X+W/2,Y+H/2+4);x.transform(1,0,-0.16,1,0,0);x.fillText('משלוח חינם עד הבית',0,0);x.restore();
if(n==1){const t=await im(two);const cc=px(425,1246);x.fillStyle=`rgb(${cc})`;x.fillRect(436,1224,220,42);x.drawImage(t,436,1236,220,40,436,1226,220,40)}
if(n==2){const cc=px(720,30);x.fillStyle=`rgb(${cc})`;x.fillRect(683,8,18,20)}
return c.toDataURL('image/png')},{n,o,src:u(n+'.png'),two:u('2.png')});fs.writeFileSync('f'+n+'.png',Buffer.from(out.split(',')[1],'base64'))}await b.close()})()
