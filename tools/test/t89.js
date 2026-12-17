// Bản đồ 4 ô hình thoi: đường đi nối liền giữa các cổng, quái và thợ săn ở trong ô, Hư Không là map riêng (cổng ở Núi Lửa, khóa trước bậc 5), bản đồ nhỏ, 4 cổng công thành, bản lưu cũ về thị trấn
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const O=process.env.OUT||'.';const errs=[];
for(const [vw,vh,tag] of [[390,844,'phone'],[1024,1366,'ipad']]){const p=await b.newPage({viewport:{width:vw,height:vh},deviceScaleFactor:1});p.on('pageerror',e=>errs.push(tag+': '+e.message));
const bad=(c,m)=>{if(!c)errs.push(tag+': '+m)};
await p.addInitScript(()=>{Storage.prototype.setItem=function(){}});
await p.goto('file://'+require('path').resolve(__dirname,'../../game/index.html'));await p.waitForTimeout(700);
const E=(f,a)=>p.evaluate(f,a),W=ms=>p.waitForTimeout(ms),o={};
await E(()=>{const g=__game,S=g.S;S.sgOn=false;S.gems=999;S.hall=5;S.askF=false;S.wthr=0;g.doAct('sum','10');g.doAct('close');for(const h of S.hunters){h.lv=90;h.aw=5;g.recalc(h);h.hp=h.mx.hp}g.run=n=>{for(let i=0;i<n*20;i++)g.tick(.05)}});
// hình học: cổng hai bên trùng nhau trên bản đồ, công trình trong tường, không công trình nào đè nhau
o.geo=await E(()=>{const g=__game,[OFF,GT,GZ,GTi,BLD]=['OFF','GT','GZ','GTi','BLD'].map(x=>g.ev(x)),dq=g.ev('dqL'),r=[];
 for(const i of[1,2,3]){const a=[OFF[0][0]+GT[i].x,OFF[0][1]+GT[i].y],c=[OFF[i][0]+GZ[i].x,OFF[i][1]+GZ[i].y];if(Math.hypot(a[0]-c[0],a[1]-c[1])>2)r.push('cổng '+i+' lệch')}
 for(const i of[1,2,3,4])if(dq(GTi[i].x,GTi[i].y)>.86)r.push('GTi '+i);
 const K=Object.keys(BLD);for(const k of K)if(dq(BLD[k].x,BLD[k].y+24)>.84)r.push(k+' ngoài tường');
 K.forEach((a,i)=>K.slice(i+1).forEach(c=>{if(Math.abs(BLD[a].x-BLD[c].x)<110&&Math.abs(BLD[a].y-BLD[c].y)<90)r.push(a+' đè '+c)}));return r});bad(!o.geo.length,o.geo.join(', '));
// đường đi: mọi chặng trong cùng một cảnh ở trong ô; đổi cảnh thì vị trí trên bản đồ nối liền (trừ map riêng)
o.route=await E(()=>{const g=__game,OFF=g.ev('OFF'),dq=g.ev('dqL'),rt=g.ev('route'),r=[];const P={0:{x:1100,y:700,sc:0},1:{x:900,y:700,sc:1},2:{x:1000,y:700,sc:2},3:{x:1200,y:700,sc:3},4:{x:500,y:500,sc:4},5:{x:300,y:430,sc:5}};
 for(const a in P)for(const c in P){if(a==c)continue;let s=+a,pos=P[a];for(const q of rt(P[a],P[c])){if(q.w!=null){if(q.w<4&&s<4){const d=Math.hypot(OFF[s][0]+pos.x-OFF[q.w][0]-q.x,OFF[s][1]+pos.y-OFF[q.w][1]-q.y);if(d>3)r.push(a+'→'+c+' nhảy '+Math.round(d))}s=q.w}else if(s<4&&dq(q.x,q.y)>1.001)r.push(a+'→'+c+' ra ngoài ô '+s);pos=q}
  if(s!=+c)r.push(a+'→'+c+' tới nhầm '+s)}return r});bad(!o.route.length,o.route.join(', '));
// đi săn thật ở cả 3 khu: không ai/quái nào ra ngoài ô
o.live=await E(()=>{const g=__game,S=g.S,dq=g.ev('dqL');S.D=2;S.hunters.forEach((h,i)=>{h.lv=[20,50,90][i%3];g.recalc(h);h.hp=h.mx.hp});const seen={};let out=0;for(let t=0;t<240;t++){g.run(1);for(const h of S.hunters){seen[h.sc||0]=1;h.hp=Math.max(h.hp,h.mx.hp*.6);if((h.sc||0)<4&&dq(h.x,h.y)>1.01)out++}for(const m of g.mons)if(m.z>=0&&m.z<3&&dq(m.x,m.y)>.95)out++}return{z:Object.keys(seen).join(''),out}});bad(o.live.z=='0123','chưa tới đủ khu: '+o.live.z);bad(o.live.out==0,'ra ngoài ô '+o.live.out);
// cổng Hư Không
const at=(q)=>E(q=>{const g=__game,c=g.cam(),r=g.ev('cv').getBoundingClientRect();g.ev('follow=null;fly=null');c.x=q.x;c.y=q.y;c.z=1;return{x:r.left+r.width/2,y:r.top+r.height/2}},q);
await E(()=>{__game.S.D=2;__game.setScene(3,1)});let c=await at({x:3300,y:800});await W(400);await p.screenshot({path:`${O}/t89_${tag}_portal.png`});await p.mouse.click(c.x,c.y);await W(200);bad(await E(()=>__game.VS)==3,'cổng khóa mà vẫn vào được');
await E(()=>{__game.S.D=6});await p.mouse.click(c.x,c.y);await W(400);bad(await E(()=>__game.VS)==4,'bấm cổng không vào Hư Không');bad(await p.locator('#dgx').isVisible(),'thiếu nút Ra bản đồ');await p.screenshot({path:`${O}/t89_${tag}_void.png`});
c=await E(()=>{const g=__game,c=g.cam(),r=g.ev('cv').getBoundingClientRect(),O=g.ev('OFF[4]'),B=g.ev('BOSSP');return{x:(O[0]+B.x-c.x)*c.z+r.left+r.width/2,y:(O[1]+B.y-60-c.y)*c.z+r.top+r.height/2}});
await E(()=>{const g=__game;if(g.S.wb)g.S.wb.run=null;for(const h of g.S.hunters){h.wbm=0;h.bm=false}g.ev('mons=mons.filter(m=>!m.wb)');g.S.bs={st:'ready',t:0}});await p.mouse.click(c.x,c.y);await W(150);o.boss=await E(()=>__game.S.bs.st);bad(o.boss=='called','bấm gọi boss không được');
o.in=await E(()=>{const g=__game;for(let i=0;i<200;i++){g.run(1);for(const h of g.S.hunters)h.hp=h.mx.hp;if(g.S.hunters.some(h=>h.sc==4&&h.st=='hunt'))return i}return -1});bad(o.in>=0,'thợ săn không tới được Hư Không');
await p.click('#dgx');await W(300);bad(await E(()=>__game.VS)==3,'ra khỏi Hư Không phải về Núi Lửa');
// bản đồ nhỏ: 4 khu và 2 cổng
await E(()=>__game.ev("S.bs={st:'cd',t:300};mons=[];openTab")&&__game.doAct('close'));
const mm=(x,y)=>E(([x,y])=>{const r=document.getElementById('mm').getBoundingClientRect(),k=Math.min((r.width-12)/4400,(r.height-12)/2640);return{x:r.left+(r.width-4400*k)/2+x*k,y:r.top+(r.height-2640*k)/2+y*k}},[x,y]);
o.mm=[];for(const[x,y,w]of[[2200,700,0],[1000,1320,1],[2200,2100,2],[3300,1400,3],[3300,835,4],[2790,1900,5]]){const q=await mm(x,y);await p.mouse.click(q.x,q.y);await W(1100);const v=await E(()=>__game.VS);o.mm.push(v);bad(v==w,'bản đồ nhỏ: '+w+' → '+v);await E(()=>{__game.ev('setDV(0)');__game.doAct('close')})}
// công thành đủ 4 cổng, chữ "cổng làng"
o.sg=await E(()=>{const g=__game,S=g.S,r=[];for(const q of[1,2,3,4]){S.sg={st:'idle',t:9e3};g.ev('sgWarn(1)');S.sg.g=q;S.sg.gs=[q];for(const h of S.hunters)h.sgg=null;g.ev("sgSpawn({t:0,g:"+q+"});sgSpawn({t:0,g:"+q+",k:'ram'})");const GT=g.ev('GT')[q],m=g.mons.filter(m=>m.sg),d=Math.max(...m.map(m=>Math.hypot(m.x-GT.x,m.y-GT.y)));m.forEach(m=>{m.x=GT.x;m.y=GT.y});const R=m.find(m=>m.ram);for(let i=0;i<60&&R.bash==null;i++){for(const h of S.hunters)h.hp=h.mx.hp;R.hp=R.mhp;g.run(1)}r.push([q,d<230,R.bash!=null||!!S.sg.br[q]].join());g.ev('mons=mons.filter(m=>!m.sg)')}S.sg={st:'warn',t:30,g:4,gs:[4],br:{},w:0,q:[],qt:0,kills:0,lk:0,g0:0,stolen:0};return r.join(' ')+' '+g.ev('sgGN()')});bad(o.sg=='1,true,true 2,true,true 3,true,true 4,true,true làng','công thành: '+o.sg);
await E(()=>__game.setScene(0,1));await W(500);await p.screenshot({path:`${O}/t89_${tag}_town.png`});await E(()=>{const g=__game;g.S.sg={st:'idle',t:9e3};const c=g.cam();c.x=2200;c.y=1320;c.z=.3});await W(700);await p.screenshot({path:`${O}/t89_${tag}_all.png`});
// bản lưu cũ (chưa có mv) → về thị trấn; bản lưu mới giữ vị trí
o.load=await E(()=>{const g=__game,h=g.S.hunters[0],L=g.ev('psLoad'),q=p=>{h.dead=false;h.path=[];h.x=1100;h.y=700;h.sc=0;h.hp=h.mx.hp;L(h,p);return [h.sc,Math.round(h.x),h.st].join()};return[q({x:1200,y:400,sc:3,st:'hunt',zone:2}),q({x:1000,y:700,sc:2,st:'hunt',zone:1,mv:2}),g.ev('psSnap(S.hunters[1])').mv].join(' ')});bad(o.load=='0,1100,idle 2,1000,hunt 2','bản lưu: '+o.load);
console.log(tag,JSON.stringify(o));await p.close()}
await b.close();console.log('errs',errs.length,errs.slice(0,12).join(' | '));process.exit(errs.length?1:0)})();
