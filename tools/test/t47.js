// Nghề 3 đợt 1: Ấn Ký, Cổ Thư, chọn nhánh/nâng cấp ở Học viện, Lệnh Hoàn Nghề 3, Lữ Thương (env OUT)
const {chromium}=require('playwright'),path=require('path');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844},deviceScaleFactor:2});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{Storage.prototype.setItem=function(){}});
await p.goto('file://'+path.resolve(__dirname,'../../game/index.html'));await p.waitForTimeout(600);
const r=await p.evaluate(()=>__game.ev(`(()=>{const g=__game,o={};S.gems=99999;S.gold=1e12;g.doAct('sum','1');g.doAct('close');const h=S.hunters[0];h.aw=5;h.lv=100;recalc(h);
 o.cost=[2,3,10,30].map(L=>j3Cost(L));let t=0;for(let L=2;L<=30;L++)t+=j3Cost(L);o.costTotal=t;
 o.items=Object.keys(ITM).filter(k=>k.startsWith('ak')).length;o.akName=ITM[akK('arc',1)][0];
 // chọn nhánh: thiếu ấn ký
 g.doAct('card',h.id);g.ev('sel=S.hunters[0]');g.doAct('j3pick','1');g.doAct('j3pick','1');o.noAk=h.j3p;
 S.it[akK(h.cls,1)]=3;S.it.akx=4;g.doAct('j3pick','1');g.doAct('j3pick','1');o.pend={j3p:h.j3p,ak:S.it[akK(h.cls,1)],akx:S.it.akx};
 // học viện
 h.st='idle';for(let i=0;i<20*400&&h.j3==null;i++)g.tick(.05);o.after={j3:h.j3,j3l:h.j3l,name:J3[h.cls][h.j3]&&J3[h.cls][h.j3].n};
 S.it.ct=1e6;g.doAct('j3up','5');o.up={w:h.j3w,ct:S.it.ct,spent:h.j3s};for(let i=0;i<20*400&&h.j3w;i++)g.tick(.05);o.lv=h.j3l;
 S.it.j3r=1;g.doAct('j3rs');g.doAct('j3rs');o.reset={j3:h.j3,ct:S.it.ct};
 // Cổ Thư rơi
 const ct=(D,ty,n)=>{S.D=D;const a=S.it.ct;for(let i=0;i<n;i++)kill(h,{z:0,mi:0,type:ty,x:h.x,y:h.y,dm:{},name:'x',hp:0,mhp:1});return (S.it.ct-a)/n};o.ctDrop={w5:ct(6,0,100),w6n:ct(7,0,100),w6e:ct(7,1,10),w6l:ct(7,2,10),w16n:ct(17,0,100)};
 // boss rơi ấn ký
 S.D=7;const ak0=Object.keys(S.it).filter(k=>/^ak(war|arc|mag|kni|ass)/.test(k)).reduce((a,k)=>a+S.it[k],0);let x0=S.it.akx||0;for(let i=0;i<400;i++){try{bossDown(h,{x:1,y:1,type:3,dm:{}})}catch(e){}}const ak1=Object.keys(S.it).filter(k=>/^ak(war|arc|mag|kni|ass)/.test(k)).reduce((a,k)=>a+S.it[k],0);o.bossAk=+((ak1-ak0)/400).toFixed(2);o.bossAkx=((S.it.akx||0)-x0)/400;
 // Lữ Thương
 S.D=1;S.mer=null;g.tick(.05);o.mer0={on:S.mer.on,t:Math.round(S.mer.t)};for(let i=0;i<20*125;i++)g.tick(.05);o.mer1={on:S.mer.on,n:S.mer.st.length,keys:S.mer.st.map(e=>e.k)};
 S.D=31;const pool=new Set();for(let i=0;i<200;i++)merStock().forEach(e=>pool.add(e.k.includes('|')?'mat':e.k.startsWith('akw')||e.k.startsWith('aka')||e.k.startsWith('akm')||e.k.startsWith('akk')?'ak':e.k));o.poolW30=[...pool].sort().join(',');S.D=1;
 const pool1=new Set();for(let i=0;i<200;i++)merStock().forEach(e=>pool1.add(e.k.includes('|')?'mat':e.k));o.poolW0=[...pool1].sort().join(',');
 const e=S.mer.st[0],gm=S.gems,gd=S.gold;g.doAct('mbuy','0');o.buy={k:e.k,q:e.q,paid:e.cur=='gold'?gd-S.gold:gm-S.gems,pr:e.pr};
 S.mat[mkey(0,0,0,0)]=100;S.D=3;const g0=S.gold;g.doAct('msell');o.sell={gold:S.gold-g0,left:S.mat[mkey(0,0,0,0)]||0};
 let moved=0;const x0m=MER.x;for(let i=0;i<20*30;i++){g.tick(.05)}o.walk=Math.round(Math.hypot(MER.x-x0m,1));
 for(let i=0;i<20*900;i++)g.tick(.05);o.leave={on:S.mer.on,t:Math.round(S.mer.t)};
 return o})()`));
console.log(JSON.stringify(r));
const O=process.env.OUT||'.';
await p.evaluate(()=>{const g=__game,S=g.S;S.mer.t=1;for(let i=0;i<40;i++)g.tick(.05);S.D=8;S.mer.st=g.ev('merStock()');g.doAct('close');g.ev('card=null;renderCard()');g.ev("follow=null");const c=g.cam();g.setScene(0,1);c.x=g.ev('OFF[0][0]+MER.x');c.y=g.ev('OFF[0][1]+MER.y');c.z=2});await p.waitForTimeout(500);await p.screenshot({path:O+'/mer_town.png'});
await p.evaluate(()=>{__game.openTab('shop',1)});await p.waitForTimeout(400);await p.screenshot({path:O+'/mer_shop.png'});
await p.evaluate(()=>{const g=__game,S=g.S,h=S.hunters[0];h.j3=null;h.j3p=null;S.it[g.ev("akK(S.hunters[0].cls,0)")]=5;g.ev('closeSheet()');g.doAct('card',h.id);g.doAct('ctab','skill')});await p.waitForTimeout(400);
await p.evaluate(()=>{const el=document.querySelector('.j3c');if(el)el.scrollIntoView()});await p.waitForTimeout(200);await p.screenshot({path:O+'/j3_card.png'});
console.log('ERR',errs);await b.close()})();
