// Boss triệu hồi đệ tử dưới 50% máu: theo dõi máu boss, số đệ, thợ săn chết
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:800}});
const errs=[];await p.addInitScript(()=>{let s=+(new URLSearchParams(location.search).get('s')||4242);Math.random=()=>(s=(s*16807)%2147483647)/2147483647});await p.addInitScript(`window.__PRM=${JSON.stringify(process.env.PRM||'')};window.__GT=${process.env.GT||5};window.__LV=${process.env.LV||100};window.__NH=${process.env.NH||9}`);p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+require('path').resolve(__dirname,'../../game/index.html')+'?s='+(process.env.SEED||4242));await p.waitForTimeout(600);
await p.evaluate(()=>{const g=__game,S=g.S;S.D=6;S.maxD=6;S.hall=10;S.gems=9999;S.gold=1e9;for(let i=0;i<window.__NH;i++)g.doAct('sum','1');g.doAct('close');if(window.__PRM)g.ev(window.__PRM);window.__dd=g.ev('die');g.ev('die=(h,m)=>{window.__d=(window.__d||0)+1;return window.__dd(h,m)}');
 const mk=(slot,cls)=>{S.forge=[{z:2,tier:+(window.__GT||5),slot,cls,t:0.01}];g.tick(0.05);return S.inv.pop()};
 for(const h of S.hunters){h.aw=5;h.lv=+(window.__LV||100);h.gold=2e6;for(const s of['wpn','arm','pant','glv','nek','ring'])h.eq[s]=mk(s,h.cls);g.recalc(h);h.hp=h.mx.hp}
 for(let i=0;i<20*90;i++)g.tick(0.05);g.doAct('bcall')});
let shot=0;
for(let s=0;s<900;s+=20){const r=await p.evaluate(()=>{const g=__game,S=g.S;for(let i=0;i<400;i++)g.tick(.05);const B=g.mons.find(m=>m.type==3);return{st:S.bs.st,bhp:B?Math.round(100*B.hp/B.mhp):null,mn:g.mons.filter(m=>m.bmn&&m.hp>0).length,dead:window.__d||0,bm:S.hunters.filter(h=>h.bm).length,mh:Math.round(100*Math.min(...S.hunters.filter(h=>h.bm&&!h.dead).map(h=>h.hp/h.mx.hp))),fl:S.hunters.filter(h=>h.bm&&h.st!='hunt').map(h=>h.st+(h.inside||'')).join(',')}});
 console.log(s,JSON.stringify(r));if(!shot&&r.mn>=3){shot=1;await p.evaluate(()=>{__game.setScene(4,1);__game.ev("follow=null")});await p.waitForTimeout(700);await p.screenshot({path:(process.env.OUT||'.')+'/boss_mn.png'})}
 if(r.st=='cd')break}
console.log(await p.evaluate(()=>__game.S.log.slice(0,5).join(' | ')));console.log('ERR',errs);await b.close()})();
