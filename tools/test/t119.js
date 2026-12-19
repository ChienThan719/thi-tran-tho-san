// Né vòng đỏ trong Ngục: cung thủ/pháp sư bị vòng đặt đúng chỗ đứng phải chạy ra khỏi vòng trước khi nổ (chọn lối ra gần nhất, tránh vòng khác; chỉ đo vòng đơn lẻ có nổ thật) (trước đây hướng né = 0 → đứng im giữa vòng); vòng sát góc tường vẫn né ra được; điện thoại và iPad (env OUT = thư mục ảnh)
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const O=process.env.OUT||require('os').tmpdir();const errs=[];const bad=(c,m)=>{if(!c)errs.push(m)};
for(const [vw,vh,tag] of [[390,844,'phone'],[1024,1366,'ipad']]){const p=await b.newPage({viewport:{width:vw,height:vh}});p.on('pageerror',e=>errs.push(tag+' pageerror: '+e.message));
await p.addInitScript(()=>{Storage.prototype.setItem=function(){}});
await p.goto('file://'+require('path').resolve(__dirname,'../../game/index.html'));await p.waitForTimeout(800);
const r=await p.evaluate(()=>{const g=__game,S=g.S;S.sgOn=false;S.askF=false;S.D=4;S.maxD=4;S.hall=6;S.gems=99999;S.gold=1e8;g.doAct('close');g.doAct('sum','10');g.doAct('close');
 const C=['kni','arc','mag','arc'];S.hunters.forEach((h,i)=>{h.lv=80;h.aw=3;if(i<4)h.cls=C[i];g.recalc(h);for(const k of['hp','sat','mood','sta'])h[k]=h.mx[k]});
 S.dg.team=S.hunters.slice(0,4).map(h=>h.id);S.it.dk=3;g.doAct('dgg');const out=[];const ins=(a,c)=>Math.hypot((a.x-c.x)/c.r,(a.y-c.y)/(c.r*.6));
 const watch=(m,a)=>{const c=m.tg,x0=a.x,y0=a.y;let k=0;while(m.tg===c&&k<80){g.tick(.05);k++}return{cls:a.cls,mv:Math.round(Math.hypot(a.x-x0,a.y-y0)),q:+ins(a,c).toFixed(2),boom:k<80&&m.hp>0}};
 for(let i=0;i<20000&&out.length<4;i++){g.tick(.05);for(const m of g.mons)if(m.z==4&&m.tg&&!m.tg.__s){m.tg.__s=1;const a=S.hunters.find(h=>h.dg&&!h.dead&&(h.cls=='arc'||h.cls=='mag')&&ins(h,m.tg)<.05);if(a&&!g.mons.some(o=>o!==m&&o.z==4&&o.tg)){const w=watch(m,a);if(w.boom)out.push(w)}}}
 // góc tường: kéo cung thủ vào góc trên trái rồi đặt vòng đúng chỗ
 let wall=null;const m=g.mons.find(m=>m.z==4&&m.ae&&m.hp>0&&!m.tg),a=S.hunters.find(h=>h.dg&&!h.dead&&h.cls=='arc'&&h.sc==5);
 if(m&&a){a.x=42;a.y=152;a.path=[];m.ac=99;m.tg={x:a.x,y:a.y,r:m.ar||50,t:1.2};wall=watch(m,a)}
 return{out,wall,f:S.dg.run&&S.dg.run.f}});
bad(r.out.length>=3,tag+' quá ít lần vòng đỏ rơi vào cung thủ/pháp sư: '+r.out.length);
for(const o of r.out)bad(o.q>1,tag+' '+o.cls+' vẫn trong vòng lúc nổ: '+JSON.stringify(o));
bad(r.wall&&r.wall.q>1,tag+' vòng sát góc tường không né được: '+JSON.stringify(r.wall));
if(tag=='ipad'){await p.evaluate(()=>{__game.doAct('dgv','1')});await p.waitForTimeout(600);await p.screenshot({path:O+'/t119_'+tag+'.png'})}
console.log(tag,JSON.stringify(r));await p.close()}
console.log('ERR',errs);await b.close();process.exit(errs.length?1:0)})();
