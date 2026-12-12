const {chromium}=require('playwright');const fs=require('fs');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1400,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///home/user/thi-tran-tho-san/xem-truoc-nen.html');await p.waitForTimeout(2500);
const d=await p.evaluate(()=>document.querySelector('canvas').toDataURL());fs.writeFileSync('/tmp/claude-0/s/919258946543/scratchpad/town.png',Buffer.from(d.split(',')[1],'base64'));
console.log('errs',errs);await b.close()})();
