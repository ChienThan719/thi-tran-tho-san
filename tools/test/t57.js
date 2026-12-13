// Roll chất lượng trong bảng chi tiết: ra tệ hơn thì chọn Giữ cũ / Lấy mới; ra bằng hoặc tốt hơn thì áp dụng ngay; từ Lò rèn cũng hỏi (env OUT)
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const O=process.env.OUT||'.';const errs=[];
for(const [vw,vh,tag] of [[390,844,'phone'],[1024,1366,'ipad']]){const p=await b.newPage({viewport:{width:vw,height:vh},deviceScaleFactor:2});p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{Storage.prototype.setItem=function(){}});
await p.goto('file://'+require('path').resolve(__dirname,'../../game/index.html'));await p.waitForTimeout(700);
const r=await p.evaluate(()=>{const g=__game,S=g.S,o={};S.gems=5000;g.doAct('sum','1');g.doAct('close');const h=S.hunters[0];
 const it=g.ev("makeItem({z:1,tier:2,slot:'arm'})");g.ev('(it=>{const o=it.q;it.v=Math.round(it.v*QL[3][1]/QL[o][1]);it.q=3})')(it);h.eq.arm=it;g.recalc(h);
 const mr=Math.random,force=q=>{Math.random=()=>q/5+.01};const mc=()=>document.getElementById('mc');
 g.doAct('card',h.id);g.doAct('slot','arm');g.ev('renderCard()');o.hasBox=!!mc().querySelector('[data-act=qrDet]');
 const v0=it.v,g0=S.gems;force(0);g.doAct('qrDet');Math.random=mr;g.ev('renderCard()');
 o.pending=g.ev('idQ&&idQ.q');o.unchanged=it.q==3&&it.v==v0;o.paid=g0-S.gems;o.choice=[...mc().querySelectorAll('.qrb [data-act]')].map(e=>e.dataset.act+':'+e.textContent).join('|');o.subRollLocked=mc().querySelector('[data-act=idroll]').disabled;
 window.__shot1=1;return o});
await p.waitForTimeout(200);await p.screenshot({path:O+'/qr_'+tag+'.png'});
const r2=await p.evaluate(()=>{const g=__game,S=g.S,o={},h=S.hunters[0],it=h.eq.arm,mr=Math.random,force=q=>{Math.random=()=>q/5+.01};
 g.doAct('qrKeep');o.kept=it.q==3&&g.ev('idQ')==null;
 force(4);g.doAct('qrDet');Math.random=mr;o.better=it.q==4&&g.ev('idQ')==null;g.ev("modH=''");g.ev('renderCard()');o.maxNoBtn=!document.querySelector('#mc [data-act=qrDet]');const gm=S.gems;g.doAct('qrDet');g.doAct('qrGo',''+it.id);o.maxNoRoll=gm==S.gems&&it.q==4;it.q=3;
 force(1);g.doAct('qrDet');Math.random=mr;const atk0=h.def;g.doAct('qrTake');o.took=it.q==1;
 g.doAct('idclose');o.closed=g.ev('mod')==null;
 // từ Lò rèn
 g.doAct('forge');force(0);g.doAct('qrGo',''+it.id);Math.random=mr;o.forgeAsk=g.ev('mod')=='idet'&&g.ev('idQ&&idQ.q')===0;g.doAct('idclose');o.backForge=g.ev('mod')=='forge'&&it.q==1&&g.ev('idQ')==null;
 return o});
console.log(tag,JSON.stringify(Object.assign(r,r2)));await p.close()}
console.log('ERR',errs);await b.close()})();
