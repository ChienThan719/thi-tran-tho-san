const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const errs=[];const p=await b.newPage();p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+require('path').resolve(__dirname,'../../game/index.html'));await p.waitForTimeout(800);
await p.evaluate(()=>{const g=__game,S=g.S;S.hall=6;S.gems=500;for(let i=0;i<5;i++)g.doAct('sum','1');g.doAct('close');g.doAct('achAll')});
const a=await p.evaluate(()=>JSON.stringify(__game.S.ac));
await p.reload();await p.waitForTimeout(800);const b2=await p.evaluate(()=>JSON.stringify(__game.S.ac));
// old save without ac
await p.evaluate(()=>{const k=Object.keys(localStorage)[0];const o=JSON.parse(localStorage.getItem(k));delete o.ac;localStorage.setItem(k,JSON.stringify(o))});
await p.reload();await p.waitForTimeout(800);const c=await p.evaluate(()=>{__game.openTab('ach');return JSON.stringify(__game.S.ac)});
console.log(a,'|',b2,'|',c,errs);await b.close()})();
