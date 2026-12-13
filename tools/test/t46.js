// Cường hóa tới +20, cường hóa nhanh, Cường hóa Thần 5 cấp và Đá Thần (env OUT)
const {chromium}=require('playwright'),path=require('path');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844},deviceScaleFactor:2});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{Storage.prototype.setItem=function(){}});
await p.goto('file://'+path.resolve(__dirname,'../../game/index.html'));await p.waitForTimeout(600);
const r=await p.evaluate(()=>__game.ev(`(()=>{const g=__game,o={},RR=Math.random;S.gems=50000;S.gold=1e15;S.bl.smith=5;g.doAct('sum','1');g.doAct('close');const h=S.hunters[0];
 const give=()=>{S.it.ens=1e6;for(let z=0;z<3;z++){S.mat[mkey(z,0,0,5)]=1e6;S.mat[mkey(z,0,1,5)]=1e6}};give();
 const it=makeItem({z:2,tier:5,slot:'wpn',cls:h.cls});h.eq.wpn=it;recalc(h);const v=it.v;
 o.ev=[0,5,10,11,15,20].map(e=>{it.en=e;return +(ev(it)/v).toFixed(2)});o.esm=[4,5,10,15,20].map(e=>{it.en=e;return esm(it)});
 it.en=10;const lo=makeItem({z:2,tier:4,slot:'ring'});lo.en=10;o.lowChk=enChk(lo);it.en=20;o.max=enChk(it);
 // tỉ lệ
 o.rates=ENC.map(c=>c[3]).join(',');
 // cường hóa nhanh tới +20, có dừng khi tụt
 it.en=0;g.ev('enStop=true');g.doAct('enQ',it.id+':20');o.q1=it.en;o.q1log=S.log.find(l=>l.startsWith('Cường hóa nhanh'));
 g.ev('enStop=false');give();g.doAct('enQ',it.id+':20');o.q2=it.en;o.q2log=S.log.find(l=>l.startsWith('Cường hóa nhanh'));
 // dùng bùa bảo hộ: lên +20 tốn bao nhiêu bùa
 S.it.prot=1e6;g.ev('enProt=true');it.en=10;give();g.doAct('enQ',it.id+':20');o.protRun={en:it.en,used:1e6-S.it.prot};g.ev('enProt=false');
 // Thần
 it.en=20; o.thNeed=(()=>{const x=makeItem({z:2,tier:5,slot:'arm'});x.en=19;return thChk(x)})();
 S.it.th1=0;o.thNo=thChk(it);for(let i=1;i<=5;i++)S.it['th'+i]=500;
 const g0=S.gold;Math.random=()=>.999;g.doAct('thGo',String(it.id));Math.random=RR;o.thFail={th:it.th||0,th1:S.it.th1,gold:g0-S.gold,p:it.p*5};
 Math.random=()=>0;g.doAct('thGo',String(it.id));Math.random=RR;o.th1=it.th;
 g.doAct('thQ',it.id+':5');o.thQ=it.th;o.thLog=S.log.find(l=>l.startsWith('Cường hóa Thần nhanh'));o.stones=[1,2,3,4,5].map(i=>S.it['th'+i]);
 // hiệu ứng
 const sl=['wpn','arm','pant','glv','nek','ring','helm','belt'];for(const s of sl){if(s!='wpn'){const x=makeItem({z:2,tier:5,slot:s=='helm'||s=='belt'?'arm':s,cls:h.cls});x.slot=s;h.eq[s]=x}}
 const hp0=(()=>{for(const s of sl)h.eq[s].th=0;recalc(h);return h.mx.hp})();
 for(const s of sl){h.eq[s].en=20;h.eq[s].th=5}recalc(h);o.eff={thD:h.thD,thR:+h.thR.toFixed(3),thH:+h.thH.toFixed(2)};
 // sát thương & chịu đòn thực tế
 const dmg=th=>{h.eq.wpn.th=th;recalc(h);h.ls=0;let t=0;Math.random=()=>.5;for(let i=0;i<10;i++){const m={x:h.x,y:h.y,hp:1e15,def:100,type:0,sz:1,dm:{},z:0,mi:0,aggro:h};hitM(h,m,1);t+=1e15-m.hp}Math.random=RR;return t};
 o.dmgX=+(dmg(5)/dmg(0)).toFixed(3);
 const tk=th=>{for(const s of['arm','pant','glv','helm'])h.eq[s].th=th;recalc(h);h.inv=0;h.rsI=0;h.hp=h.mx.hp;Math.random=()=>.99;hurt(h,{atk:5e6,x:h.x,y:h.y});Math.random=RR;return h.mx.hp-h.hp};
 o.takenX=+(tk(5)/tk(0)).toFixed(3);
 // rơi Đá Thần
 const dr=(W,ty,n)=>{S.D=W+1;const a=[1,2,3,4,5].map(i=>S.it['th'+i]||0);for(let i=0;i<n;i++)kill(h,{z:0,mi:0,type:ty,x:h.x,y:h.y,dm:{},name:'x',hp:0,mhp:1});return[1,2,3,4,5].map((i,j)=>+(((S.it['th'+i]||0)-a[j])/n).toFixed(4))};
 {S.it.prot=0;S.D=6;for(let i=0;i<2000;i++)kill(h,{z:0,mi:0,type:2,x:h.x,y:h.y,dm:{},name:'x',hp:0,mhp:1});o.protLeader=S.it.prot/2000;
  S.it.prot=0;dgDrop({dk:'w',x:1,y:1},1);o.protW=S.it.prot;S.it.prot=0;dgDrop({dk:'b',x:1,y:1},1);o.protB=S.it.prot;
  let c=0;for(let i=0;i<500;i++){S.it.prot=0;S.dg.run={t:1,f:5,w:0,nw:1,st:'fight',tm:0};dgClear();c+=S.it.prot}S.dg.run=null;o.protChest=c/500;
  S.it.prot=0;try{bossDown(h,{x:1,y:1,type:3,dm:{}})}catch(e){}o.protBoss=S.it.prot}
 o.drop={w9:dr(9,1,3000),w20n:dr(20,0,20000),w35l:dr(35,2,1000)};S.D=1;
 return o})()`));
console.log(JSON.stringify(r));
const O=process.env.OUT||'.';
await p.evaluate(()=>{const g=__game,S=g.S,h=S.hunters[0];const it=h.eq.wpn;it.th=2;S.it.th3=3;g.doAct('close');g.doAct('thOpen',String(it.id))});await p.waitForTimeout(400);await p.screenshot({path:O+'/th_forge.png'});
await p.evaluate(()=>{const g=__game,S=g.S,h=S.hunters[0];const it=g.ev("makeItem({z:2,tier:5,slot:'ring'})");it.en=12;S.inv.push(it);g.doAct('close');g.doAct('enOpen',String(it.id))});await p.waitForTimeout(400);await p.screenshot({path:O+'/en20.png'});
console.log('ERR',errs);await b.close()})();
