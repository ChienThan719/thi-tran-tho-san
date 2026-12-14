// Chống lỗi thợ săn đứng yên: không có hàm trùng tên trong script, và sau ~17 phút giả lập (có thợ săn tự đến) thợ săn vẫn đi săn, hạ quái
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
(async()=>{const F=path.resolve(__dirname,'../../game/index.html'),src=fs.readFileSync(F,'utf8');const names={};for(const m of src.matchAll(/function ([A-Za-z0-9_$]+)\s*\(/g))names[m[1]]=(names[m[1]]||0)+1;
const dup=Object.keys(names).filter(k=>names[k]>1);console.log('dupFunctions',JSON.stringify(dup));if(dup.length)console.log('Error duplicate function names');
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{Storage.prototype.setItem=function(){}});
await p.goto('file://'+F);await p.waitForTimeout(700);
const r=await p.evaluate(()=>{const g=__game,S=g.S;S.gems=999;g.doAct('sum','10');g.doAct('close');const real=Date.now;let off=0;Date.now=()=>real()+off;const e=[];
 for(let i=0;i<20000;i++){off+=50;try{g.tick(.05)}catch(x){e.push(x.message);break}}Date.now=real;
 return{e,kills:S.kills,hunting:S.hunters.filter(h=>h.st=='hunt'||h.st=='fight').length,states:S.hunters.map(h=>h.st)}});
console.log(JSON.stringify(r));if(r.e.length||r.kills<10)console.log('Error hunters stuck');
console.log('ERR',errs);await b.close()})();
