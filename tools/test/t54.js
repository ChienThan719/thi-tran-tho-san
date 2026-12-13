// Bảng chi tiết trang bị (nền tối): số La Mã Thần trên icon, khoảng [min~max], khóa dòng + roll giá trị bằng Đá quý (env OUT)
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const O=process.env.OUT||'.';const errs=[];
for(const [vw,vh,tag] of [[390,844,'phone'],[1024,1366,'ipad']]){const p=await b.newPage({viewport:{width:vw,height:vh},deviceScaleFactor:2});p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{let s=11;Math.random=()=>(s=(s*16807)%2147483647)/2147483647;Storage.prototype.setItem=function(){}});
await p.goto('file://'+require('path').resolve(__dirname,'../../game/index.html'));await p.waitForTimeout(700);
const r=await p.evaluate(()=>{const g=__game,S=g.S,o={};S.gems=5000;g.doAct('sum','1');g.doAct('close');const h=S.hunters[0];
 const it=g.ev("makeItem({z:2,tier:5,slot:'wpn',cls:S.hunters[0].cls})");it.en=20;it.th=3;it.q=4;h.eq.wpn=it;g.recalc(h);
 const inv=g.ev("makeItem({z:1,tier:2,slot:'ring'})");S.inv.push(inv);
 g.doAct('card',h.id);g.ev('renderCard()');const mc=()=>document.getElementById('mc');
 g.doAct('slot','wpn');const m=mc();o.dark=m.classList.contains('dk');o.thn=(m.querySelector('.idtop .thn')||{}).textContent;o.rows=m.querySelectorAll('.idr.sb').length;o.rg=[...m.querySelectorAll('.idr.sb')].map(e=>e.textContent.replace(/\s+/g,' ').trim());
 o.btns=[...m.querySelectorAll('.idbt button')].map(e=>e.dataset.act).join(',');
 const before=it.subs.map(s=>s.slice());const base=10*6;o.cost0=+m.querySelector('[data-act=idroll]').textContent.replace(/\D/g,'');
 g.doAct('idlk','0');o.cost1=+mc().querySelector('[data-act=idroll]').textContent.replace(/\D/g,'');
 const g0=S.gems,atk0=h.atk;g.doAct('idroll');o.paid=g0-S.gems;o.lockedKept=JSON.stringify(it.subs[0])==JSON.stringify(before[0]);o.typesKept=it.subs.map(s=>s[0]).join()==before.map(s=>s[0]).join();
 const f=1;o.inRange=it.subs.every(([a,v])=>{const s=g.ev('SB')[a];return !s||v>=Math.round(s[1])&&v<=Math.round(s[2])});o.flash=mc().querySelectorAll('.idr.fl').length;
 for(let i=1;i<it.subs.length;i++)g.doAct('idlk',''+i);o.lockedN=g.ev('idLk.length');o.subsN=it.subs.length;
 g.doAct('idswap','wpn');o.back=g.ev('card')==h.id&&g.ev('ctab')=='eq'&&g.ev('mod')==null;
 // từ kho
 g.doAct('idet',inv.id);g.ev('renderCard()');o.invBtns=[...mc().querySelectorAll('.idbt button')].map(e=>e.dataset.act).join(',');o.invRg=mc().querySelector('.idr.sb .rg').textContent;
 g.doAct('ds',''+inv.id);g.doAct('ds',''+inv.id);g.ev('renderCard()');o.afterDs=g.ev('mod')+'/'+g.ev('card');
 // mở lại để chụp
 g.doAct('idet',it.id);g.doAct('idlk','1');g.ev('renderCard()');
 // icon trong danh sách có số La Mã
 return o});
await p.waitForTimeout(400);await p.screenshot({path:O+'/idet_'+tag+'.png'});console.log(tag,JSON.stringify(r));await p.close()}
console.log('ERR',errs);await b.close()})();
