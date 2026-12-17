// Ra vào bằng cổng làng: triệu hồi/gọi vào/đổi người/khách ghé đi bộ từ cổng vào; phòng chờ không hiện trên bản đồ; trục xuất đi bộ ra cổng rồi biến mất, trục xuất ở phòng chờ biến mất ngay
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const O=process.env.OUT||'.';const errs=[];
for(const [vw,vh,tag] of [[390,844,'phone'],[1024,1366,'ipad']]){const p=await b.newPage({viewport:{width:vw,height:vh},deviceScaleFactor:1});p.on('pageerror',e=>errs.push(tag+': '+e.message));
const bad=(c,m)=>{if(!c)errs.push(tag+': '+m)};
await p.addInitScript(()=>{Storage.prototype.setItem=function(){}});
await p.goto('file://'+require('path').resolve(__dirname,'../../game/index.html'));await p.waitForTimeout(700);
const E=(f,a)=>p.evaluate(f,a),W=ms=>p.waitForTimeout(ms),o={};
await E(()=>{const g=__game,S=g.S;S.sgOn=false;S.gems=9999;S.gold=1e6;S.hall=3;g.run=n=>{for(let i=0;i<n*20;i++)g.tick(.05)};S.hunters=[];S.room=[];g.gd=h=>{const G=g.ev('GT[4]');return Math.hypot(h.x-G.x,h.y-G.y)}});
// triệu hồi 10: 7 người đi vào thành hàng, 3 người ở phòng chờ và không hiện trên bản đồ
o.sum=await E(()=>{const g=__game,S=g.S;g.doAct('sum','10');g.doAct('close');const H=S.hunters,d=H.map(h=>Math.round(g.gd(h)));let mn=1e9;H.forEach((a,i)=>H.slice(i+1).forEach(c=>mn=Math.min(mn,Math.hypot(a.x-c.x,a.y-c.y))));return{n:H.length,r:S.room.length,walk:H.every(h=>h.st=='walk'&&h.goal=='home'&&!h.sc),far:Math.max(...d),mn:Math.round(mn),tx:g.ev('stTxt(S.hunters[0])'),roomPos:S.room.every(h=>h.x==null)}});
bad(o.sum.n==7&&o.sum.r==3&&o.sum.walk&&o.sum.far<190&&o.sum.mn>8&&o.sum.roomPos,'triệu hồi '+JSON.stringify(o.sum));bad(/cổng làng/.test(o.sum.tx),'trạng thái: '+o.sum.tx);
await E(()=>{const g=__game;g.ev('follow=null;fly=null');g.setScene(0,1);const c=g.cam();c.x=1100+640;c.y=390;c.z=1.1;g.run(1)});await W(500);await p.screenshot({path:`${O}/t90_${tag}_in.png`});
o.arr=await E(()=>{const g=__game,S=g.S;let t=0;for(;t<60&&S.hunters.some(h=>h.jn);t++)g.run(1);return t});bad(o.arr>1&&o.arr<30,'vào tới quảng trường mất '+o.arr+' giây');
// trục xuất trong thị trấn: rời danh sách ngay, hình đi bộ ra cổng rồi mất
o.ex=await E(()=>{const g=__game,S=g.S,h=S.hunters[0];h.sc=0;h.x=1100;h.y=760;h.st='idle';h.dead=false;const id='t'+h.id;g.doAct('exp',id);g.doAct('exp',id);g.x=h;const a=[S.hunters.includes(h),g.ev('outs').length,h.st];const sn=JSON.stringify(g.ev('S')).includes('"lt"');g.run(2);return{a,sn,cnt:g.ev('active()')}});bad(o.ex.a.join()=='false,1,walk'&&!o.ex.sn&&o.ex.cnt==6,'trục xuất '+JSON.stringify(o.ex));
await W(250);await p.screenshot({path:`${O}/t90_${tag}_out.png`});
o.ex2=await E(()=>{const g=__game;let t=0,d=1e9;for(;t<60&&g.ev('outs').length;t++){g.run(1);d=g.gd(g.x)}return[t,Math.round(d)]});bad(o.ex2[0]<40&&o.ex2[1]<25,'không ra tới cổng '+o.ex2);
// đang săn ở từng khu cũng đi về cổng; đang trong nhà; đã chết hoặc trong Ngục thì mất luôn
o.ex3=await E(()=>{const g=__game,S=g.S,r=[];const ex=f=>{g.doAct('sum','1');g.doAct('close');const h=S.hunters[S.hunters.length-1];h.jn=0;f(h);g.ev('expel')(h.id,false);const n=g.ev('outs').length;let t=0;for(;t<130&&g.ev('outs').length;t++)g.run(1);r.push(n+':'+(n?(g.gd(h)<25&&!h.sc?'ok':'x'+t):'-'))};
 for(const z of[1,2,3])ex(h=>{h.sc=z;h.x=1100;h.y=700;h.st='hunt';h.zone=z-1});ex(h=>{h.st='in';h.inside='market';h.goal='market';h.t=5});ex(h=>{h.dead=true;h.hp=0});ex(h=>{h.sc=5;h.x=300;h.y=430});return r.join(' ')});bad(o.ex3=='1:ok 1:ok 1:ok 1:ok 0:- 0:-','trục xuất ở nơi khác '+o.ex3);
// phòng chờ: trục xuất biến mất ngay; gọi vào thì đi từ cổng; đổi người; khách ghé
o.room=await E(()=>{const g=__game,S=g.S,r=[];S.hall=6;while(S.room.length<3){const h=g.ev('mkHunter()');S.room.push(h)}const a=S.room[0];g.ev('expel')(a.id,true);r.push(!S.room.includes(a)&&!g.ev('outs').length);const b=S.room[0];g.doAct('call',String(b.id));r.push(S.hunters.includes(b)&&g.gd(b)<190&&b.jn==1);const c=S.room[0];g.ev('sel=S.hunters[0]');g.doAct('swap',String(c.id));r.push(S.hunters.includes(c)&&g.gd(c)<190&&S.hunters[0].toRoom);S.arF=false;const n=S.hunters.length;g.ev('arriveN(1)');const d=S.hunters[n];r.push(!!d&&g.gd(d)<190);return r.join()});bad(o.room=='true,true,true,true','phòng chờ '+o.room);
// cho nghỉ: về Hội quán rồi không còn trên bản đồ
o.rest=await E(()=>{const g=__game,S=g.S,h=S.hunters[1];h.st='idle';h.sc=0;h.x=1100;h.y=700;h.dead=false;g.ev('sel=S.hunters[1]');g.doAct('rest');let t=0;for(;t<60&&S.hunters.includes(h);t++)g.run(1);return[S.room.some(x=>x.id==h.id),S.hunters.some(x=>x.id==h.id),g.ev('outs').length].join()});bad(o.rest=='true,false,0','cho nghỉ '+o.rest);
console.log(tag,JSON.stringify(o));await p.close()}
await b.close();console.log('errs',errs.length,errs.slice(0,12).join(' | '));process.exit(errs.length?1:0)})();
