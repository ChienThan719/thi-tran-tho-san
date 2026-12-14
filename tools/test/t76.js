// Boss tuần: mở ở thế giới 6+, máu = 300 × Kẻ Giữ Cửa, giữ máu cả tuần; thợ săn rảnh tự mời đồng đội (4 người, ưu tiên bạn, có Hiệp sĩ), lượt 3 phút rồi nghỉ 30 phút; mốc 10/25/50/75%, hạ boss 100💎+📙+trứng; hạng nhất tuần trước +1% vàng (env OUT)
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
 const gm=S.gems,cr=S.cry,bk=S.it.bkH||0,up=S.it.ups||0;W.rest={};g.ev('wbT=0');g.ev('wbTick(0.1)');const m=g.ev('wbMon()');m.hp=W.mhp*.2;g.ev('wbSync()');o.ms=W.ms.join('');o.msGain=[S.gems-gm,S.cry-cr,(S.it.bkH||0)-bk,(S.it.ups||0)-up];
 g.ev('wbSync()');o.msOnce=S.gems-gm==30;
 // hạ boss
 const bl=S.it.bkL||0,eg=(S.eggs||[]).length,g2=S.gems;m.hp=1;g.ev('kill')(S.hunters[0],m);o.dead=W.dead;o.killGain=[S.gems-g2,(S.it.bkL||0)-bl,(S.eggs||[]).length-eg];o.noRunAfter=!W.run&&!g.ev('wbMon()');
 g.ev('wbT=0');g.ev('wbTick(0.1)');o.noRespawn=!W.run;
 // sang tuần mới
 const top=Object.entries(W.dmg).sort((a,b)=>b[1]-a[1])[0];W.wk=g.ev('evWk()')-1;const W2=g.ev('wbEnsure()');o.newWeek=W2.hp==W2.mhp&&!W2.dead&&W2.b==g.ev('evI()');o.top=W2.top&&W2.top.id==+top[0];o.gm=g.ev('wbGm()');o.hofGm=+g.ev('hofGm()').toFixed(3);
 g.openTab('hall',1);return o});
await p.waitForTimeout(400);await p.evaluate(()=>{const c=document.querySelector('#tab');const e=[...c.querySelectorAll('.card')].find(x=>x.textContent.includes('👑'));if(e)e.scrollIntoView()});await p.waitForTimeout(300);await p.screenshot({path:O+'/wb_'+tag+'.png'});
// ảnh trận đánh
await p.evaluate(()=>{const g=__game,S=g.S,W=S.wb;W.rest={};W.dead=0;for(const h of S.hunters){h.st='idle';h.dead=false;h.hp=h.mx.hp}g.ev('wbT=0');g.ev('wbTick(0.1)');for(let i=0;i<900;i++){g.tick(0.1);if(W.run&&W.run.on&&i>300)break}g.doAct('close');const m=g.ev('wbMon()');if(m){const c=g.cam();c.x=1650+m.x;c.y=m.y-40;c.z=1.3;g.ev('follow=null')}});
await p.waitForTimeout(600);await p.screenshot({path:O+'/wbfight_'+tag+'.png'});
console.log(tag,JSON.stringify(r));await p.close()}
console.log('ERR',errs);await b.close()})();
