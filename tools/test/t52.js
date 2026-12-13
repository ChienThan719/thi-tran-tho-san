// Phòng chờ dạng lưới (sắp xếp, Thông tin chỉ xem, trục xuất hàng loạt dưới bậc X) + Học viện: về ngay, học xong ngay, gom 1 lượt (env OUT)
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const O=process.env.OUT||'.';const errs=[];
for(const [vw,vh,tag] of [[390,844,'phone'],[1024,1366,'ipad']]){const p=await b.newPage({viewport:{width:vw,height:vh},deviceScaleFactor:2});p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{let s=99;Math.random=()=>(s=(s*16807)%2147483647)/2147483647;Storage.prototype.setItem=function(){}});
await p.goto('file://'+require('path').resolve(__dirname,'../../game/index.html'));await p.waitForTimeout(700);
const r=await p.evaluate(tag=>{const g=__game,S=g.S,o={};S.gems=99999;S.gold=1e9;for(let i=0;i<4;i++)g.doAct('sum','10');g.doAct('close');
 o.room=S.room.length;S.room[0].lock=true;
 g.openTab('hall',1);g.ev("tabH=''");g.ev('renderTab()');
 o.tiles=document.querySelectorAll('#tab .hgrid .hc').length;o.canv=document.querySelectorAll('#tab .hgrid canvas[data-h]').length;
 const firstPts=()=>{const n=document.querySelector('#tab .hgrid .hc .sub b');return n&&n.textContent};
 const pts=[...document.querySelectorAll('#tab .hgrid .hc')].map(e=>+(e.textContent.match(/(\d+) điểm/)||[0,0])[1]);o.sortedByPts=pts.every((v,i)=>!i||pts[i-1]>=v);
 g.doAct('rsort');g.ev('renderTab()');o.sort2=g.ev('RSORTS[rSort]');g.doAct('rsort');g.doAct('rsort');
 // thẻ chỉ xem
 const h0=S.room[1];g.doAct('rcard',h0.id);g.ev('renderCard()');const mc=document.getElementById('mc');o.cardOpen=!document.getElementById('ov').hidden;o.cardRoomBar=!!mc.querySelector('.rbar');o.cardTabs=mc.querySelectorAll('.ctabs').length;o.cardActs=[...mc.querySelectorAll('[data-act]')].map(e=>e.dataset.act).sort().join(',');
 window.__cardShot=1;
 return o},tag);
await p.waitForTimeout(400);await p.screenshot({path:O+'/room_card_'+tag+'.png'});
const r2=await p.evaluate(()=>{const g=__game,S=g.S,o={};g.ev('card=null;renderCard()');
 // trục xuất hàng loạt
 const T=g.ev('TIERS'),ti=h=>T.indexOf(g.ev('tierOf')(h));o.dist=[0,1,2,3,4,5].map(i=>S.room.filter(h=>ti(h)==i).length).join('/');
 g.doAct('rxt','3');const lockedLow=S.room.filter(h=>h.lock&&ti(h)<3).length,n0=S.room.length,exp=S.room.filter(h=>!h.lock&&ti(h)<3).length;
 g.doAct('rxall');o.armed=!!g.ev('armed.rxall');g.doAct('rxall');o.expelled=n0-S.room.length;o.expect=exp;o.lowLeft=S.room.filter(h=>ti(h)<3).length;o.lockedKept=lockedLow;o.rxT=S.rxT;
 g.ev("tabH=''");g.ev('renderTab()');
 return o});
await p.waitForTimeout(300);await p.evaluate(()=>{document.querySelector('#tab .hgrid')&&document.querySelector('#tab .hgrid').scrollIntoView({block:'start'})});await p.waitForTimeout(400);await p.screenshot({path:O+'/room_grid_'+tag+'.png'});
console.log(tag,JSON.stringify(Object.assign(r,r2)));
if(tag=='phone'){const r3=await p.evaluate(()=>{const g=__game,S=g.S,o={};g.doAct('close');
 const h=S.hunters[0];for(let i=0;i<20*30;i++)g.tick(.05);h.gold=1e7;S.bl.aca=5;S.it.bp=500;o.st0=h.st+'/'+(h.goal||'');
 // đang săn -> bấm nâng kỹ năng + bí pháp
 g.ev('sel=S.hunters[0]');const sk0=h.sk[0];g.doAct('skup','0');const B=g.ev('BP')[0][0],bp0=(h.bp&&h.bp[B])||0;g.doAct('bpup',B+':5');o.goal=h.st+'/'+h.goal;
 let t=0;for(;t<240&&!(h.sk[0]>sk0&&((h.bp&&h.bp[B])||0)>bp0);t+=.05)g.tick(.05);o.doneIn=Math.round(t);o.sk=[sk0,h.sk[0]];o.bp=[bp0,(h.bp&&h.bp[B])||0];
 // bí pháp đơn lẻ cũng về ngay
 for(let i=0;i<20*20;i++)g.tick(.05);h.st='hunt';h.path=[];g.doAct('bpup',B+':3');o.bpOnlyGoal=h.st+'/'+h.goal;return o});console.log('aca',JSON.stringify(r3))}
await p.close()}
console.log('ERR',errs);await b.close()})();
