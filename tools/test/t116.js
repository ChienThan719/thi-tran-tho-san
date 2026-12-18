// Đợt CF: hiệu ứng diện rộng vẽ tay kiểu pixel (bộ đệm thấp pxDo, phóng to không làm mịn) — mây độc/nện đất/Du Ca thôi dùng pixelfx, lốc băng vẽ thêm nền băng, vòng ring qua bộ đệm, Long Viêm xiên và 0,8 giây
const{chromium}=require('playwright');const O=process.env.OUT||'.';let errs=0;const bad=(c,m)=>{if(!c){errs++;console.log('LỖI',m)}};
(async()=>{const b=await chromium.launch();for(const[vw,vh,tag]of[[390,844,'phone'],[1024,1366,'ipad']]){const p=await b.newPage({viewport:{width:vw,height:vh}});p.on('pageerror',e=>{errs++;console.log('pageerror',e.message)});
await p.addInitScript(()=>{Storage.prototype.setItem=function(){}});await p.goto('file://'+require('path').resolve(__dirname,'../../game/index.html'));await p.waitForTimeout(700);const E=(f,a)=>p.evaluate(f,a),W=t=>p.waitForTimeout(t);
await E(()=>__game.ev('fxI()'));await p.waitForFunction(()=>!!__game.ev('fxI()'),null,{timeout:8000});
const a=await E(()=>{const M=__game.ev('FXM');return{m:['gas','quake','notes'].filter(k=>M[k]),f:['poison','quake','heal'].filter(k=>FXA.f[k]),st:M.storm&&M.storm[2]}});
bad(!a.m.length&&!a.f.length,'mây độc/nện đất/Du Ca còn dùng pixelfx '+JSON.stringify(a));bad(a.st==1,'lốc băng phải vẽ thêm nền băng');
const c=await E(()=>{const g=__game,ev=g.ev,S=g.S;S.seaOff=true;g.doAct('close');ev("window.__px=0;window.__fx=0;window.__sm=[];window.__dI=ctx.drawImage;ctx.drawImage=function(im,...a){if(im===pxC){__px++;__sm.push(this.imageSmoothingEnabled)}if(im===fxIm)__fx++;return __dI.call(this,im,...a)}");
 const run=k=>{ev('sfx.length=0');const o={k,x:900,y:600,tx:1000,ty:600,d:1,r:80,f:1};ev('sfxA')(o);o.sc=1;o.t=o.d*.4;window.__px=window.__fx=0;ev('drawSfx')(1,0);return[window.__px,window.__fx]};
 const one={};for(const k of['gas','quake','notes','rain','shout','bird','storm','coil','ward'])one[k]=run(k);
 S.rm=1;const rm=['gas','quake','rain'].filter(k=>ev('RMK').has(k)).map(k=>run(k)[0]).reduce((x,y)=>x+y,0);S.rm=0;
 ev('rings.length=0');ev('ring')(900,600,150,'#ff9a5a');window.__px=0;ev('CS=1');const r0=ev('rings')[0];r0.sc=1;r0.t=.3;
 const sm=window.__sm.every(x=>x===false);ev('ctx.drawImage=__dI');
 // Long Viêm: góc xoay khi mục tiêu ngay dưới chân / dưới chân bên trái
 ev("window.__rt=[];window.__rot=ctx.rotate;ctx.rotate=function(r){__rt.push(r);return __rot.call(this,r)}");const ang=[];for(const[tx,ty]of[[905,800],[895,800],[1000,520]]){ev('sfx.length=0');const o={k:'breath',x:900,y:520,tx,ty,d:.45};ev('sfxA')(o);o.sc=1;o.t=.2;window.__rt=[];ev('drawSfx')(1,0);ang.push(window.__rt[0])}ev('ctx.rotate=__rot');
 const bd=(()=>{const o={k:'breath',x:0,y:0,d:.45};ev('sfxA')(o);return o.d})();return{one,rm,sm,ang,bd}});
for(const k of['gas','quake','notes','rain','shout','bird'])bad(c.one[k][0]>=1&&c.one[k][1]==0,k+' phải vẽ kiểu pixel, không dùng pixelfx '+c.one[k]);
bad(c.one.storm[0]>=1&&c.one.storm[1]>=1,'lốc băng: nền băng + pixelfx '+c.one.storm);bad(c.one.coil[0]>=1&&c.one.coil[1]>=1,'xích hút máu: pixel + pixelfx '+c.one.coil);bad(c.one.ward[0]==0&&c.one.ward[1]>=1,'khiên chỉ pixelfx '+c.one.ward);
bad(c.rm==0,'Giảm hiệu ứng vẫn vẽ '+c.rm);bad(c.sm,'bộ đệm pixel phải phóng to không làm mịn');bad(c.bd==.8,'Long Viêm phải 0,8 giây '+c.bd);
bad(c.ang[0]!=null&&Math.abs(c.ang[0])<=.76,'Long Viêm phải xiên khi mục tiêu ngay dưới (phải) '+c.ang[0]);bad(c.ang[1]!=null&&Math.abs(c.ang[1])<=.76,'Long Viêm phải xiên khi mục tiêu ngay dưới (trái) '+c.ang[1]);bad(Math.abs(c.ang[2]||0)<.01,'Long Viêm bắn ngang khi mục tiêu ngang '+c.ang[2]);
// vòng diện rộng qua bộ đệm
const rg=await E(()=>{const ev=__game.ev;ev("window.__px=0;window.__dI=ctx.drawImage;ctx.drawImage=function(im,...a){if(im===pxC)__px++;return __dI.call(this,im,...a)}");ev('CS=1');ev('rings.length=0');ev('ring')(900,600,150,'#ff9a5a');return 1});await W(120);
const rn=await E(()=>{const ev=__game.ev,n=window.__px;ev('ctx.drawImage=__dI');return n});
// ảnh trong trận
await E(()=>{const g=__game,S=g.S,ev=g.ev;S.gems=99;g.doAct('sum','1');g.doAct('close');const h=S.hunters[0];h.jn=false;h.st='wait';h.path=[];h.t=1e9;h.sc=1;h.x=900;h.y=600;h.face=1;g.setScene(1,1);ev('fly=null');ev('follow=__game.S.hunters[0]');S.dayT=500});await W(1500);
const rn2=await E(()=>{const ev=__game.ev;ev("window.__px=0;window.__dI=ctx.drawImage;ctx.drawImage=function(im,...a){if(im===pxC)__px++;return __dI.call(this,im,...a)}");ev('CS=1');ev('rings.length=0');ev('ring')(900,600,150,'#ff9a5a');return 1});await W(150);
const rn3=await E(()=>{const ev=__game.ev,n=window.__px;ev('ctx.drawImage=__dI');return n});bad(rn3>=1,'vòng ring phải qua bộ đệm pixel '+rn3);
await E(()=>{const g=__game,ev=g.ev,c=g.cam();c.z=2.2;ev('CS=1');ev('sfx.length=0');for(const[k,x,y,f,r]of[['gas',990,610,.4,75],['quake',880,660,.3,66],['notes',900,600,.4,110]]){const o={k,x,y,d:1,r,f:1};ev('sfxA')(o);o.d=30;o.t=30*f}});await W(250);await p.screenshot({path:`${O}/t116_${tag}.png`});
await p.close()}await b.close();console.log('errs',errs);process.exit(errs?1:0)})();
