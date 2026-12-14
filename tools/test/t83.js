// Cây thị trấn (Danh vọng 🏅): 9 nút / 3 nhánh, cấp n tốn n×5 🏅, nút sau mở khi nút trước cấp 3; hiệu ứng vàng, giá nâng công trình, thuế, công, thủ, kinh nghiệm, hồi thể lực, hao no đủ/tâm trạng, ô Phòng chờ; nguồn 🏅 từ Bảng tin, chuyện dân làng, rương boss, Chúa Ngục (env OUT)
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const O=process.env.OUT||'.';const errs=[];
for(const [vw,vh,tag] of [[390,844,'phone'],[1024,1366,'ipad']]){const p=await b.newPage({viewport:{width:vw,height:vh},deviceScaleFactor:2});p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{Storage.prototype.setItem=function(){}});
await p.goto('file://'+require('path').resolve(__dirname,'../../game/index.html'));await p.waitForTimeout(800);
const r=await p.evaluate(()=>{const g=__game,S=g.S,o={},E=s=>g.ev(s);S.gems=999;S.hall=5;g.doAct('sum','10');g.doAct('close');
 // nguồn
 S.dv=0;S.vq=null;const V=E('vqEnsure')();V.q[0]={k:'hunt',z:0,mi:0,v:2,c:99,n:5,sc:2,g:1,gm:1};V.st={2:2};E('vqDone')(0);o.dvVq=S.dv;
 S.it.wbc1=3;E('wbOpen')('wbc1',3);o.dvWb=S.dv-o.dvVq;const d0=S.dv;E('dgDrop')({dk:'b',x:0,y:0},1);o.dvDg=S.dv-d0;
 // mở khóa / giá
 S.dv=1000;S.tg={};o.lock=E('tgOk')('u');g.doAct('tgup','u');o.uBlocked=E('tgL')('u');const dv0=S.dv;for(let i=0;i<3;i++)g.doAct('tgup','g');o.cost3=dv0-S.dv;o.uOpen=E('tgOk')('u');
 // hiệu ứng
 const base=E('hofGm')();g.doAct('tgup','g');g.doAct('tgup','g');o.gold=+(E('hofGm')()/base*1.06).toFixed(3);o.gMax=E('tgL')('g');g.doAct('tgup','g');o.gCap=E('tgL')('g');
 const ac0=E('acC')(1),hc0=E('hallCost')();S.tg.u=5;o.acC=+(E('acC')(1)/ac0).toFixed(2);o.hall=+(E('hallCost')()/hc0).toFixed(2);
 const h=S.hunters[0];g.recalc(h);const a0=h.atk,df0=h.def;S.tg.a=5;S.tg.d=5;g.recalc(h);o.atk=+(h.atk/a0).toFixed(2);o.def=+(h.def/df0).toFixed(2);
 h.lv=50;h.xp=0;const x0=h.xp;S.tg.x=0;h.lv=50;h.xp=0;E('gainXp')(h,10);const dA=h.xp-x0;S.tg.x=5;const x1=h.xp;E('gainXp')(h,10);o.xp=+((h.xp-x1)/dA).toFixed(2);
 h.sta=0;const t0=E('svcT')(h,'inn');S.tg.s=5;o.inn=+(t0/E('svcT')(h,'inn')).toFixed(2);
 const s0=E('drn')(h,'satD'),m0=E('drn')(h,'moodD'),st0=E('drn')(h,'staD');S.tg.n=5;o.sat=+(E('drn')(h,'satD')/s0).toFixed(2);o.mood=+(E('drn')(h,'moodD')/m0).toFixed(2);o.sta=E('drn')(h,'staD')==st0;
 S.tg.r=3;o.rmax=E('rmax')();S.tg.t=5;o.tax=E('tgV')('t');
 S.tg={g:5,u:3,t:1,a:2};S.dv=37;return o});
await p.evaluate(()=>__game.openTab('tree'));await p.waitForTimeout(400);
const ui=await p.evaluate(()=>{const t=document.body.innerText;return{t:t.includes('Cây thị trấn')&&t.includes('Ô Phòng chờ')&&t.includes('🏅 37'),btn:document.querySelectorAll('[data-act=tgup]').length}});
await p.screenshot({path:O+'/t83_'+tag+'.png'});
console.log(tag,JSON.stringify({...r,...ui}));
const bad=[];if(r.dvVq!=6||r.dvWb!=3||r.dvDg!=2)bad.push('src');if(r.lock||r.uBlocked||r.cost3!=30||!r.uOpen)bad.push('lock');if(r.gold!=1.1||r.gCap!=5)bad.push('gold');if(r.acC!=.8||r.hall!=.8)bad.push('cost');
if(Math.abs(r.atk-1.05)>.011||Math.abs(r.def-1.05)>.011)bad.push('ad');if(Math.abs(r.xp-1.15)>.02)bad.push('xp');if(r.inn!=1.25)bad.push('inn');if(r.sat!=.85||r.mood!=.85||!r.sta)bad.push('drn');if(r.rmax!=53||r.tax!=.15)bad.push('rt');if(!ui.t||ui.btn!=9)bad.push('ui');
if(bad.length)console.log('ERR ['+bad.join(',')+']');await p.close()}
if(errs.length)console.log('Error',errs);await b.close()})();
