const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:900,height:700}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+require('path').resolve(__dirname,'../../game/index.html'));await p.waitForTimeout(500);
await p.evaluate(()=>{const g=__game;g.S.hall=4;g.S.gems=9999;for(let i=0;i<4;i++)g.doAct('sum','1');g.doAct('close');for(let i=0;i<20*90;i++)g.tick(0.05);
 for(const h of g.S.hunters){h.eq.wpn={id:950+h.id,slot:'wpn',cls:h.cls,z:0,tier:0,q:2,v:100,p:900,subs:[['tf',100]],v2:1};g.recalc(h)}
 for(let i=0;i<20*20;i++)g.tick(0.05);const h=g.S.hunters.find(h=>h.st=='hunt')||g.S.hunters[0];g.setScene(h.sc||1);const c=g.cam(h.sc||1);c.x=h.x;c.y=h.y;c.z=2.2});
await p.waitForTimeout(400);await p.screenshot({path:'w_tf.png'});
console.log(await p.evaluate(()=>__game.S.hunters.map(h=>h.cls+':'+(h.tfT||0).toFixed(1)+':'+h.st).join(' ')),errs);await b.close()})();
