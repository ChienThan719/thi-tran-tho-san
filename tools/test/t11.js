const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();
for(const [nm,vp,mob] of [['dk',{width:1440,height:900},false],['mb',{width:390,height:844},true]]){
const p=await b.newPage({viewport:vp,deviceScaleFactor:1,isMobile:mob,hasTouch:mob});
const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()=='error')errs.push(m.text())});
await p.goto('file://'+require('path').resolve(__dirname,'../../game/index.html'));await p.waitForTimeout(900);
await p.screenshot({path:`u_${nm}0.png`});
await p.evaluate(()=>{const g=__game;g.S.hall=4;g.S.gems=9999;for(let i=0;i<8;i++)g.doAct('sum','1');g.doAct('close')});
await p.evaluate(()=>{for(let i=0;i<20*60*20;i++)__game.tick(0.05)});await p.waitForTimeout(300);
await p.screenshot({path:`u_${nm}1.png`});
await p.evaluate(()=>{__game.setScene(1)});await p.waitForTimeout(300);await p.screenshot({path:`u_${nm}2.png`});
await p.evaluate(()=>{__game.setScene(2)});await p.waitForTimeout(300);await p.screenshot({path:`u_${nm}3.png`});
await p.evaluate(()=>{__game.doAct('tab','hunters')});await p.waitForTimeout(400);await p.screenshot({path:`u_${nm}4.png`});
console.log(nm,JSON.stringify(await p.evaluate(()=>({sc:__game.S.hunters.map(h=>h.sc+':'+h.st+':'+h.zone+' L'+h.lv),kills:__game.S.kills,gems:__game.S.gems}))),errs);
}
await b.close()})();
