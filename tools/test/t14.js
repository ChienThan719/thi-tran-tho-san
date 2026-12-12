const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();
for(const [nm,vp,mob] of [['dk',{width:1440,height:900},false],['mb',{width:390,height:844},true]]){
const p=await b.newPage({viewport:vp,deviceScaleFactor:mob?2:1,isMobile:mob,hasTouch:mob});
const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()=='error')errs.push(m.text())});
await p.goto('file://'+require('path').resolve(__dirname,'../../game/index.html'));await p.waitForTimeout(800);
await p.evaluate(()=>{const g=__game;g.S.hall=4;g.S.gems=9999;g.S.cry=2;for(let i=0;i<8;i++)g.doAct('sum','1');g.doAct('close');for(let i=0;i<20*60*8;i++)g.tick(0.05);
 const h=g.S.hunters[0];h.aw=2;h.eq.wpn={id:999,slot:'wpn',cls:h.cls,z:0,tier:1,q:3,v:220,p:1800,subs:[['atk',20]]};g.recalc(h);g.doAct('tab','hunters')});
await p.waitForTimeout(500);await p.screenshot({path:`v_${nm}1.png`});
await p.evaluate(()=>__game.doAct('card',__game.S.hunters[0].id));await p.waitForTimeout(500);await p.screenshot({path:`v_${nm}2.png`});
await p.click('[data-act=ctab][data-v=skill]');await p.waitForTimeout(300);await p.screenshot({path:`v_${nm}3.png`});
await p.click('[data-act=slot][data-v=glv]');await p.waitForTimeout(300);
await p.click('[data-act=ctab][data-v=mng]');await p.click('[data-act=lock]');await p.waitForTimeout(300);await p.screenshot({path:`v_${nm}4.png`});
const r=await p.evaluate(()=>{const g=__game,h=g.S.hunters[0];g.doAct('exp','t'+h.id);g.doAct('exp','t'+h.id);return{locked:h.lock,still:g.S.hunters.includes(h)}});
await p.click('[data-act=cclose]');
await p.evaluate(()=>{__game.setScene(1);__game.doAct('dens');__game.doAct('dens')});
const c=await p.evaluate(()=>{for(let i=0;i<20*30;i++)__game.tick(0.05);return{dens:__game.S.dens,n:__game.mons.filter(m=>m.z==0).length}});
await p.waitForTimeout(300);await p.screenshot({path:`v_${nm}5.png`});
console.log(nm,JSON.stringify(r),JSON.stringify(c),errs);}
await b.close()})();
