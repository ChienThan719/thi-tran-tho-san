// Cân bằng nghề 3: 15 thợ săn (mỗi nhánh 1, cùng đồ) đánh boss bất tử; sát thương mỗi người lên boss/giây so với khi không có nghề 3 (env SEC, J3L, W)
const {chromium}=require('playwright');
const run=async J3=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:800,height:600}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(`window.__SEED=${+(process.env.SEED||4242)}`);await p.addInitScript(()=>{let s=window.__SEED||4242;Math.random=()=>(s=(s*16807)%2147483647)/2147483647;Storage.prototype.setItem=function(){}});
await p.goto('file://'+require('path').resolve(__dirname,'../../game/index.html'));await p.waitForTimeout(600);
const r=await p.evaluate(([J3,L,W,SEC])=>{const g=__game,S=g.S;S.D=W+1;S.maxD=W+1;S.hall=10;S.gems=99999;S.gold=1e12;for(let i=0;i<15;i++)g.doAct('sum','1');g.doAct('close');
 const mk=(slot,cls)=>{S.forge=[{z:2,tier:5,slot,cls,t:0.01}];g.tick(0.05);const it=S.inv.pop();it.en=10;it.q=4;return it};
 const CL=['war','arc','mag','kni','ass'];S.hunters.forEach((h,i)=>{h.cls=CL[i%5];h.aw=5;h.lv=100;h.eq={};for(const s of['wpn','arm','pant','glv','nek','ring'])h.eq[s]=mk(s,h.cls);h.sk=[10,10,10];h.j2=null;h.j3=J3?Math.floor(i/5):null;h.j3l=L;g.recalc(h);h.hp=h.mx.hp});
 for(let i=0;i<20*90;i++)g.tick(.05);g.doAct('bcall');let B=null,t=0,d=0;
 for(let i=0;i<20*400&&t<SEC;i++){for(const h of S.hunters){h.hp=h.mx.hp;h.sat=h.mx.sat;h.mood=h.mx.mood;h.sta=h.mx.sta}g.tick(.05);B=B||g.mons.find(m=>m.type==3);if(B){if(B.hp<B.mhp*.6)B.hp=B.mhp*.95;if(Object.keys(B.dm).length)t+=.05}}
 d=S.hunters.filter(h=>h.dead).length;const o={};S.hunters.forEach((h,i)=>{o[h.cls+(J3?Math.floor(i/5):'')+'#'+i]=Math.round((B&&B.dm[h.id]||0)/SEC)});return{o,t:Math.round(t),dead:window.__d||d}},[J3,+(process.env.J3L||30),+(process.env.W||5),+(process.env.SEC||120)]);
if(errs.length)console.log('ERR',errs);await b.close();return r};
(async()=>{const [a,b0]=await Promise.all([run(1),run(0)]);const ks=Object.keys(a.o),k0=Object.keys(b0.o);const out={};
 ks.forEach((k,i)=>{out[k.split('#')[0]]=+(a.o[k]/Math.max(1,b0.o[k0[i]])).toFixed(2)});
 console.log(JSON.stringify({ratio:out,j3:a.o,base:b0.o,t:[a.t,b0.t]}))})();
