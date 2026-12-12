const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();
const g=await b.newPage({viewport:{width:420,height:900}});const ge=[];g.on('pageerror',e=>ge.push(e.message));
await g.goto('file://'+require('path').resolve(__dirname,'../code.html'));
const codes=await g.evaluate(()=>{const c=__codec;return{a:c.encCode(123456,0,[[1,500],[5,2],[0,1234567]]),exp:c.encCode(77,1,[[1,5]]),fut:c.encCode(78,3000,[[3,3],[6,1],[2,2],[4,1]])}});
await g.fill('#rw input[data-i="1"]','300');await g.fill('#rw input[data-i="6"]','1');await g.fill('#num','3');await g.click('#go');await g.screenshot({path:'c_gen.png'});
const gen=await g.$$eval('.code b',e=>e.map(x=>x.textContent));console.log('codes',codes,gen,ge);
for(const [nm,vp,mob] of [['dk',{width:1280,height:800},false],['mb',{width:390,height:844},true]]){
const p=await b.newPage({viewport:vp,isMobile:mob,hasTouch:mob});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+require('path').resolve(__dirname,'../../game/index.html'));await p.waitForTimeout(500);
const r=await p.evaluate(async([codes,gen])=>{const G=__game,S=G.S;S.hall=4;S.gems=2000;for(let i=0;i<5;i++)G.doAct('sum','1');
 const o={};const g0=S.gems;G.doAct('tab','set');await new Promise(r=>setTimeout(r,100));
 const red=c=>{document.getElementById('codeIn').value=c;G.doAct('code')};
 red(codes.a);o.a=[S.gems-g0,S.it.bkH,S.gold];red(codes.a);o.again=S.gems-g0;red(codes.exp);red('ABCD-EFGH-JKMN-PQRS');red(codes.fut);o.fut=JSON.stringify(S.it)+' cry'+S.cry;red(gen[0].toLowerCase().replace(/-/g,' '));o.gen=S.gems-g0;
 G.doAct('bit','tp');G.doAct('bit','tp2');const h=S.hunters[0],t0=h.trait;G.doAct('card',h.id);G.doAct('utp','tp2');o.trait=[t0,h.trait];
 const n0=S.hunters.length+S.room.length;G.doAct('ubk','bkL');const nh=[...S.hunters,...S.room].reduce((a,b)=>a.id>b.id?a:b);o.book=[n0,S.hunters.length+S.room.length,nh.pts.reduce((a,b)=>a+b,0)];
 G.doAct('cclose');return o},[codes,gen]);
console.log(nm,JSON.stringify(r));
await p.evaluate(()=>__game.doAct('tab','hall'));await p.waitForTimeout(300);await p.screenshot({path:`c_${nm}1.png`});
await p.evaluate(()=>{__game.doAct('tab','store');__game.doAct('stab','itm')});await p.waitForTimeout(300);await p.screenshot({path:`c_${nm}2.png`});
await p.evaluate(()=>{__game.doAct('tab','hunters')});await p.waitForTimeout(300);await p.screenshot({path:`c_${nm}3.png`});
await p.evaluate(()=>{__game.doAct('tab','set')});await p.waitForTimeout(300);await p.screenshot({path:`c_${nm}4.png`});
console.log(errs);}
await b.close()})();
