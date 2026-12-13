// Ngục Sâu: hình ảnh 5 cảnh, xuống tầng, Chúa Ngục, cửa hang; phân rã trang bị. env OUT=thư mục ảnh
const {chromium}=require('playwright');const OUT=process.env.OUT||'.';
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:800}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()=='error')errs.push(m.text())});
await p.goto('file://'+require('path').resolve(__dirname,'../../game/index.html'));await p.waitForTimeout(800);
const E=(f,a)=>p.evaluate(([s,a])=>__game.ev('('+s+')')(a),[f.toString(),a]);
await E(()=>{const g=__game,S=g.S;S.D=2;S.maxD=2;S.hall=3;S.gems=1000;S.gold=1e6;S.it.dk=5;for(let i=0;i<4;i++)g.doAct('sum','1');
 const C=['kni','arc','mag','war'];S.hunters.forEach((h,i)=>{h.cls=C[i];h.lv=100;h.aw=1;g.recalc(h);h.hp=h.mx.hp});S.dg.team=S.hunters.map(h=>h.id);dgStart();
 for(const h of S.hunters){h.st='hunt';h.sc=5;h.zone=4;h.x=R(200,400);h.y=R(350,480);h.path=[]}g.doAct('close')});
for(const f of[1,11,21,31,41]){await E(f=>{const S=__game.S,R0=S.dg.run;mons=mons.filter(m=>m.z!=4);R0.f=f;R0.w=0;R0.st='fight';dgWave();for(let i=0;i<30;i++)__game.tick(.05);setDV(true)},f);
 await p.waitForTimeout(700);await p.screenshot({path:OUT+'/th'+f+'.png'})}
await E(()=>{const R0=__game.S.dg.run;mons=mons.filter(m=>m.z!=4);R0.f=50;R0.w=R0.nw-1;R0.st='fight';dgWave();for(let i=0;i<40;i++)__game.tick(.05)});await p.waitForTimeout(500);await p.screenshot({path:OUT+'/boss.png'});
await E(()=>{const R0=__game.S.dg.run;mons=mons.filter(m=>m.z!=4);R0.f=7;R0.st='fight';R0.w=R0.nw;dgClear();for(let i=0;i<50;i++)__game.tick(.05)});await p.waitForTimeout(400);await p.screenshot({path:OUT+'/desc.png'});
const st=await E(()=>{for(let i=0;i<70;i++)__game.tick(.05);const R0=__game.S.dg.run;return{st:R0.st,f:R0.f,xs:__game.S.hunters.map(h=>Math.round(h.x))}});console.log('after desc',JSON.stringify(st));
await E(()=>{setDV(false);const c=cam();c.x=CAVEW.x;c.y=CAVEW.y-40;c.z=2;clampCam(c)});await p.waitForTimeout(600);await p.screenshot({path:OUT+'/cave.png'});
// phân rã
const r=await E(()=>{const S=__game.S,o={};S.inv=[];S.mat={};S.it.ens=0;
 const a=makeItem({slot:'arm',z:1,tier:3});a.en=5;S.inv.push(a);o.ret=dsRet(a);salvage([a.id]);o.mat1=JSON.stringify(S.mat);o.ens1=S.it.ens;
 S.mat={};const b2=makeItem({slot:'belt',z:3,tier:2});o.bname=iname(b2);S.inv.push(b2);salvage([b2.id]);o.beltMat=Object.values(S.mat).reduce((x,y)=>x+y,0);o.ens2=S.it.ens;
 const s=makeItem({slot:'ring',z:3,tier:2});o.setRet=dsRet(s);const h2=makeItem({slot:'helm',z:4,tier:5});o.helmRet=dsRet(h2);
 for(let i=0;i<6;i++){const it=makeItem({slot:'glv',z:0,tier:1});it.q=i%3;S.inv.push(it)}S.inv[0].rsv=99;o.junk=dsJunk().length;__game.doAct('tab','store');return o});
console.log(JSON.stringify(r));
await p.waitForTimeout(500);await p.screenshot({path:OUT+'/store.png'});
await E(()=>{__game.doAct('dsj');__game.doAct('dsj')});const left=await E(()=>__game.S.inv.map(i=>i.q+(i.rsv!=null?'r':'')).join(','));console.log('left after bulk',left);
console.log('ERR',errs);await b.close()})();
