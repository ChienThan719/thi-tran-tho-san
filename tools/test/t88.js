// Gọi thợ săn tới Học viện/Lò rèn: đi tới, đứng yên hiện biểu tượng, bấm mở khung, khung mở thì không đi đâu và khóa thao tác khác, quên 60 giây thì đi tiếp; Bí Pháp +1/+5/+10/Tối đa và Reset hoàn 100%; Lò rèn mở đúng loại từ Kho; nút Thông tin không tràn
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const O=process.env.OUT||'.';const errs=[];
for(const [vw,vh,tag] of [[390,844,'phone'],[1024,1366,'ipad']]){const p=await b.newPage({viewport:{width:vw,height:vh},deviceScaleFactor:1});p.on('pageerror',e=>errs.push(e.message));
const bad=(c,m)=>{if(!c)errs.push(tag+': '+m)};
await p.addInitScript(()=>{Storage.prototype.setItem=function(){}});
await p.goto('file://'+require('path').resolve(__dirname,'../../game/index.html'));await p.waitForTimeout(700);
const E=(f,a)=>p.evaluate(f,a),W=ms=>p.waitForTimeout(ms),o={};
await E(()=>{const g=__game,S=g.S;S.sgOn=false;S.gems=999;S.hall=5;g.doAct('sum','10');g.doAct('close');S.gold=5e6;for(const k of ['aca','smith'])S.bl[k]=5;S.it.bp=1000;S.it.ens=99;
 const h=S.hunters[0],it=g.ev("makeItem({z:0,tier:1,slot:'arm'})");h.eq.arm=it;h.gold=1e5;h.bpq={};S.inv.push(g.ev("makeItem({z:0,tier:1,slot:'glv'})"));g.recalc(h);g.ev('sel=S.hunters[0]');g.run=n=>{for(let i=0;i<n*20;i++)g.tick(.05)}});
// nút Thông tin không tràn
await E(()=>__game.openTab('hunters',1));await W(400);
o.fit=await E(()=>[...document.querySelectorAll('.hc .row button[data-act=card]')].every(b=>b.scrollWidth<=b.clientWidth+1&&b.offsetHeight<48));bad(o.fit,'nút Thông tin tràn');await p.screenshot({path:`${O}/t88_${tag}_list.png`});await E(()=>__game.doAct('close'));
// gọi từ thẻ
await E(()=>{const g=__game;g.doAct('card',String(g.S.hunters[0].id));g.doAct('ctab','bp')});await W(300);
bad(await p.locator('#mc [data-act=bpup]').count()==0,'thẻ vẫn còn nút học');await p.click('#mc [data-act=svgo]');await W(200);
bad(await E(()=>document.getElementById('ov').hidden),'gọi xong thẻ chưa đóng');
const st=()=>E(()=>{const h=__game.S.hunters[0];return h.st+':'+(h.goal||'')});
for(let i=0;i<60&&!(await st()).startsWith('call');i++)await E(()=>__game.run(1));o.arr=await st();bad(o.arr=='call:aca','không đứng chờ: '+o.arr);
// đứng yên
const pos=()=>E(()=>{const h=__game.S.hunters[0];return [h.x,h.y,h.sat,h.mood,h.sta].map(v=>Math.round(v*10)/10).join()});const p0=await pos();await E(()=>__game.run(10));bad(await pos()==p0,'đang chờ mà vẫn đi/hao');
// thông báo → bay tới, rồi bấm biểu tượng trên bản đồ
await W(400);await p.click('[data-act=svfly]');await W(1800);await p.screenshot({path:`${O}/t88_${tag}_icon.png`});
const q=await E(()=>{const g=__game,h=g.S.hunters[0],i=g.ev('callIc')(h),c=g.ev('cam()'),r=g.ev('cv').getBoundingClientRect(),O=g.ev('OFF[0]');return{x:(i.x+O[0]-c.x)*c.z+r.left+r.width/2,y:(i.y+O[1]-c.y)*c.z+r.top+r.height/2,d:i.r*2*c.z}});o.icon=Math.round(q.d);bad(q.d>=34,'biểu tượng nhỏ quá');
await p.mouse.click(q.x,q.y);await W(300);o.open=await E(()=>__game.mod);bad(o.open=='svc','bấm biểu tượng không mở khung');await p.screenshot({path:`${O}/t88_${tag}_bp.png`});
bad(await E(()=>document.querySelector('#mc').scrollWidth<=document.querySelector('#mc').clientWidth+1),'khung tràn ngang');
// khóa: bấm nền/menu không có tác dụng; 100 giây vẫn đứng yên
await p.mouse.click(8,vh-12);await p.mouse.click(vw-30,30);await W(200);bad(await E(()=>__game.mod)=='svc','bấm ngoài làm mất khung');await E(()=>__game.run(100));bad((await st())=='call:aca','khung mở mà thợ săn bỏ đi');
// học: +1 +10 Tối đa → áp dụng ngay
const bp=()=>E(()=>{const S=__game.S,h=S.hunters[0];return [S.it.bp,(h.bp||{}).atk||0,__game.ev('bpPend')(h)].join()});
await p.click('#mc [data-act=bpup][data-v="atk:1"]');o.b1=await bp();await W(100);await p.click('#mc [data-act=bpup][data-v="atk:10"]');o.b2=await bp();await W(100);
await p.locator('#mc .sk',{hasText:'Sức mạnh'}).locator('button').last().click();o.b3=await bp();bad(o.b1=='999,1,0'&&o.b2=='989,11,0'&&o.b3=='625,100,0','học sai '+[o.b1,o.b2,o.b3]);
// reset
await W(100);await p.click('#mc [data-act=bprs]');bad(await bp()=='625,100,0','reset không hỏi lại');await W(100);await p.click('#mc [data-act=bprs]');o.rs=await bp();bad(o.rs=='1000,0,0','reset sai '+o.rs);
// kỹ năng trong cùng khung: trả bằng vàng thợ săn, lên cấp ngay
await p.click('#mc [data-act=svtab][data-v=sk]');await W(200);const s0=await E(()=>{const h=__game.S.hunters[0];return [h.sk[0],h.gold,__game.ev('skCost')(h.sk[0]+1)]});await p.click('#mc [data-act=skup][data-v="0"]');const s1=await E(()=>{const h=__game.S.hunters[0];return [h.sk[0],h.gold]});bad(s1[0]==s0[0]+1&&s1[1]==s0[1]-s0[2],'nâng kỹ năng sai '+s0+' '+s1);await p.screenshot({path:`${O}/t88_${tag}_sk.png`});
// đóng → đi tiếp
await p.click('#mc .mf [data-act=svx]');await W(200);bad(await E(()=>document.getElementById('ov').hidden&&!__game.ev('sv')),'đóng khung lỗi');await E(()=>__game.run(1));o.after=await st();bad(!o.after.startsWith('call'),'đóng mà vẫn đứng');
// Lò rèn: Cường hóa từ món đang mặc → gọi tới Lò rèn
await E(()=>{const g=__game;g.S.hunters[0].gold=1e5;g.doAct('enOpen',String(g.S.hunters[0].eq.arm.id))});bad(await E(()=>__game.mod==null),'Cường hóa phải gọi thợ săn');for(let i=0;i<60&&!(await st()).startsWith('call');i++)await E(()=>__game.run(1));o.fg=await st();bad(o.fg=='call:smith','không tới lò rèn '+o.fg);
await W(400);await p.click('[data-act=svfly]');await W(1200);await p.screenshot({path:`${O}/t88_${tag}_smith.png`});await E(()=>__game.doAct('svo',String(__game.S.hunters[0].id)));await W(200);
o.en=await E(()=>[__game.mod,__game.ev('ftab'),__game.ev('enSel')==__game.S.hunters[0].eq.arm.id,!!document.querySelector('#mc [data-act=enGo]')].join());bad(o.en=='svc,enh,true,true','khung lò rèn sai '+o.en);await p.screenshot({path:`${O}/t88_${tag}_fg.png`});
await p.click('#mc [data-act=enSel]');await W(200);bad(await p.locator('#mc .itm2').count()==1,'lò rèn của thợ săn phải chỉ có đồ của người đó');
await p.click('#mc [data-act=idet]');await W(200);await p.click('#mc [data-act=idclose]');await W(200);bad(await E(()=>__game.mod)=='svc','xem chi tiết xong không về khung');await p.click('#mc .mf [data-act=svx]');
// quên bấm 60 giây
await E(()=>{const g=__game;g.doAct('svgo',g.S.hunters[0].id+':bp')});for(let i=0;i<60&&!(await st()).startsWith('call');i++)await E(()=>__game.run(1));await E(()=>__game.run(50));const w1=await st();await E(()=>__game.run(12));const w2=await st();bad(w1=='call:aca'&&!w2.startsWith('call'),'hết 60 giây sai '+w1+' '+w2);
// nhiều người đứng cạnh nhau, có người không gọi được
o.many=await E(()=>{const g=__game,S=g.S,L=S.hunters.slice(0,4);for(const h of L){h.st='idle';h.t=5;h.sc=0;h.x=1100;h.y=700;h.path=[]}for(const h of L)g.doAct('svgo',h.id+':bp');for(let i=0;i<60&&L.some(h=>h.st!='call');i++)g.run(1);const s=L.map(h=>h.st+Math.round(h.x));const t=S.hunters[4];t.dg=true;const n=g.ev('callGo')(t,'bp');t.dg=false;for(const h of L)g.ev('callEnd')(h);return[new Set(s).size,s.every(x=>x.startsWith('call')),n]});bad(o.many.join()=='4,true,false','gọi nhiều người sai '+o.many);
// gọi khi đang ở trong nhà → xong việc rồi tới; cho nghỉ khi đang chờ
o.inn=await E(()=>{const g=__game,h=g.S.hunters[0];h.st='in';h.inside='food';h.goal='food';h.t=h.tt=2;g.doAct('svgo',h.id+':sk');const a=h.st;for(let i=0;i<60&&h.st!='call';i++)g.run(1);const c=h.st;g.ev('sel=S.hunters[0]');h.toRoom=true;g.run(1);const r=[a,c,h.st,h.goal];h.toRoom=false;h.st='idle';h.t=9;return r});bad(o.inn.join()=='in,call,walk,hall','gọi khi ở trong nhà sai '+o.inn);
// Lò rèn mở đúng loại
for(const [f,w] of [['armor','armor'],['jew','jew'],['wpn','wpn']]){await E(f=>{const g=__game;g.ev("fcat='"+(f=='wpn'?'jew':'wpn')+"'");g.openTab('store',1);g.doAct('stab','eq');g.doAct('sfil',f)},f);await W(200);await p.click('#tab [data-act=fOpen]');await W(200);const r=await E(()=>__game.ev('mod+ftab+fcat'));bad(r=='forgecraft'+w,'Kho '+f+' → '+r);await E(()=>__game.doAct('cclose'))}
o.up=await E(()=>{const g=__game;g.ev("fcat='wpn'");g.doAct('upOpen',String(g.S.inv.find(i=>i.slot=='glv').id));const a=g.ev('mod+ftab');g.doAct('ftab','craft');return a+g.ev('fcat')});bad(o.up=='forgeuparmor','món giáp → Chế tạo sai '+o.up);await W(200);
await E(()=>__game.doAct('ftab','enh'));await W(200);await p.screenshot({path:`${O}/t88_${tag}_gen.png`});bad(await p.locator('#mc [data-act=enOpen]',{hasText:'Gọi đến'}).count()>=1,'Lò rèn chung thiếu nút Gọi đến');
console.log(tag,JSON.stringify(o));await p.close()}
console.log(errs.length?'Error '+JSON.stringify(errs):'OK');await b.close()})();
