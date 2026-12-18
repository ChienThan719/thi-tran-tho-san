// Đợt CE: hiệu ứng kỹ năng pixel từ pixelfx (game/fxart.js) — ảnh ghép nạp được, mọi khóa FXM có khung, vẽ bằng ảnh ghép, Giảm hiệu ứng vẫn tắt, nổ thiên thạch cũ bỏ, hiệu ứng chưa đổi vẫn vẽ như cũ
const{chromium}=require('playwright');const O=process.env.OUT||'.';let errs=0;const bad=(c,m)=>{if(!c){errs++;console.log('LỖI',m)}};
(async()=>{const b=await chromium.launch();for(const[vw,vh,tag]of[[390,844,'phone'],[1024,1366,'ipad']]){const p=await b.newPage({viewport:{width:vw,height:vh}});p.on('pageerror',e=>{errs++;console.log('pageerror',e.message)});
await p.addInitScript(()=>{Storage.prototype.setItem=function(){}});await p.goto('file://'+require('path').resolve(__dirname,'../../game/index.html'));await p.waitForTimeout(700);const E=(f,a)=>p.evaluate(f,a),W=t=>p.waitForTimeout(t);
await E(()=>__game.ev('fxI()'));await p.waitForFunction(()=>!!__game.ev('fxI()'),null,{timeout:8000});
const a=await E(()=>{const g=__game,ev=g.ev,M=ev('FXM'),F=FXA.f,im=ev('fxI()');const miss=Object.values(M).map(m=>m[0]).filter(k=>!F[k]);const out=Object.entries(F).filter(([k,f])=>f[0]+f[5]*f[2]>im.naturalWidth||f[1]+Math.ceil(f[4]/f[5])*f[3]>im.naturalHeight).map(x=>x[0]);return{miss,out,w:im.naturalWidth,h:im.naturalHeight,n:Object.keys(M).length}});
bad(!a.miss.length&&!a.out.length&&a.n>=11,'ảnh ghép hiệu ứng sai '+JSON.stringify(a));bad(a.w*a.h*4<=16e6,'ảnh ghép quá lớn '+a.w+'x'+a.h);
// vẽ: đếm lần dán từ ảnh ghép
const c=await E(()=>{const g=__game,ev=g.ev,S=g.S;S.seaOff=true;g.doAct('close');ev("window.__n=0;window.__dI=ctx.drawImage;ctx.drawImage=function(im,...a){if(im===fxIm)__n++;return __dI.call(this,im,...a)}");
 const K=Object.keys(ev('FXM')),run=(keys,f)=>{ev('sfx.length=0');for(const k of keys){const o={k,x:900,y:600,tx:1000,ty:600,d:1,r:80,f:1};ev('sfxA')(o);o.sc=1;o.t=o.d*(f||.4)}window.__n=0;ev('drawSfx')(1,0);return window.__n};
 const all=run(K),one={};for(const k of K)one[k]=run([k]);S.rm=1;const rmK=K.filter(k=>ev('RMK').has(k)),rm=run(rmK);S.rm=0;const rain=run(['rain']),boom=(()=>{ev('sfx.length=0');const o={k:'boom',x:900,y:600,d:.5,r:85};ev('sfxA')(o);o.sc=1;o.t=.2;return ev('sfx').length})();
 const m={k:'meteor',x:900,y:600,d:.55};ev('sfxA')(m);ev('ctx.drawImage=__dI');return{all,one,rm,rmn:rmK.length,rain,md:m.d}});
bad(Object.values(c.one).every(n=>n>=1),'có hiệu ứng không vẽ bằng ảnh ghép '+JSON.stringify(c.one));bad(c.rmn==0||c.rm==0,'Giảm hiệu ứng vẫn vẽ '+c.rm);bad(c.rain==0,'mưa tên phải vẽ như cũ '+c.rain);bad(c.md==1.3,'thiên thạch phải kéo dài 1,3 giây '+c.md);
// ảnh trong trận: thợ săn + vài hiệu ứng
await E(()=>{const g=__game,S=g.S,ev=g.ev;S.gems=99;g.doAct('sum','1');g.doAct('close');const h=S.hunters[0];h.jn=false;h.st='wait';h.path=[];h.t=1e9;h.sc=1;h.x=900;h.y=600;h.face=1;g.setScene(1,1);ev('fly=null');ev('follow=__game.S.hunters[0]');S.dayT=500});await W(1500);
await E(()=>{const g=__game,ev=g.ev,c=g.cam();c.z=2.2;ev('sfx.length=0');for(const[k,x,y,f]of[['ward',900,600,.4],['slash',960,600,.35],['meteor',1010,640,.45]]){const o={k,x,y,tx:x,ty:y,d:1,r:80,f:1};ev('sfxA')(o);o.sc=1;o.d=30;o.t=30*f}});await W(250);await p.screenshot({path:`${O}/t115_${tag}.png`});
await p.close()}await b.close();console.log('errs',errs);process.exit(errs?1:0)})();
