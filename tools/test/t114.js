// Đợt CD: đoàn người tị nạn — tới cổng làng mỗi 3 giờ (lần đầu sau 10 phút), nhận tốn 1.000 × thế giới vàng, +2% vàng công trình được chọn mỗi đoàn, tối đa 10 đoàn; từ chối không mất gì; lều + xe kéo trên bản đồ
const{chromium}=require('playwright');const O=process.env.OUT||'.';let errs=0;const bad=(c,m)=>{if(!c){errs++;console.log('LỖI',m)}};
(async()=>{const b=await chromium.launch();for(const[vw,vh,tag]of[[390,844,'phone'],[1024,1366,'ipad']]){const p=await b.newPage({viewport:{width:vw,height:vh}});p.on('pageerror',e=>{errs++;console.log('pageerror',e.message)});
await p.addInitScript(()=>{Storage.prototype.setItem=function(){}});await p.goto('file://'+require('path').resolve(__dirname,'../../game/index.html'));await p.waitForTimeout(700);const E=(f,a)=>p.evaluate(f,a),W=t=>p.waitForTimeout(t);
// lần đầu: hẹn sau 10 phút
const a=await E(()=>{const g=__game,S=g.S,ev=g.ev;S.sgOn=false;S.seaOff=true;g.doAct('close');S.rf={a:{},p:0,nx:0};ev('rfTick()');return{p:S.rf.p,d:S.rf.nx-Date.now()}});
bad(a.p==0&&a.d>590e3&&a.d<=600e3,'hẹn đoàn đầu sai '+JSON.stringify(a));
// tới giờ → có đoàn, thẻ ở Xây dựng
const b1=await E(()=>{const g=__game,S=g.S,ev=g.ev;S.rf.nx=Date.now()-1;ev('rfTick()');S.gold=1e5;S.D=3;g.openTab('build',1);const c=document.querySelector('#tab .rfc.on');return{p:S.rf.p,n:c?c.querySelectorAll('[data-act=rfy]').length:0,t:c?c.textContent:'',first:document.querySelector('#tab .card')===c,ents:ev('rfDraw(0)').length}});
bad(b1.p>=3&&b1.p<=6&&b1.n==8&&b1.t.includes('3.000 vàng'),'thẻ đoàn tị nạn sai '+JSON.stringify(b1).slice(0,200));bad(b1.first,'thẻ đoàn tị nạn phải ở đầu Xây dựng');bad(b1.ents==1,'phải vẽ xe kéo ở cổng '+b1.ents);
await W(500);await p.screenshot({path:`${O}/t114_${tag}_card.png`});
await p.click('#tab .rfc [data-act=rfy][data-v=food]');await W(200);
const c=await E(()=>{const g=__game,S=g.S,ev=g.ev;return{gold:S.gold,a:S.rf.a.food,p:S.rf.p,d:S.rf.nx-Date.now(),mv:!!ev('rfMv'),t:document.querySelector('#tab .rfc').textContent}});
bad(c.gold==1e5-3000&&c.a==1&&c.p==0&&c.d>3*3600e3-5e3&&c.mv,'nhận đoàn sai '+JSON.stringify(c));bad(c.t.includes('1/10')&&c.t.includes('Quán ăn +2%'),'thẻ trại sai '+c.t);
// vàng công trình: +2% mỗi đoàn
const d=await E(()=>{const g=__game,S=g.S,ev=g.ev;S.gems=100;g.doAct('sum','1');g.doAct('close');const h=S.hunters[0];S.rf.a.food=2;h.gold=1e4;let g0=S.gold;ev('pay')(h,1000,0,0,'food');const f=S.gold-g0;g0=S.gold;ev('pay')(h,1000,0,0,'inn');const i=S.gold-g0;return{f,i}});
bad(d.f==1040&&d.i==1000,'thưởng vàng công trình sai '+JSON.stringify(d));
// từ chối
const e=await E(()=>{const g=__game,S=g.S,ev=g.ev;S.rf.nx=Date.now()-1;ev('rfTick()');const g0=S.gold,a0=JSON.stringify(S.rf.a);g.openTab('build',1);document.querySelector('#tab .rfc [data-act=rfn]').click();return{p:S.rf.p,gold:S.gold-g0,a:JSON.stringify(S.rf.a)==a0}});
bad(e.p==0&&e.gold==0&&e.a,'từ chối sai '+JSON.stringify(e));
// đủ 10 đoàn thì không tới nữa; lều vẽ đủ
const f=await E(()=>{const g=__game,S=g.S,ev=g.ev;S.rf.a={food:4,inn:3,shop:3};ev('rfMv=null');S.rf.nx=Date.now()-1;ev('rfTick()');return{p:S.rf.p,ents:ev('rfDraw(0)').length}});
bad(f.p==0&&f.ents==10,'đủ 10 đoàn sai '+JSON.stringify(f));
// ảnh bản đồ: lều + xe kéo
await E(()=>{const g=__game,S=g.S;S.rf.a={food:4,inn:3};S.rf.p=4;g.doAct('close');g.setScene(0,1);g.ev('follow=null;fly=null');const c=g.cam(),F=g.ev('OFF[0]');c.x=F[0]+1000;c.y=F[1]+700;c.z=.55;S.dayT=500});await W(1800);await p.screenshot({path:`${O}/t114_${tag}_map.png`});
await p.close()}await b.close();console.log('errs',errs);process.exit(errs?1:0)})();
