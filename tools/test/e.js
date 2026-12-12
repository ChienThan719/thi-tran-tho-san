const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage();
p.on('pageerror',e=>console.log('PE',e.message));p.on('console',m=>console.log('C',m.text()));
await p.goto('file://'+require('path').resolve(__dirname,'../../game/index.html'));await p.waitForTimeout(1500);
console.log((await p.innerHTML('#tab')).slice(0,300));await b.close()})();
