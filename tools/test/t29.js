// Ngục Sâu: kiểm tra phần thưởng (bộ, Đai, Mũ, buff, đá quý, chìa khóa, thành tựu, icon màu)
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:800}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()=='error')errs.push(m.text())});
await p.goto('file://'+require('path').resolve(__dirname,'../../game/index.html'));await p.waitForTimeout(800);
const body=()=>{const g=__game,S=g.S,o={};S.D=3;S.maxD=3;S.hall=3;S.gems=1000;for(let i=0;i<4;i++)g.doAct('sum','1');S.gold=1e6;
 const h=S.hunters[0];h.aw=2;g.recalc(h);o.atk0=h.atk;
 // mở & chìa khóa
 o.open=dgOpen();o.tier=dgTier();S.it.dk=0;S.dg.team=S.hunters.map(x=>x.id);dgStart();o.noKey=!S.dg.run;S.it.dk=1;dgStart();o.run=!!S.dg.run;o.dkAfter=S.it.dk;
 // qua tầng 1..5 (lần đầu)
 const gm=S.gems;for(let f=1;f<=5;f++){S.dg.run.f=f;dgClear();if(!S.dg.run)break}o.gemsFirst=S.gems-gm;o.best=S.dg.best[2];o.cp=S.dg.cp[2];o.buff=dgBuff();o.atk1=h.atk;o.ens=h.ens;o.bag=Object.keys(h.bag).length;
 // qua lại tầng 5 (không lần đầu)
 const gm2=S.gems;S.dg.run.f=5;dgClear();o.gemsRepeat=S.gems-gm2;
 // Cai Ngục & Chúa Ngục rơi đồ
 const n0=S.inv.length;for(let i=0;i<40;i++)dgDrop({dk:'w',x:100,y:100,sz:2,type:2},2);const w=S.inv.slice(n0);o.warden={n:w.length,set:w.filter(i=>i.z==3&&i.slot!='belt').length,belt:w.filter(i=>i.slot=='belt').length};
 const n1=S.inv.length;dgDrop({dk:'b',x:100,y:100,sz:2.8,type:2},2);o.boss=S.inv.slice(n1).map(i=>iname(i)+'*'+i.tier);
 // Mũ từ Kẻ Giữ Cửa
 let hm=0;for(let i=0;i<200;i++){const n=S.inv.length;S.bs={st:'live',t:100};bossDown(h,{x:0,y:0,type:3,z:3,name:'x',dm:{}});if(S.inv.slice(n).some(x=>x.slot=='helm'&&x.z==4))hm++}o.helmRate=hm/200;
 // bộ Ngục Sâu 6 món (Mũ/Đai không tính)
 h.eq={};for(const s of SETS)h.eq[s]=makeItem({slot:s,cls:h.cls,z:3,tier:4});h.eq.helm=makeItem({slot:'helm',z:4,tier:4});h.eq.belt=makeItem({slot:'belt',z:3,tier:4});g.recalc(h);
 o.set=[setInfo(h),h.sdr,h.sld];o.setLine=setLine(h).replace(/<[^>]+>/g,' ').replace(/\s+/g,' ');delete h.eq.wpn;g.recalc(h);o.set5=[setInfo(h).c,h.sdr,h.sld];
 // chìa khóa: rơi từ Thủ lĩnh & bán ở Chợ
 let kd=0;for(let i=0;i<300;i++){const m={z:0,mi:0,type:2,name:'T',x:0,y:0,sz:2,dm:{},hp:0};g.mons.push(m);const k0=h.dk||0;kill(h,m);if((h.dk||0)>k0)kd++}o.keyRate=kd/300;
 o.canSell=canSell(h);const dk0=S.it.dk;h.dk=3;
 o.ach=acVal('dg');o.nameNoPrefix=g.S.log.find(l=>l.includes('Cai Ngục'))||'';
 return o};const r=await p.evaluate(s=>__game.ev('('+s+')()'),body.toString());
console.log(JSON.stringify(r,null,1));
await p.evaluate(()=>{const g=__game;g.doAct('tab','store')});await p.waitForTimeout(600);await p.screenshot({path:'/tmp/claude-0/s/919258946543/scratchpad/dg/rw_store.png'});
await p.evaluate(()=>{const g=__game,h=g.S.hunters[0];g.doAct('card',h.id)});await p.waitForTimeout(800);await p.screenshot({path:'/tmp/claude-0/s/919258946543/scratchpad/dg/rw_card.png'});
await p.evaluate(()=>{__game.doAct('close');__game.doAct('tab','dg')});await p.waitForTimeout(500);await p.screenshot({path:'/tmp/claude-0/s/919258946543/scratchpad/dg/rw_tab.png'});
console.log('ERR',errs);await b.close()})();
