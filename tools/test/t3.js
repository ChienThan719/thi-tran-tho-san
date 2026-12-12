const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage();
await p.goto('file://'+require('path').resolve(__dirname,'../../game/index.html'));await p.waitForTimeout(500);
const r=await p.evaluate(()=>{const g=__game;g.S.hall=2;g.doAct('sum','10');const deaths={};let t=0,last='';
 while(t<3*3600){g.tick(0.05);t+=0.05;const l=g.S.log[0];if(l!==last){last=l;if(l.includes('gục ngã')){const k=l.split('trước ')[1].split(',')[0];deaths[k]=(deaths[k]||0)+1}}}
 return deaths});
console.log(JSON.stringify(r));await b.close()})();
