const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1440,height:900}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+require('path').resolve(__dirname,'../../game/index.html'));await p.waitForTimeout(600);
await p.evaluate(()=>{const g=__game,S=g.S;S.D=6;S.maxD=6;S.hall=10;S.gems=9999;S.gold=1e9;for(let i=0;i<9;i++)g.doAct('sum','1');g.doAct('close');
 const mk=(slot,cls)=>{S.forge=[{z:2,tier:5,slot,cls,t:0.01}];g.tick(0.05);return S.inv.pop()};
 for(const h of S.hunters){h.aw=5;h.lv=100;h.gold=2e6;for(const s of['wpn','arm','pant','glv','nek','ring'])h.eq[s]=mk(s,h.cls);g.recalc(h);h.hp=h.mx.hp}
 for(let i=0;i<20*90;i++)g.tick(0.05);g.setScene(4)});
await p.waitForTimeout(300);await p.screenshot({path:'u_b0.png'});
const g0=await p.evaluate(()=>{const S=__game.S;const a=S.gems;__game.doAct('bcall');let t=0;while(t<250){__game.tick(0.05);t+=0.05}return{gems:a,bs:S.bs,n:S.hunters.filter(h=>h.sc==4).length}});
console.log(JSON.stringify(g0));await p.waitForTimeout(300);await p.screenshot({path:'u_b1.png'});
const r=await p.evaluate(()=>{const S=__game.S;let t=0;while(t<900&&S.bs.st!='cd'){__game.tick(0.05);t+=0.05}return{t,bs:S.bs,gems:S.gems,cores:S.cores,log:S.log.slice(0,4)}});
console.log(JSON.stringify(r),errs);await b.close()})();
