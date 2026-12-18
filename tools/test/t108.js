// Đợt BX: nhiệm vụ người mới — 10 bước, thẻ ở đầu tab Thợ săn, nhận quà theo thứ tự, xong hết thì ẩn; thị trấn cũ được tính các bước đã đạt
const{chromium}=require('playwright');const O=process.env.OUT||'.';let errs=0;const bad=(c,m)=>{if(!c){errs++;console.log('LỖI',m)}};
(async()=>{const b=await chromium.launch();for(const[vw,vh,tag]of[[390,844,'phone'],[1024,1366,'ipad']]){const p=await b.newPage({viewport:{width:vw,height:vh}});p.on('pageerror',e=>{errs++;console.log('pageerror',e.message)});
await p.addInitScript(()=>{Storage.prototype._si=Storage.prototype.setItem;Storage.prototype.setItem=function(){}});await p.goto('file://'+require('path').resolve(__dirname,'../../game/index.html'));await p.waitForTimeout(700);const E=(f,a)=>p.evaluate(f,a),W=t=>p.waitForTimeout(t);
// thị trấn mới: bước 1, chưa có nút nhận
const a=await E(()=>{const g=__game,S=g.S;S.sgOn=false;g.openTab('hunters',1);return{nq:S.nq,t:document.querySelector('#tab .nqc')?.textContent||'',btn:!!document.querySelector('#tab .nqc [data-act=nq]')}});
bad(a.nq==0&&a.t.includes('1/10')&&a.t.includes('Triệu hồi'),'thẻ bước 1 sai '+JSON.stringify(a));bad(!a.btn,'chưa xong mà đã có nút nhận');
// triệu hồi thật → bấm nhận
await E(()=>{const g=__game,S=g.S;S.gems=100;g.doAct('sum','1');g.doAct('close');g.openTab('hunters',1)});await W(300);
await p.screenshot({path:`${O}/t108_${tag}_card.png`});
const g0=await E(()=>__game.S.gems);await p.click('#tab .nqc [data-act=nq]');await W(200);
const b1=await E(()=>({nq:__game.S.nq,g:__game.S.gems}));bad(b1.nq==1&&b1.g==g0+30,'nhận bước 1 sai '+JSON.stringify(b1)+' '+g0);
// rèn qua lò rèn thật được ghi nhận
const cf=await E(()=>{const g=__game,S=g.S,h=S.hunters[0];S.forge.push({z:0,tier:1,slot:'wpn',cls:h.cls,t:.01});g.tick(.1);return g.ev("S.ac.c.cf")||0});bad(cf==1,'rèn xong không được ghi nhận '+cf);
// làm xong bước 2 và 3 → một lần nhận cả hai
const c=await E(()=>{const g=__game,S=g.S;S.bl.food=2;S.kills=Math.max(S.kills,100);g.openTab('hunters',1);const t=document.querySelector('#tab .nqc').textContent;const o0=S.gold;g.doAct('nq');return{t,nq:S.nq,dg:S.gold-o0}});
bad(c.t.includes('còn 1 bước nữa đã xong'),'không báo bước đã xong '+c.t);bad(c.nq==3&&c.dg==1000,'nhận gộp sai '+JSON.stringify(c));
// bước 4 còn dở: thanh tiến độ
const d=await E(()=>{const g=__game,S=g.S;S.hunters[0].lv=5;g.openTab('hunters',1);return document.querySelector('#tab .nqb').textContent});bad(d=='5/10','tiến độ cấp sai '+d);
// xong tất cả → quà đủ, thẻ biến mất
const e=await E(()=>{const g=__game,S=g.S,h=S.hunters[0];h.lv=30;S.hall=2;S.ac.c.ld=1;S.ac.c.dgE=1;const it=S.inv[0];it.en=3;const s0={gm:S.gems,go:S.gold,p:S.it.prot||0,u:S.it.ups||0,k:S.it.dk||0,b:S.it.bkH||0};g.doAct('nq');g.openTab('hunters',1);
 return{nq:S.nq,gm:S.gems-s0.gm,go:S.gold-s0.go,p:(S.it.prot||0)-s0.p,u:(S.it.ups||0)-s0.u,k:(S.it.dk||0)-s0.k,b:(S.it.bkH||0)-s0.b,card:!!document.querySelector('#tab .nqc')}});
bad(e.nq==10&&e.gm==150&&e.go==7000&&e.p==1&&e.u==1&&e.k==1&&e.b==1,'quà các bước sau sai '+JSON.stringify(e));bad(!e.card,'xong hết mà thẻ vẫn hiện');
// thị trấn cũ (chưa có nq): tính các bước đã đạt
const f=await E(()=>{const g=__game,S=g.S,ev=g.ev;const o=JSON.parse(JSON.stringify(S));delete o.nq;o.ac={c:{},g:{}};o.kills=150;o.hall=1;o.bl={food:2};o.hunters[0].lv=1;localStorage._si(ev('KEY'),JSON.stringify(o));ev('load()');const S2=g.S;g.openTab('hunters',1);const t=document.querySelector('#tab .nqc')?.textContent||'';return{nq:S2.nq,sm:S2.ac.c.sm,cf:S2.ac.c.cf,t}});
bad(f.nq==0&&f.sm==1&&f.cf==1,'chuyển đổi thị trấn cũ sai '+JSON.stringify(f));bad(f.t.includes('1/10')&&f.t.includes('còn 2 bước nữa đã xong, nhận luôn'),'thị trấn cũ phải thấy bước đã xong '+f.t);
const f2=await E(()=>{const g=__game;g.doAct('nq');return g.S.nq});bad(f2==3,'thị trấn cũ nhận gộp sai '+f2);
// bố cục: không tràn ngang
const ov=await E(()=>{const c=document.querySelector('#tab .nqc');if(!c)return'không thẻ';const r=c.getBoundingClientRect(),t=document.querySelector('#tab').getBoundingClientRect();return r.right<=t.right+1&&c.scrollWidth<=c.clientWidth+1?'':'tràn '+r.right+'/'+t.right});bad(!ov,'thẻ nhiệm vụ '+ov);
await E(()=>document.querySelector('#tab .nqc').scrollIntoView({block:'start'}));await W(150);await p.screenshot({path:`${O}/t108_${tag}_old.png`});
await p.close()}await b.close();console.log('errs',errs);process.exit(errs?1:0)})();
