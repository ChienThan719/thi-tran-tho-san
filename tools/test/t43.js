// Cân bằng Nâng cấp/Tiềm ẩn: thu nhập Đá Nâng Cấp, Đá Hy Vọng, Nước Mắt, vàng, đá quý mỗi giờ ngoài bãi (env D=thế giới, MIN=phút, GT=bậc đồ, N=số thợ săn)
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:800,height:600}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{let s=4242;Math.random=()=>(s=(s*16807)%2147483647)/2147483647;Storage.prototype.setItem=function(){}});
const C={D:+(process.env.D||7),GT:+(process.env.GT||4),N:+(process.env.N||12)};
await p.goto('file://'+require('path').resolve(__dirname,'../../game/index.html'));await p.waitForTimeout(600);
await p.evaluate(C=>{const g=__game,S=g.S;S.D=C.D;S.maxD=C.D;S.hall=10;S.gems=99999;S.gold=1e9;for(let i=0;i<C.N;i++)g.doAct('sum','1');g.doAct('close');
 const mk=(slot,cls)=>{S.forge=[{z:2,tier:C.GT,slot,cls,t:0.01}];g.tick(0.05);return S.inv.pop()};
 S.hunters.forEach(h=>{h.aw=5;h.lv=100;h.eq={};for(const s of['wpn','arm','pant','glv','nek','ring'])h.eq[s]=mk(s,h.cls);h.sk=[10,10,10];g.recalc(h);h.hp=h.mx.hp});
 window.__k=[0,0,0,0];window.__ok=g.ev('kill');g.ev('kill=function(h,m){if(!m.dg&&!m.sg&&!m.bmn)window.__k[m.type]++;return window.__ok(h,m)}');
 S.gems=0;S.gold=0;for(const k in S.it)S.it[k]=0;window.__g0=S.hunters.reduce((a,h)=>a+h.gold,0)},C);
const MIN=+(process.env.MIN||30);
for(let s=0;s<MIN;s++)await p.evaluate(()=>{const g=__game;for(let i=0;i<1200;i++)g.tick(.05)});
const r=await p.evaluate(MIN=>{const S=__game.S,f=60/MIN;return{per_hour:{ups:+((S.it.ups||0)*f).toFixed(1),hop:+((S.it.hop||0)*f).toFixed(1),vtr:+((S.it.vtr||0)*f).toFixed(1),gems:Math.round(S.gems*f),townGold:Math.round(S.gold*f),hunterGold:Math.round((S.hunters.reduce((a,h)=>a+h.gold,0)-window.__g0)*f),kills:window.__k.map(x=>Math.round(x*f))},D:S.D,bs:S.bs&&S.bs.st}},MIN);
console.log(JSON.stringify(r));console.log('ERR',errs);await b.close()})();
