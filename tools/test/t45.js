// Đội mạnh nhất (đồ 5★ +10, Nghi thức, nghề 2 cấp 30, 15 thợ săn) ngoài bãi ở bậc cao: quái hạ/phút, số lần chết (env W=bậc, MIN=phút, RT=nghi thức, EN=cường hóa)
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:800,height:600}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{let s=4242;Math.random=()=>(s=(s*16807)%2147483647)/2147483647;Storage.prototype.setItem=function(){}});
const C={W:+(process.env.W||30),RT:process.env.RT==null?1:+process.env.RT,EN:+(process.env.EN||10)};
await p.goto('file://'+require('path').resolve(__dirname,'../../game/index.html'));await p.waitForTimeout(600);
await p.evaluate(C=>{const g=__game,S=g.S;S.D=C.W+1;S.maxD=C.W+1;S.hall=10;S.gems=99999;S.gold=1e12;for(let i=0;i<15;i++)g.doAct('sum','1');g.doAct('close');
 const mk=(slot,cls)=>{S.forge=[{z:2,tier:5,slot,cls,t:0.01}];g.tick(0.05);const it=S.inv.pop();it.en=C.EN;it.q=4;it.rt=C.RT<0?null:C.RT;return it};
 const CL=['war','arc','mag','kni','ass'];S.hunters.forEach((h,i)=>{h.cls=CL[i%5];h.aw=5;h.lv=100;h.eq={};for(const s of['wpn','arm','pant','glv','nek','ring'])h.eq[s]=mk(s,h.cls);h.sk=[10,10,10];h.j2=i%3;h.j2l=30;g.recalc(h);h.hp=h.mx.hp});
 window.__k=0;window.__ok=g.ev('kill');g.ev('kill=function(h,m){if(!m.dg&&!m.sg)window.__k++;return window.__ok(h,m)}');window.__d=0;window.__dd=g.ev('die');g.ev('die=(h,m)=>{window.__d++;return window.__dd(h,m)}')},C);
const MIN=+(process.env.MIN||8);
for(let s=0;s<MIN;s++)await p.evaluate(()=>{const g=__game;for(let i=0;i<1200;i++)g.tick(.05)});
console.log(JSON.stringify(await p.evaluate(([C,MIN])=>({W:C.W,killsPerMin:Math.round(window.__k/MIN),deaths:window.__d,mul:Math.round(__game.ev('dm()'))}),[C,MIN])));
if(errs.length)console.log('ERR',errs);await b.close()})();
