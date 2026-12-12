const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1000,height:700}});const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()=='error')errs.push(m.text())});
await p.goto('file://'+require('path').resolve(__dirname,'../../game/index.html'));await p.waitForTimeout(600);
await p.evaluate(()=>{const g=__game;g.S.hall=6;g.S.gems=9999;for(let i=0;i<10;i++)g.doAct('sum','1');g.doAct('close');for(let i=0;i<20*120;i++)g.tick(0.05)});
for(const z of [0,1,2,3]){await p.evaluate(z=>{const g=__game;if(z>0){g.S.D=z==3?3:1;for(const h of g.S.hunters){h.az=null}}g.setScene(z);const c=g.cam(z);c.z=1.6;const hs=g.S.hunters.filter(h=>(h.sc||0)==z);if(hs[0]){c.x=hs[0].x;c.y=hs[0].y}},z);await p.waitForTimeout(400);await p.screenshot({path:`px_${z}.png`})}
// spawn each monster type in zone views
await p.evaluate(()=>{const g=__game;for(let zi=0;zi<3;zi++)for(let i=0;i<6;i++){}});
await p.evaluate(()=>{const g=__game;g.doAct('card',g.S.hunters[0].id)});await p.waitForTimeout(500);await p.screenshot({path:'px_card.png'});
await p.evaluate(()=>{const g=__game;g.doAct('cclose');g.doAct('tab','hunters')});await p.waitForTimeout(500);await p.screenshot({path:'px_list.png'});
console.log(errs);await b.close()})();
