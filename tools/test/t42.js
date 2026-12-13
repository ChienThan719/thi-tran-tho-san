// Khả năng tiềm ẩn: Nước Mắt Hư Không, Đá Hy Vọng, 5 Nghi thức và thuộc tính bộ; đổi chất lượng tỉ lệ đều (env OUT)
const {chromium}=require('playwright'),path=require('path');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844},deviceScaleFactor:2});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{Storage.prototype.setItem=function(){}});
await p.goto('file://'+path.resolve(__dirname,'../../game/index.html'));await p.waitForTimeout(600);
const r=await p.evaluate(()=>__game.ev(`(()=>{const g=__game,o={},RR=Math.random;S.gems=50000;S.gold=1e9;g.doAct('sum','1');g.doAct('close');const h=S.hunters[0];
 const mk=s=>{const it=makeItem({z:2,tier:5,slot:s,cls:h.cls});return it};
 const it=mk('wpn');it.en=7;h.eq.wpn=it;recalc(h);
 S.it.vtr=0;o.noTear=potChk(it);S.it.vtr=10;S.it.hop=3;upSel=it.id;for(let i=0;i<5;i++)g.doAct('potHs','1');o.hs=potHs;
 Math.random=()=>.9999;const g0=S.gold;g.doAct('potGo',String(it.id));o.fail={rt:it.rt,vtr:S.it.vtr,hop:S.it.hop,gold:g0-S.gold,p:it.p};
 Math.random=()=>0;g.doAct('potGo',String(it.id));Math.random=RR;o.ok={rt:it.rt,en:it.en,name:iname(it)};
 let same=0;const seen={};for(let i=0;i<200;i++){const a=it.rt;S.it.vtr=5;let k=0;Math.random=()=>k++?RR():0;potGo(it.id);Math.random=RR;if(it.rt===a)same++;seen[it.rt]=1}o.rerollSame=same;o.rerollKinds=Object.keys(seen).length;
 const lo=mk('ring');lo.tier=3;o.lowChk=potChk(lo);
 // bộ nghi thức: 6 món Công Lý
 const sl=['wpn','arm','pant','glv','nek','ring'];for(const s of sl){if(s!='wpn')h.eq[s]=mk(s);h.eq[s].rt=1}recalc(h);o.rs6=h.rs.join();
 h.eq.ring.rt=2;h.eq.nek.rt=2;recalc(h);o.rs42=h.rs.join();
 for(const s of sl)h.eq[s].rt=null;recalc(h);
 // Công Lý tăng sát thương
 const dmg=(rt,hf)=>{for(const s of sl)h.eq[s].rt=rt;recalc(h);h.ls=0;let t=0;Math.random=()=>.5;for(let i=0;i<20;i++){h.hp=h.mx.hp*(hf||1);const m={x:h.x,y:h.y,hp:1e12,def:100,type:0,sz:1,dm:{},z:0,mi:0,aggro:h};hitM(h,m,1);t+=1e12-m.hp}Math.random=RR;return t};
 const d0=dmg(null),d1=dmg(1);o.justice=+(d1/d0).toFixed(3);
 o.compLow=+(dmg(3,.2)/dmg(null,.2)).toFixed(3);o.compFull=+(dmg(3)/d0).toFixed(3);
 // Danh Dự giảm sát thương
 const hd=rt=>{for(const s of sl)h.eq[s].rt=rt;recalc(h);h.inv=0;h.rsI=0;const hp0=h.mx.hp;h.hp=hp0;Math.random=()=>.99;hurt(h,{atk:500,x:h.x,y:h.y});Math.random=RR;return hp0-h.hp};
 o.honor=+(hd(2)/hd(null)).toFixed(3);
 // Hy Sinh
 for(const s of sl)h.eq[s].rt=0;recalc(h);let im=0;for(let i=0;i<4000;i++){h.rsI=0;h.hp=h.mx.hp;const a=h.hp;hurt(h,{atk:1,x:h.x,y:h.y});if(h.rsI>0)im++}o.sacr=im/40;
 h.rsI=1;const a2=h.hp;hurt(h,{atk:99999,x:h.x,y:h.y});o.sacrBlock=h.hp==a2;h.rsI=0;
 // Tâm Linh
 for(const s of sl)h.eq[s].rt=4;recalc(h);h.crit=100;h.ls=0;let he=0;for(let i=0;i<2000;i++){h.slc=0;h.hp=h.mx.hp*.5;hitM(h,{x:h.x,y:h.y,hp:1e12,def:0,type:0,sz:1,dm:{},z:0,mi:0,aggro:h},1,0,0,1);if(h.hp>h.mx.hp*.5)he++}o.spirit=he/20;h.slc=0;h.hp=h.mx.hp*.5;hitM(h,{x:h.x,y:h.y,hp:1e12,def:0,type:0,sz:1,dm:{},z:0,mi:0,aggro:h},1,0,0,1);o.spiritCd=h.slc>0?+h.slc.toFixed(1):'roll-miss';
 // rơi Đá Hy Vọng
 const ht=(D,ty,n)=>{S.D=D;const a=S.it.hop||0;for(let i=0;i<n;i++)kill(h,{z:0,mi:0,type:ty,x:h.x,y:h.y,dm:{},name:'x',hp:0,mhp:1});return(S.it.hop-a)/n};
 o.hop={d6:ht(6,0,2000),n:ht(7,0,5000),e:ht(7,1,2000),l:ht(7,2,100)};S.D=1;
 // đổi chất lượng tỉ lệ đều
 const cnt=[0,0,0,0,0];for(let i=0;i<5000;i++){S.gems=1e6;qrGo(it.id);cnt[it.q]++}o.qr=cnt;
 for(const s of sl){h.eq[s].rt=[1,1,1,1,3,3][sl.indexOf(s)]}recalc(h);
 return o})()`));
console.log(JSON.stringify(r));
const O=process.env.OUT||'.';
await p.evaluate(()=>{const g=__game,S=g.S,h=S.hunters[0];g.doAct('card',h.id);g.doAct('ctab','eq')});await p.waitForTimeout(400);await p.screenshot({path:O+'/pot_eq.png'});
await p.evaluate(()=>{const g=__game,S=g.S,h=S.hunters[0];S.it.hop=4;g.ev('potHs=0');g.doAct('close');g.doAct('upOpen',String(h.eq.wpn.id));g.doAct('potHs','1');g.doAct('potHs','1')});await p.waitForTimeout(400);await p.screenshot({path:O+'/pot_forge.png',fullPage:false});
console.log('ERR',errs);await b.close()})();
