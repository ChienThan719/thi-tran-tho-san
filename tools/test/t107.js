// Đợt BW: thú cưng theo mùa (Quầy quà, 80 quà, 1 con/mùa, Hiếm): Chim Cánh Cụt (thủ), Mèo Lì Xì (tốc đánh), Thỏ Đèn (tốc chạy); không rơi từ trứng, không ghép; hình riêng
const{chromium}=require('playwright');const O=process.env.OUT||'.';let errs=0;const bad=(c,m)=>{if(!c){errs++;console.log('LỖI',m)}};
(async()=>{const b=await chromium.launch();for(const[vw,vh,tag]of[[390,844,'phone'],[1024,1366,'ipad']]){const p=await b.newPage({viewport:{width:vw,height:vh}});p.on('pageerror',e=>{errs++;console.log('pageerror',e.message)});
await p.addInitScript(()=>{Storage.prototype.setItem=function(){}});await p.goto('file://'+require('path').resolve(__dirname,'../../game/index.html'));await p.waitForTimeout(700);const E=(f,a)=>p.evaluate(f,a),W=t=>p.waitForTimeout(t);
const o=await E(()=>{const g=__game,S=g.S,ev=g.ev,o={};S.sgOn=false;S.gems=999;g.doAct('sum','10');g.doAct('close');S.seaF='xmas';S.it.evx=200;S.pets=[];
 ev('evBuy')('pet');ev('evBuy')('pet');o.n=S.pets.length;o.p=S.pets.map(p=>p.s+p.r).join();o.left=S.it.evx;
 S.seaF='tet';S.it.evt=80;ev('evBuy')('pet');o.p2=S.pets.map(p=>p.s).join();
 let bad=0;for(let i=0;i<600;i++){const r=ev('petRoll()');if(ev('PEB')[r.s])bad++}o.roll=bad;
 const h=S.hunters[0];ev('petFor='+h.id);const pen=S.pets[0];g.recalc(h);const d0=h.def;ev('petSet')(pen.id);const d1=h.def;o.def=d1/d0;
 const lx=S.pets[1];const H2=S.hunters[1];g.recalc(H2);const a0=H2.aspd;ev('petFor='+H2.id);ev('petSet')(lx.id);o.aspd=a0/H2.aspd;
 S.pets.push({id:++S.pid,s:'pen',r:1,h:null},{id:++S.pid,s:'pen',r:1,h:null});const c0=S.pets.length;ev('petMerge')('pen|1');o.merge=S.pets.length==c0;return o});
bad(o.n==1&&o.p=='pen1'&&o.left==120,'đổi thú mùa sai '+JSON.stringify(o));bad(o.p2=='pen,lxc','Tết phải ra Mèo Lì Xì '+o.p2);bad(o.roll==0,'trứng nở ra thú theo mùa');
bad(Math.abs(o.def-1.1)<.02,'Cánh Cụt phải +10% thủ: '+o.def);bad(Math.abs(o.aspd-1.1)<.02,'Mèo Lì Xì phải +10% tốc đánh: '+o.aspd);bad(o.merge,'thú mùa không được ghép');
const im=await E(()=>new Promise(r=>{const i=new Image();i.onload=()=>r(i.naturalWidth+'x'+i.naturalHeight+':'+Object.keys(PETX.f).join());i.onerror=()=>r('lỗi');i.src=PETX.src}));bad(im=='96x75:pen,lxc,dth','hình thú mùa sai '+im);
// quầy quà có ô thú cưng
await E(()=>{const g=__game;g.S.seaF='moon';g.S.it.evm=100;g.openTab('hall',1)});await W(400);const t=await p.locator('#tab .evc').textContent();bad(t.includes('Thỏ Đèn (Hiếm)')&&t.includes('tốc chạy +20%'),'quầy thiếu ô thú '+t.slice(0,200));
await E(()=>document.querySelector('#tab .evc').scrollIntoView({block:'center'}));await W(150);await p.screenshot({path:`${O}/t107_${tag}_shop.png`});await p.click('#tab .evc [data-act=evb][data-v=pet]');await W(200);bad(await E(()=>__game.S.pets.some(p=>p.s=='dth')),'bấm đổi thú không chạy');
// vẽ thú theo thợ săn
await E(async()=>{const g=__game,S=g.S,h=S.hunters[2];const pt=S.pets.find(p=>p.s=='dth');g.ev('petFor='+h.id);g.ev('petSet')(pt.id);S.hunters[0].st='wait';h.st='wait';h.t=999;h.path=[];h.sc=0;h.x=1100;h.y=620;const h0=S.hunters[0];h0.sc=0;h0.x=1040;h0.y=640;h0.t=999;h0.path=[];g.doAct('close');g.ev('follow=null');g.setScene(0,1);const c=g.cam(),O=g.ev('OFF[0]');c.z=3;c.x=1075+O[0];c.y=610+O[1];S.dayT=500;await new Promise(r=>setTimeout(r,700));c.x=1075+O[0];c.y=610+O[1]});await W(300);await p.screenshot({path:`${O}/t107_${tag}_pet.png`});
await E(()=>{__game.openTab('hunters',1)});await W(300);await E(()=>{const g=__game;g.ev("tab='pet'");});
await p.close()}await b.close();console.log('errs',errs);process.exit(errs?1:0)})();
