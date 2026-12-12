const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const errs=[];
for(const [nm,vp] of [['dk',{width:1280,height:800}],['mb',{width:390,height:844}]]){
const p=await b.newPage({viewport:vp});p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()=='error')errs.push(m.text())});
await p.goto('file://'+require('path').resolve(__dirname,'../../game/index.html'));await p.waitForTimeout(1000);
const r=await p.evaluate(()=>{const g=__game,S=g.S;S.hall=6;S.gems=1000;for(let i=0;i<10;i++)g.doAct('sum','1');g.doAct('close');for(let i=0;i<20*120;i++)g.tick(0.05);
 const g0=S.gems;g.openTab('ach');const before=JSON.stringify(S.ac);g.doAct('ach','kill');const a1=S.gems-g0;g.doAct('achAll');return{a1,all:S.gems-g0,ac:S.ac,kills:S.kills,before}});
console.log(nm,JSON.stringify(r));
await p.evaluate(()=>{const S=__game.S;S.kills=1500;__game.openTab('ach',1)});await p.waitForTimeout(600);await p.screenshot({path:`a_${nm}.png`});
// reload persistence
await p.evaluate(()=>{__game.S.ac.c.el=7});await p.evaluate(()=>window.dispatchEvent(new Event('beforeunload')));
}
console.log(errs);await b.close()})();
