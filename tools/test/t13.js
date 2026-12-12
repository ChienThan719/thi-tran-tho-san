const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();
const p=await b.newPage({viewport:{width:1440,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+require('path').resolve(__dirname,'../../game/index.html'));await p.waitForTimeout(700);
await p.evaluate(()=>{const g=__game;g.S.gems=999;for(let i=0;i<3;i++)g.doAct('sum','1');g.doAct('close')});
const c0=await p.evaluate(()=>({...__game.cam(0)}));
await p.mouse.move(700,450);await p.mouse.down();await p.mouse.move(500,350,{steps:8});await p.mouse.up();
const c1=await p.evaluate(()=>({...__game.cam(0)}));
await p.mouse.move(720,450);await p.mouse.wheel(0,-400);await p.waitForTimeout(100);
const c2=await p.evaluate(()=>({...__game.cam(0)}));
// tap a building: compute hall screen pos
const pos=await p.evaluate(()=>{const c=__game.cam(0),cv=document.getElementById('cv');return{x:(640-c.x)*c.z+cv.clientWidth/2,y:(250-c.y)*c.z+cv.clientHeight/2}});
await p.mouse.click(pos.x,pos.y);await p.waitForTimeout(200);
const st1=await p.evaluate(()=>({open:document.getElementById('side').classList.contains('open'),t:document.getElementById('shT').textContent}));
await p.keyboard.press('Escape');
// tap a hunter
const hp=await p.evaluate(()=>{const h=__game.S.hunters.find(h=>h.st!='in'&&h.sc==0)||__game.S.hunters[0];__game.setScene(h.sc||0);const c=__game.cam(h.sc||0),cv=document.getElementById('cv');return{x:(h.x-c.x)*c.z+cv.clientWidth/2,y:(h.y-20-c.y)*c.z+cv.clientHeight/2,st:h.st}});
await p.mouse.click(hp.x,hp.y);await p.waitForTimeout(200);
const st2=await p.evaluate(()=>({open:document.getElementById('side').classList.contains('open'),t:document.getElementById('shT').textContent,det:!!document.querySelector('[data-act=follow]')}));
await p.click('[data-act=follow]');await p.waitForTimeout(100);
await p.evaluate(()=>{for(let i=0;i<20*40;i++)__game.tick(0.05)});await p.waitForTimeout(500);
const st3=await p.evaluate(()=>({VS:__game.VS}));
await p.screenshot({path:'u_f.png'});
await p.click('#bDaily');await p.waitForTimeout(200);await p.click('[data-act=daily]');await p.waitForTimeout(200);await p.screenshot({path:'u_d.png'});
const st4=await p.evaluate(()=>({gems:__game.S.gems,dly:__game.S.dly}));
console.log(JSON.stringify({c0,c1,c2,st1,hp,st2,st3,st4}),errs);
// mobile touch
const m=await b.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});m.on('pageerror',e=>errs.push(e.message));
await m.goto('file://'+require('path').resolve(__dirname,'../../game/index.html'));await m.waitForTimeout(700);
await m.evaluate(()=>{__game.doAct('close')});
const bp=await m.evaluate(()=>{const c=__game.cam(0),cv=document.getElementById('cv');return{x:(850-c.x)*c.z+cv.clientWidth/2,y:(450-c.y)*c.z+cv.clientHeight/2}});
await m.touchscreen.tap(bp.x,bp.y);await m.waitForTimeout(400);
console.log(JSON.stringify(await m.evaluate(()=>({open:document.getElementById('side').classList.contains('open'),t:document.getElementById('shT').textContent}))),errs);
await m.screenshot({path:'u_m.png'});
await b.close()})();
