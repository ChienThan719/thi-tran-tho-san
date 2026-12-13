// Nghề 2 đợt 2: 15 kỹ năng đánh thật ngoài bãi: sát thương mỗi phút theo nghề, số lần hiệu ứng, số lần chết, ảnh (env OUT, L=cấp kỹ năng, MIN=phút, BASE=1 không nghề 2, SEED, GT, LV)
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:800}});
const errs=[];await p.addInitScript(()=>{let s=+(new URLSearchParams(location.search).get('s')||4242);Math.random=()=>(s=(s*16807)%2147483647)/2147483647});
await p.addInitScript(`window.__C=${JSON.stringify({L:+(process.env.L||30),BASE:!!process.env.BASE,GT:+(process.env.GT||5),LV:+(process.env.LV||100)})}`);p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+require('path').resolve(__dirname,'../../game/index.html')+'?s='+(process.env.SEED||4242));await p.waitForTimeout(600);
await p.evaluate(()=>{const g=__game,S=g.S,C=window.__C;S.D=6;S.maxD=6;S.hall=10;S.gems=9999;S.gold=1e9;for(let i=0;i<15;i++)g.doAct('sum','1');g.doAct('close');
 window.__dd=g.ev('die');g.ev('die=(h,m)=>{window.__d=(window.__d||0)+1;return window.__dd(h,m)}');
 window.__D={};window.__oh=g.ev('hitM');g.ev('hitM=function(h,m,...a){const d=window.__oh(h,m,...a)||0;window.__D[h.id]=(window.__D[h.id]||0)+d;return d}');
 window.__F={};window.__os=g.ev('sfxA');g.ev('sfxA=function(o){window.__F[o.k]=(window.__F[o.k]||0)+1;return window.__os(o)}');
 const mk=(slot,cls)=>{S.forge=[{z:2,tier:C.GT,slot,cls,t:0.01}];g.tick(0.05);return S.inv.pop()};
 const CL=['war','arc','mag','kni','ass'];S.hunters.slice(0,15).forEach((h,i)=>{h.cls=CL[Math.floor(i/3)];h.aw=5;h.lv=C.LV;h.gold=2e6;h.eq={};for(const s of['wpn','arm','pant','glv','nek','ring'])h.eq[s]=mk(s,h.cls);h.sk=[10,10,10];if(!C.BASE){h.j2=i%3;h.j2l=C.L}g.recalc(h);h.hp=h.mx.hp});
 window.__D={};window.__F={};});
const MIN=+(process.env.MIN||10);
for(let s=0;s<MIN;s++)await p.evaluate(()=>{const g=__game;for(let i=0;i<1200;i++)g.tick(.05)});
const r=await p.evaluate(()=>{const g=__game,S=g.S,D=window.__D,o={};for(const h of S.hunters.slice(0,15)){o[(h.j2!=null?g.ev('jobN')(h):h.cls+(S.hunters.indexOf(h)%3))]=Math.round((D[h.id]||0)/1e6)+'M'}return{dmg:o,fx:window.__F,dead:window.__d||0}});
console.log(JSON.stringify(r,null,0));
if(process.env.OUT){const O=process.env.OUT;
 for(const [i,nm] of [[0,'war'],[3,'arc'],[6,'mag'],[12,'ass']]){await p.evaluate(i=>{const g=__game,h=g.S.hunters[i];g.setScene(h.sc||0,1);g.ev('follow=S.hunters['+i+']');const c=g.cam();c.z=1.5;},i);
  for(let k=0;k<3;k++){await p.evaluate(()=>{const g=__game;for(let i=0;i<30;i++)g.tick(.05)});await p.waitForTimeout(250);await p.screenshot({path:O+'/sk_'+nm+k+'.png'})}}}
console.log('ERR',errs);await b.close()})();
