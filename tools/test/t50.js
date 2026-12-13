// Tối ưu đồ họa: không còn shadowBlur mỗi khung, Tiết kiệm pin 30 FPS, cộng tiền vắng mặt khi quay lại tab, ảnh nền khu xa bị giải phóng
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{Storage.prototype.setItem=function(){};let n=0;const d=Object.getOwnPropertyDescriptor(CanvasRenderingContext2D.prototype,'shadowBlur');Object.defineProperty(CanvasRenderingContext2D.prototype,'shadowBlur',{set(v){if(v>0&&this.canvas&&this.canvas.id!=='')window.__sb=(window.__sb||0)+1;if(v>0&&this.canvas===document.querySelector('canvas'))window.__sbMain=(window.__sbMain||0)+1;d.set.call(this,v)},get(){return d.get.call(this)}})});
await p.goto('file://'+require('path').resolve(__dirname,'../../game/index.html'));await p.waitForTimeout(800);
const o={};
await p.evaluate(()=>{const g=__game,S=g.S;S.D=21;S.maxD=21;S.gems=99999;for(let i=0;i<8;i++)g.doAct('sum','1');g.doAct('close');const mk=(slot,cls)=>{S.forge=[{z:2,tier:5,slot,cls,t:0.01}];g.tick(0.05);const it=S.inv.pop();it.en=12;it.q=4;return it};S.hunters.forEach(h=>{for(const s of['wpn','arm','pant','glv','nek','ring'])h.eq[s]=mk(s,h.cls);g.recalc(h)});for(let i=0;i<20*60;i++)g.tick(.05)});
await p.waitForTimeout(1500);o.shadowOnMain=await p.evaluate(()=>window.__sbMain||0);
// FPS
const fps=async()=>p.evaluate(()=>new Promise(r=>{let n=0;const t0=performance.now();const L=()=>{n++;if(performance.now()-t0<2000)requestAnimationFrame(L);else r(n)};requestAnimationFrame(L)}));
const cnt=async()=>p.evaluate(()=>new Promise(r=>{const f0=__game.ev('drawMM');let n=0;__game.ev('window.__dm0=drawMM;drawMM=function(){window.__dmc=(window.__dmc||0)+1;return window.__dm0()}');window.__dmc=0;setTimeout(()=>{__game.ev('drawMM=window.__dm0');r(window.__dmc/2)},2000)}));
o.drawsPerSec60=await cnt();await p.evaluate(()=>__game.doAct('lowfps'));o.lowFps=await p.evaluate(()=>__game.S.lowFps);o.drawsPerSec30=await cnt();await p.evaluate(()=>__game.doAct('lowfps'));
// vắng mặt khi quay lại tab
o.away=await p.evaluate(()=>{const S=__game.S;S.rate=600;const g0=S.gold;const now=Date.now;Object.defineProperty(document,'hidden',{configurable:true,get:()=>true});dispatchEvent(new Event('visibilitychange'));Date.now=()=>now()+600e3;Object.defineProperty(document,'hidden',{configurable:true,get:()=>false});dispatchEvent(new Event('visibilitychange'));Date.now=now;return{gain:S.gold-g0,expect:Math.round(600/60*600*.5)}});
// ảnh nền: đi qua đủ 5 khu
o.bg=await p.evaluate(async()=>{const g=__game;for(const s of[0,1,2,3,4]){g.setScene(s,1);await new Promise(r=>setTimeout(r,250))}const n1=Object.keys(g.ev('bgs')).length;g.ev('for(const K in bgU)bgU[K]-=40000;draw.ev=0');await new Promise(r=>setTimeout(r,300));return{after5:n1,afterIdle:Object.keys(g.ev('bgs')).length}});
console.log(JSON.stringify(o));console.log('ERR',errs);await b.close()})();
