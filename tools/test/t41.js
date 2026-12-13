// Nâng cấp trang bị, đổi chất lượng, Đá Nâng Cấp / Đá Bóng Tối, Rương Kho Báu, Cửa hàng (env OUT)
const {chromium}=require('playwright'),path=require('path');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844},deviceScaleFactor:2});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+path.resolve(__dirname,'../../game/index.html'));await p.waitForTimeout(600);
const r=await p.evaluate(()=>__game.ev(`(()=>{const g=__game,o={},RR=Math.random;S.gems=5000;S.gold=1e7;g.doAct('sum','1');g.doAct('close');const h=S.hunters[0];
 const it=makeItem({z:1,tier:2,slot:'wpn',cls:h.cls});it.en=6;h.eq.wpn=it;recalc(h);const v0=it.v,p0=it.p,s0=JSON.stringify(it.subs),atk0=h.atk;
 S.it.ups=0;o.noStone=upChk(it);S.it.ups=100;S.it.dks=3;upSel=it.id;
 g.doAct('upDs','1');g.doAct('upDs','1');g.doAct('upDs','1');g.doAct('upDs','1');o.ds=upDs;
 Math.random=()=>.9999;const u0=S.it.ups,g0=S.gold;g.doAct('upGo',String(it.id));o.fail={tier:it.tier,en:it.en,ups:u0-S.it.ups,gold:g0-S.gold,dks:S.it.dks,p:p0};
 S.it.dks=3;upDs=0;Math.random=()=>0;g.doAct('upGo',String(it.id));Math.random=RR;o.ok={tier:it.tier,v:it.v/v0,p:it.p/p0,en:it.en,subs0:s0,subs:JSON.stringify(it.subs),atk:+(h.atk/atk0).toFixed(2)};
 // lên tới 5★ rồi không nâng nữa
 Math.random=()=>0;for(let i=0;i<5;i++)g.doAct('upGo',String(it.id));Math.random=RR;o.max={tier:it.tier,chk:upChk(it),nsub:it.subs.length};
 // đổi chất lượng
 const q0=it.q,vv=it.v,gm=S.gems;Math.random=()=>.99;g.doAct('qrGo',String(it.id));Math.random=RR;o.qr={q0,q:it.q,ratio:+(it.v/vv).toFixed(3),exp:+(QL[it.q][1]/QL[q0][1]).toFixed(3),gems:gm-S.gems};
 // cửa hàng
 const gm2=S.gems,u2=S.it.ups;g.doAct('bit','ups');o.shop={gems:gm2-S.gems,ups:S.it.ups-u2};
 // nguồn: thủ lĩnh 30%
 let n=0;for(let i=0;i<2000;i++){const a=S.it.ups;kill(h,{z:0,mi:0,type:2,x:h.x,y:h.y,dm:{},name:'x',hp:0,mhp:1});n+=S.it.ups-a}o.leader=n/2000;
 // rương: tầng 5, 10, 45, 50
 const ch=[];for(const f of[5,10,45,50]){S.dg.run={t:1,f,w:0,nw:1,st:'fight',tm:0};const d0=S.it.dks||0;dgClear();ch.push((S.it.dks||0)-d0)}S.dg.run=null;o.chest=ch;
 // phân rã 3★ trả 1 Đá Nâng Cấp
 const j=makeItem({z:0,tier:3,slot:'ring'});S.inv.push(j);const u3=S.it.ups;salvage([j.id]);o.salv=S.it.ups-u3;
 return o})()`));
console.log(JSON.stringify(r));
const O=process.env.OUT||'.';
await p.evaluate(()=>{const g=__game,S=g.S,h=S.hunters[0];g.doAct('card',h.id);g.doAct('ctab','eq')});await p.waitForTimeout(400);await p.screenshot({path:O+'/up_eq.png'});
await p.evaluate(()=>{const g=__game,S=g.S;const it=g.ev("makeItem({z:2,tier:3,slot:'arm'})");it.en=4;S.inv.push(it);S.it.dks=4;g.doAct('upOpen',String(it.id));g.doAct('upDs','1');g.doAct('upDs','1')});await p.waitForTimeout(400);await p.screenshot({path:O+'/up_forge.png'});
await p.evaluate(()=>{const g=__game;g.ev("ftab='up';upSel=null;modH=''");g.doAct('forge')});await p.waitForTimeout(300);await p.screenshot({path:O+'/up_list.png'});
await p.goto('file://'+path.resolve(__dirname,'../../game/index.html'));await p.waitForTimeout(600);
await p.evaluate(()=>{const g=__game;g.S.gems=300;g.doAct('tab','shop')});await p.waitForTimeout(400);await p.screenshot({path:O+'/shop.png'});
console.log('ERR',errs);await b.close()})();
