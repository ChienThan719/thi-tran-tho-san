// Hệ số thế giới "lũy thừa 3 giảm dần": ×3, ×2,4, ×2 … giảm về sàn ×1,1 (W2≈3, W6≈36, W10≈76, W31≈564, W51≈3800)
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{Storage.prototype.setItem=function(){}});
await p.goto('file://'+require('path').resolve(__dirname,'../../game/index.html'));await p.waitForTimeout(600);
const r=await p.evaluate(()=>{const g=__game,o={};for(const D of[1,2,3,6,10,20,31,51])o['W'+D]=Math.round(g.ev('mulD('+D+')'));o.mono=[...Array(60)].every((_,i)=>g.ev('mulD('+(i+2)+')')>g.ev('mulD('+(i+1)+')'));o.floor=+(g.ev('mulD(51)/mulD(50)')).toFixed(3);return o});
console.log(JSON.stringify(r));const exp={W1:1,W2:3,W3:7,W6:36,W10:76,W31:564};for(const k in exp)if(Math.abs(r[k]-exp[k])>1)console.log('Error',k,r[k],exp[k]);if(!r.mono||r.floor!=1.1)console.log('Error curve');
console.log('ERR',errs);await b.close()})();
