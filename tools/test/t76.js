// Boss tuần: mở ở thế giới 6+, máu = 300 × Kẻ Giữ Cửa, giữ máu cả tuần; thợ săn rảnh tự mời đồng đội (4 người, ưu tiên bạn, có Hiệp sĩ), lượt 3 phút rồi nghỉ 30 phút; đòn đập AoE 6 giây ×3 báo trước 1,5 giây; mỗi 10% máu 1 rương (15% Lõi, 30% Đá Nâng Cấp, 35% 2 Đá cường hóa, 20% Bùa); hạ boss 100💎+📙+trứng+3 rương; hạng nhất tuần trước +1% vàng (env OUT)
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const O=process.env.OUT||'.';const errs=[];
for(const [vw,vh,tag] of [[390,844,'phone'],[1024,1366,'ipad']]){const p=await b.newPage({viewport:{width:vw,height:vh},deviceScaleFactor:2});p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{Storage.prototype.setItem=function(){}});
await p.goto('file://'+require('path').resolve(__dirname,'../../game/index.html'));await p.waitForTimeout(800);
const r=await p.evaluate(()=>{const g=__game,S=g.S,o={};S.gems=999;S.hall=5;g.doAct('sum','10');g.doAct('close');
 o.lockedLow=!g.ev('hi()')&&g.ev('wbCard()').includes('bậc 6');
 S.D=6;S.maxD=6;for(const h of S.hunters){h.aw=5;h.lv=100;g.recalc(h);h.hp=h.mx.hp;h.st='idle';h.path=[];h.sc=0;h.x=640;h.y=595;h.dead=false}
 const kn=S.hunters.find(h=>h.cls=='kni');
 const W=g.ev('wbEnsure()');o.hpRatio=Math.round(W.mhp/(g.ev('ZONES[2].hp*BHP*dm()')));
 g.ev('wbT=0');g.ev('wbTick(0.1)');o.run=!!W.run;o.team=W.run&&W.run.ids.length;o.hasKni=!kn||W.run.ids.includes(kn.id);o.boss=!!g.ev('wbMon()');
 const tm=W.run.ids.map(id=>S.hunters.find(h=>h.id===id));o.allBm=tm.every(h=>h.bm&&h.wbm);
 // KGC bị khoá khi đang đánh boss tuần
 S.bs={st:'ready',t:0};g.ev('callBoss()');o.kgcBlocked=S.bs.st=='ready';
 // chạy thật: mô phỏng 260 giây
 let on=0;for(let i=0;i<2600;i++){g.tick(0.1);if(W.run&&W.run.on)on=1;if(!W.run)break}
 o.arrived=on;o.ended=!W.run;o.hpLeftPct=+(W.hp/W.mhp*100).toFixed(3);o.dmgSum=Math.round(Object.values(W.dmg).reduce((a,v)=>a+v,0));o.lostOk=Math.abs((W.mhp-W.hp)-o.dmgSum)<=W.mhp*1e-6+5;
 o.rest=tm.every(h=>W.rest[h.id]>Date.now()+29*60e3);o.bmOff=tm.every(h=>!h.bm);o.monGone=!g.ev('wbMon()');
 // các thợ săn đang nghỉ không được mời lại
 g.ev('wbT=0');g.ev('wbTick(0.1)');o.reinvited=W.run?W.run.ids.some(id=>tm.some(h=>h.id===id)):false;if(W.run)g.ev('wbEnd()');
 // mốc thưởng
 const ck='wbc'+W.b,c0=S.it[ck]||0;W.rest={};for(const x of S.hunters){x.dead=false;x.hp=x.mx.hp;x.st='idle';x.path=[];x.sc=0;x.x=640;x.y=595;x.bm=false}g.ev('wbT=0');g.ev('wbTick(0.1)');const m=g.ev('wbMon()');m.hp=W.mhp*.2;g.ev('wbSync()');o.chests80=(S.it[ck]||0)-c0;g.ev('wbSync()');o.chestOnce=(S.it[ck]||0)-c0==8;
 // đòn đập: 6 giây, ×3, vòng 130, báo trước 1,5 giây, trúng mọi người trong vòng
 {const tm2=W.run.ids.map(id=>S.hunters.find(x=>x.id===id));for(const x of tm2){x.sc=4;x.zone=3;x.st='hunt';x.dead=false;x.hp=x.mx.hp;x.eva=0;x.x=m.x+40;x.y=m.y+10;x.inv=0}const far=tm2[3];far.x=m.x+400;m.aggro=tm2[0];m.slT=0;m.tg=null;
  const up0=g.ev('updM');up0(m,0.01);o.tele=m.tg&&m.tg.r==130&&Math.abs(m.tg.t-1.5)<.02;const hp0=tm2.map(x=>x.hp);up0(m,1.6);const hit=tm2.map((x,i)=>x.hp<hp0[i]);o.aoeHit=hit.slice(0,3).filter(Boolean).length;o.farSafe=!hit[3];o.nextIn=+m.slT.toFixed(1);}
 // mở rương
 S.it[ck]=2000;const before={};for(const k of['wc'+W.b,'ups','ens','prot'])before[k]=S.it[k]||0;const gg=S.gems;g.ev('wbOpen')(ck,2000);o.open={core:Math.round(((S.it['wc'+W.b]||0)-before['wc'+W.b])/20),ups:Math.round(((S.it.ups||0)-before.ups)/20),ens:Math.round(((S.it.ens||0)-before.ens)/40),prot:Math.round(((S.it.prot||0)-before.prot)/20)};o.gemAvg=Math.round((S.gems-gg)/2000);o.otherCore=[0,1,2,3].filter(i=>i!=W.b).every(i=>!S.it['wc'+i]);
 // hạ boss
 const bl=S.it.bkL||0,eg=(S.eggs||[]).length,g2=S.gems,c2=S.it[ck]||0;m.hp=1;g.ev('kill')(S.hunters[0],m);o.dead=W.dead;o.killGain=[S.gems-g2,(S.it.bkL||0)-bl,(S.eggs||[]).length-eg,(S.it[ck]||0)-c2];o.noRunAfter=!W.run&&!g.ev('wbMon()');
 g.ev('wbT=0');g.ev('wbTick(0.1)');o.noRespawn=!W.run;
 // sang tuần mới
 const top=Object.entries(W.dmg).sort((a,b)=>b[1]-a[1])[0];W.wk=g.ev('evWk()')-1;const W2=g.ev('wbEnsure()');o.newWeek=W2.hp==W2.mhp&&!W2.dead&&W2.b==g.ev('evI()');o.top=W2.top&&W2.top.id==+top[0];o.gm=g.ev('wbGm()');o.hofGm=+g.ev('hofGm()').toFixed(3);
 g.openTab('hall',1);return o});
await p.waitForTimeout(400);await p.evaluate(()=>{const c=document.querySelector('#tab');const e=[...c.querySelectorAll('.card')].find(x=>x.textContent.includes('👑'));if(e)e.scrollIntoView()});await p.waitForTimeout(300);await p.screenshot({path:O+'/wb_'+tag+'.png'});
// ảnh trận đánh
await p.evaluate(()=>{const g=__game,S=g.S,W=S.wb;W.rest={};W.dead=0;for(const h of S.hunters){h.st='idle';h.dead=false;h.hp=h.mx.hp}g.ev('wbT=0');g.ev('wbTick(0.1)');for(let i=0;i<900;i++){g.tick(0.1);if(W.run&&W.run.on&&i>300)break}g.doAct('close');const m=g.ev('wbMon()');if(m){m.tg={x:m.x+20,y:m.y+70,r:130,t:.7};m.slT=99;const c=g.cam();c.x=1650+m.x;c.y=m.y-40;c.z=1.3;g.ev('follow=null')}});
await p.waitForTimeout(600);await p.screenshot({path:O+'/wbfight_'+tag+'.png'});
console.log(tag,JSON.stringify(r));await p.close()}
console.log('ERR',errs);await b.close()})();
