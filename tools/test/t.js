const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1300,height:850}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()=='error')errs.push(m.text())});
await p.goto('file://'+require('path').resolve(__dirname,'../../game/index.html'));await p.waitForTimeout(800);
for(let i=0;i<2;i++){await p.evaluate(()=>{document.querySelector("[data-v=recruit]").click();document.querySelector("[data-act=hire]").click()});await p.waitForTimeout(400)}
await p.click('#spd');await p.click('#spd');
await p.waitForTimeout(25000);
await p.screenshot({path:'/tmp/claude-0/s/919258946543/scratchpad/s1.png'});
await p.evaluate(()=>document.querySelector("[data-v=build]").click());await p.waitForTimeout(400);
await p.screenshot({path:'/tmp/claude-0/s/919258946543/scratchpad/s2.png'});
console.log(await p.textContent('#log'), await p.textContent('#gold'));
console.log('ERR',errs);await b.close()})();
