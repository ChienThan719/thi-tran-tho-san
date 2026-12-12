const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const errs=[];
for(const vp of [{width:1280,height:800},{width:390,height:844}]){
const p=await b.newPage({viewport:vp});p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()=='error')errs.push(m.text())});
await p.goto('file://'+require('path').resolve(__dirname,'../../game/index.html'));await p.waitForTimeout(800);
await p.evaluate(()=>{const g=__game;g.S.hall=6;g.S.gems=9999;for(let i=0;i<10;i++)g.doAct('sum','1');g.doAct('close');for(let i=0;i<20*120;i++)g.tick(0.05)});
const tag=vp.width;
await p.evaluate(()=>{const g=__game;g.setScene(0);const c=g.cam(0);c.z=vp=0.8});await p.waitForTimeout(500);await p.screenshot({path:`px2_${tag}_town.png`});
await p.evaluate(()=>{const g=__game;const c=g.cam(0);c.z=1.6;c.x=640;c.y=500});await p.waitForTimeout(400);await p.screenshot({path:`px2_${tag}_townz.png`});
for(const z of [1,2,3,4]){await p.evaluate(z=>{const g=__game;g.setScene(z);const c=g.cam(z);c.z=1.0;const hs=g.S.hunters.filter(h=>(h.sc||0)==z);if(hs[0]){c.x=hs[0].x;c.y=hs[0].y}},z);await p.waitForTimeout(400);await p.screenshot({path:`px2_${tag}_${z}.png`})}
await p.evaluate(()=>{const g=__game;g.setScene(0);g.doAct('tab','set')});await p.waitForTimeout(400);
const cr=await p.evaluate(()=>document.body.innerText.includes('Thatched-roof'));console.log('cred',cr);
await p.close()}
console.log(errs);await b.close()})();
