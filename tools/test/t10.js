const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage();
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+require('path').resolve(__dirname,'../../game/index.html'));await p.waitForTimeout(500);
for(const D of [2,3,4,5,6]){const r=await p.evaluate((D)=>{const g=__game,S=g.S;S.hunters=[];S.room=[];S.D=D;S.maxD=D;S.hall=3;S.gems=999;S.kills=0;S.log=[];
 for(let i=0;i<5;i++)g.doAct('sum','1');let dead=0;const seen=new Set();
 for(let i=0;i<20*60*20;i++){g.tick(0.05);for(const h of S.hunters){if(h.dead&&!seen.has(h.id)){seen.add(h.id);dead++}if(!h.dead)seen.delete(h.id)}}
 return 'D'+D+' (bậc '+(D-1)+') 20min no gear: kills '+S.kills+' deaths '+dead+' lv '+S.hunters.map(h=>h.lv).join(',')+' debt '+S.hunters.map(h=>h.debt).join(',')},D);console.log(r)}
console.log('ERR',errs);await b.close()})();
