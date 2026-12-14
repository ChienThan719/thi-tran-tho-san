// Thẻ thợ săn có Tổng buff (trang bị: chỉ số chính, dòng phụ cộng dồn, bộ, cường hóa; thị trấn), tab Thợ săn có tổng trang bị cả đội; buff thêm top 1–3 bảng vinh danh (env OUT)
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const O=process.env.OUT||'.';const errs=[];
for(const [vw,vh,tag] of [[390,844,'phone'],[1024,1366,'ipad']]){const p=await b.newPage({viewport:{width:vw,height:vh},deviceScaleFactor:2});p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{Storage.prototype.setItem=function(){}});
await p.goto('file://'+require('path').resolve(__dirname,'../../game/index.html'));await p.waitForTimeout(800);
const r=await p.evaluate(()=>{const g=__game,S=g.S,o={};S.gems=999;S.hall=5;g.doAct('sum','10');g.doAct('close');const h=S.hunters[0];
 const mk=(slot,subs,en)=>{const it=g.ev('makeItem')({z:0,tier:2,slot,cls:h.cls});it.subs=subs;it.en=en||0;return it};
 h.eq={wpn:mk('wpn',[['atk',10],['crit',5]],3),arm:mk('arm',[['atk',5],['hp',8]],2)};g.recalc(h);
 g.doAct('card',h.id);const t=(document.querySelector('#mc .hbf')||{}).textContent||'';o.hbf=t;o.hasAtkSum=/ATK \+\d+% /.test(t+' ')||/ATK \+[\d,]+%/.test(t);o.en=/Tổng cường hóa \+5/.test(t);o.town=/Thị trấn:/.test(t);g.doAct('cclose');
 g.openTab('hunters',1);g.ev("tabH=''");g.ev('renderTab()');o.teamEq=/Trang bị cả đội: 2 món · tổng cường hóa \+5/.test(document.querySelector('#tab .bfc').textContent);
 S.hunters.forEach((x,i)=>{x.lv=100;x.aw=5;x.cg=(i+1)*1000;x.kills=(i+1)*10});g.ev('hofCalc()');const H=g.ev('HOF'),TI=g.ev('TIERS'),tf=g.ev('tierOf'),B=[[0,0],[.5,0],[1,0],[1.5,0],[2,1],[3,2]];
 const base=H.L.reduce((s,x)=>{const b=B[TI.indexOf(tf(x))];return[s[0]+b[0],s[1]+b[1]]},[0,0]);o.topG=+(H.g-base[0]).toFixed(2);o.topD=+(H.d-base[1]).toFixed(2);
 g.doAct('card',h.id);return o});
await p.waitForTimeout(300);await p.screenshot({path:O+'/hbf_'+tag+'.png'});
console.log(tag,JSON.stringify(r));await p.close()}
console.log('ERR',errs);await b.close()})();
