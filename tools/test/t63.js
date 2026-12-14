// Sự kiện tuần luân phiên (Vàng ×2, Săn Báu ×2 rơi, Học Giả −50% phí kỹ năng, Rèn +10% cường hóa), banner HUD bấm xem thời gian còn lại (env OUT)
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const O=process.env.OUT||'.';const errs=[];
for(const [vw,vh,tag] of [[390,844,'phone'],[1024,1366,'ipad']]){const p=await b.newPage({viewport:{width:vw,height:vh},deviceScaleFactor:2});p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{Storage.prototype.setItem=function(){}});
await p.goto('file://'+require('path').resolve(__dirname,'../../game/index.html'));await p.waitForTimeout(700);
const r=await p.evaluate(()=>{const g=__game,o={};o.idx=g.ev('evI()');o.left=g.ev('evLeft()');
 // simulate each week by shifting Date.now
 const real=Date.now,base=real();const res=[];for(let w=0;w<4;w++){Date.now=()=>base+w*7*864e5;res.push([g.ev('evI()'),g.ev('evG()'),g.ev('evD()'),g.ev('skCost(3)'),g.ev('enCost({p:100,en:10}).rate')])}Date.now=real;o.weeks=res;
 o.allIdx=new Set(res.map(x=>x[0])).size;g.ev('hud()');o.banner=document.getElementById('evn').textContent;document.getElementById('evr').click();o.toast=(document.querySelector('#toast,.toast')||{}).textContent||'';return o});
console.log(tag,JSON.stringify(r));await p.waitForTimeout(200);await p.screenshot({path:O+'/ev_'+tag+'.png'});await p.close()}
console.log('ERR',errs);await b.close()})();
