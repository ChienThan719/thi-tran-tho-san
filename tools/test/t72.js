// Bảng vinh danh cập nhật mỗi giờ: xếp hạng giữ nguyên trong giờ, sau 1 giờ mới đổi; hiện thời gian tới lần cập nhật
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{Storage.prototype.setItem=function(){}});
await p.goto('file://'+require('path').resolve(__dirname,'../../game/index.html'));await p.waitForTimeout(800);
const r=await p.evaluate(()=>{const g=__game,S=g.S,o={};S.gems=999;S.hall=5;g.doAct('sum','10');g.doAct('close');
 S.hunters.forEach((x,i)=>{x.lv=100;x.aw=5;x.cg=(i+1)*1000;x.kills=(i+1)*10});g.ev('hofCalc()');const top0=g.ev('HOF').L[0].id;
 const low=S.hunters[0];low.kills=1e6;low.cg=1e9;g.ev('hofT=0');g.ev('hofTick(1)');o.sameWithinHour=g.ev('HOF').L[0].id==top0;
 const real=Date.now;Date.now=()=>real()+3600e3+1000;g.ev('hofT=0');g.ev('hofTick(1)');o.changedAfterHour=g.ev('HOF').L[0].id==low.id;Date.now=real;
 g.openTab('hall',1);g.ev("tabH=''");g.ev('renderTab()');o.label=/Cập nhật mỗi giờ · lần tới sau \d+:\d\d/.test(document.getElementById('tab').textContent);
 o.saved=!!(S.hof&&S.hof.ids&&S.hof.ids.length);return o});
console.log(JSON.stringify(r));if(!r.sameWithinHour||!r.changedAfterHour||!r.label||!r.saved)console.log('Error hof hourly');
console.log('ERR',errs);await b.close()})();
