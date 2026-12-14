// Tự học kỹ năng (thấp nhất trước, hòa thì 2→1→3, còn đủ tiền hồi sinh, bật/tắt), mưa (30% số ngày, 3 phút, đánh chậm 10%, trượt +5%), Bảng vinh danh top 10 theo % cống hiến (vàng + quái), thưởng cố định theo bậc, Tổng buff ở tab Thợ săn (env OUT)
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const O=process.env.OUT||'.';const errs=[];
for(const [vw,vh,tag] of [[390,844,'phone'],[1024,1366,'ipad']]){const p=await b.newPage({viewport:{width:vw,height:vh},deviceScaleFactor:2});p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{Storage.prototype.setItem=function(){}});
await p.goto('file://'+require('path').resolve(__dirname,'../../game/index.html'));await p.waitForTimeout(800);
const r=await p.evaluate(()=>{const g=__game,S=g.S,o={};S.gems=999;S.hall=5;g.doAct('sum','10');g.doAct('close');S.bl.aca=5;const h=S.hunters[0];
 h.sk=[2,2,2];h.lv=10;h.aw=0;h.gold=1e6;h.req=null;h.buy=null;o.pick1=g.ev('autoSk(__game.S.hunters[0])')&&h.req;h.req=null;h.sk=[1,3,1];o.pick2=(g.ev('autoSk(__game.S.hunters[0])'),h.req);h.req=null;h.sk=[3,3,1];o.pick3=(g.ev('autoSk(__game.S.hunters[0])'),h.req);
 h.req=null;h.sk=[1,1,1];h.gold=g.ev('skCost(2)')+g.ev('revCost(__game.S.hunters[0])')-1;o.poor=g.ev('autoSk(__game.S.hunters[0])');S.askF=false;h.gold=1e6;o.off=g.ev('autoSk(__game.S.hunters[0])');S.askF=true;h.req=null;
 // rain days ratio
 let rd=0;for(let d=0;d<1000;d++){S.dayT=d*1200;const w=g.ev('wxDay()');if(w&&w.k=='rain')rd++}o.rainPct=rd/10;
 let found=-1;for(let d=0;d<80&&found<0;d++){S.dayT=d*1200;const w=g.ev('wxDay()');if(w&&w.k=='rain')found=d*1200+w.s+10}S.dayT=found;o.rain=g.ev('isRain()');const x=S.hunters[1];x.sc=1;x.dg=false;const a1=g.ev('aspdE(__game.S.hunters[1])');S.dayT=found+200;o.rainEnd=g.ev('isRain()');const a0=g.ev('aspdE(__game.S.hunters[1])');o.aspdRatio=+(a1/a0).toFixed(3);S.dayT=found;
 // hall of fame
 S.hunters.forEach((h,i)=>{h.lv=100;h.aw=5;h.cg=(i+1)*1000;h.kills=(i+1)*10});g.ev('hofCalc()');const H=g.ev('HOF');o.hofN=H.L.length;o.hofTop=H.L[0]===S.hunters[S.hunters.length-1];o.pctSum=Math.round(Object.values(H.pct).reduce((a,b)=>a+b,0));
 const exp=H.L.reduce((s,h)=>s+[0,.5,1,1.5,2,3][g.ev('TIERS').indexOf(g.ev('tierOf')(h))],0);o.gOk=Math.abs(H.g-exp)<1e-9;
 g.openTab('hall',1);g.ev("tabH=''");g.ev('renderTab()');o.hofRows=document.querySelectorAll('#tab .hofr').length;
 g.openTab('hunters',1);g.ev("tabH=''");g.ev('renderTab()');o.buff=!!document.querySelector('#tab .bfc')&&/Mưa/.test(document.querySelector('#tab .bfc').textContent);
 g.doAct('card',S.hunters[0].id);o.cardCg=/Cống hiến: /.test(document.getElementById('mc').textContent);g.doAct('cclose');
 g.ev('hud()');o.hud=document.getElementById('dnn').textContent;return o});
await p.waitForTimeout(300);await p.screenshot({path:O+'/rain_'+tag+'.png'});
await p.evaluate(()=>{const g=__game;g.openTab('hall',1);g.ev("tabH=''");g.ev('renderTab()');const e=document.querySelector('#tab .hof');if(e)e.scrollIntoView()});await p.waitForTimeout(300);await p.screenshot({path:O+'/hof_'+tag+'.png'});
console.log(tag,JSON.stringify(r));await p.close()}
console.log('ERR',errs);await b.close()})();
