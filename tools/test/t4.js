const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();
for(const [w,h,n] of [[1440,900,'d'],[390,844,'m']]){
const p=await b.newPage({viewport:{width:w,height:h}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+require('path').resolve(__dirname,'../../game/index.html'));await p.waitForTimeout(500);
await p.evaluate(()=>{const g=__game;g.S.hall=2;g.doAct('sum','10');g.S.cry=2;let t=0;while(t<1500){g.tick(0.05);t+=0.05}});
await p.waitForTimeout(500);
await p.evaluate(()=>{document.querySelector('[data-v=hunters]').click();document.querySelector('[data-act=sel]').click()});
await p.waitForTimeout(500);await p.screenshot({path:n+'1.png',fullPage:n=='m'});
await p.evaluate(()=>document.querySelector('[data-v=hall]').click());await p.waitForTimeout(400);await p.screenshot({path:n+'2.png',fullPage:true});
await p.evaluate(()=>document.querySelector('[data-v=town]').click());await p.waitForTimeout(400);await p.screenshot({path:n+'3.png',fullPage:true});
console.log(n,errs);await p.close()}
await b.close()})();
