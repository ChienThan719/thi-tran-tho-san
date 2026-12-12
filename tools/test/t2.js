const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1440,height:900}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()=='error')errs.push(m.text())});
await p.goto('file://'+require('path').resolve(__dirname,'../../game/index.html'));await p.waitForTimeout(800);
await p.evaluate(()=>{__game.S.hall=2;__game.doAct('sum','10')});
// simulate N minutes of game time
for(const mins of [60,180]){
 const r=await p.evaluate((mins)=>{const g=__game;const target=mins*60;let t=g.__t||0;while(t<target){g.tick(0.05);t+=0.05}g.__t=t;const S=g.S;
  return {mins,gold:S.gold,kills:S.kills,lv:S.hunters.map(h=>h.lv+'/'+h.aw+':'+h.st+(h.dead?'D':'')+':g'+Math.round(h.gold)+':d'+h.debt),log:S.log.slice(0,8)}},mins);
 console.log(JSON.stringify(r));}
await p.waitForTimeout(500);
await p.evaluate(()=>{document.querySelector('[data-v=hunters]').click();document.querySelector('[data-act=sel]').click()});
await p.waitForTimeout(600);
await p.screenshot({path:'s3.png'});
console.log('ERR',errs);await b.close()})();
