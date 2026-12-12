const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1400,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()=='error')errs.push(m.text())});
await p.goto('file:///home/user/thi-tran-tho-san/xem-truoc-nen.html');await p.waitForTimeout(2500);
const n=await p.$$eval('canvas',c=>c.length);for(let i=0;i<n;i++){const c=(await p.$$('canvas'))[i];await c.screenshot({path:'/tmp/claude-0/s/919258946543/scratchpad/pv'+i+'.png'})}
console.log('n',n,'errs',errs);await b.close()})();
