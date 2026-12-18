// Đợt BQ: sự kiện theo mùa — quái sự kiện (1/100, máu ×3, rơi quà), quầy đổi quà ở Hội quán (giới hạn mỗi mùa), mũ theo mùa, danh hiệu khi hạ 50 con
const{chromium}=require('playwright');const O=process.env.OUT||'.';let errs=0;const bad=(c,m)=>{if(!c){errs++;console.log('LỖI',m)}};
(async()=>{const b=await chromium.launch();for(const[vw,vh,tag]of[[390,844,'phone'],[1024,1366,'ipad']]){const p=await b.newPage({viewport:{width:vw,height:vh}});p.on('pageerror',e=>{errs++;console.log('pageerror',e.message)});
await p.addInitScript(()=>{Storage.prototype.setItem=function(){}});await p.goto('file://'+require('path').resolve(__dirname,'../../game/index.html'));await p.waitForTimeout(700);const E=(f,a)=>p.evaluate(f,a),W=t=>p.waitForTimeout(t);
const o=await E(()=>{const g=__game,S=g.S,ev=g.ev,o={};S.sgOn=false;S.gems=999;g.doAct('sum','10');g.doAct('close');const mons=g.mons,R=Math.random,sp=ev('spawnMon');
 S.kc={};ev('window._sp=spawnPos;window._p0=_sp(0);spawnPos=()=>({..._p0})');S.seaF='xmas';S.seaOff=true;
 Math.random=()=>.9;sp(0);const n=mons[mons.length-1];Math.random=()=>.001;sp(0);const e=mons[mons.length-1];
 S.seaF=null;ev("seaE0='';seaET=Date.now()");sp(0);const x=mons[mons.length-1];Math.random=R;ev('spawnPos=_sp');S.seaF='xmas';
 o.e=[e.ev,e.mhp/n.mhp,e.name=='Người Tuyết Lạc'&&e.s=='snowman',!!e.vr];o.off=[x.ev||null,!!x.vr];
 const h=S.hunters[0],sid=ev('evSid()');o.sid=sid;const k0=S.it.evx||0;ev('kill')(h,Object.assign({},e,{hp:0}));o.drop=(S.it.evx||0)-k0;o.k=h.evK[sid];
 h.evK[sid]=49;ev('kill')(h,Object.assign({},e,{hp:0}));o.tt=ev('ttls')(h).map(t=>t[0]).join('|');o.save=['evK','hats','hat'].every(k=>ev('SAVEK').includes(k));
 S.it.evx=20;S.it.evt=5;S.it.evm=0;const p0=S.it.prot||0;ev('evBuy')('prot');o.pay=[S.it.evx,S.it.evt,(S.it.prot||0)-p0];S.it.evx=5;ev('evBuy')('prot');o.pay2=[S.it.evx,S.it.evt,(S.it.prot||0)-p0];
 S.it.evx=200;const d0=S.it.dk||0;for(let i=0;i<7;i++)ev('evBuy')('dk');o.dk=(S.it.dk||0)-d0;const b0=S.it.bkH||0;ev('evBuy')('bkH');ev('evBuy')('bkH');o.bk=(S.it.bkH||0)-b0;o.left=S.it.evx;return o});
bad(o.e[0]=='xmas'&&Math.abs(o.e[1]-3)<1e-9&&o.e[2]&&!o.e[3],'quái sự kiện sai '+JSON.stringify(o.e));bad(o.off[0]==null&&o.off[1],'ngoài mùa vẫn ra quái sự kiện '+o.off);
bad(o.drop==1&&o.k==1,'không rơi quà/đếm '+o.drop+' '+o.k);bad(o.tt.includes('Bạn Của Người Tuyết'),'thiếu danh hiệu '+o.tt);bad(o.save,'chưa lưu trường mới');
bad(o.pay.join()=='10,5,1'&&o.pay2.join()=='0,0,2','trả quà sai '+o.pay+' / '+o.pay2);bad(o.dk==5&&o.bk==1&&o.left==200-75-60,'giới hạn mùa sai '+[o.dk,o.bk,o.left]);
// hình riêng của quái sự kiện
const sp=await E(()=>Promise.all(['snowman','lion','rabbit'].map(k=>new Promise(r=>{const d=SPR.m[k],i=new Image();i.onload=()=>r(k+':'+i.naturalWidth+'x'+i.naturalHeight+':'+d.idle.length+'/'+d.atk.length);i.onerror=()=>r(k+':lỗi');i.src=d.src}))));bad(sp.every(x=>x.endsWith(':128x64:4/4')),'hình quái sự kiện sai '+sp);
// quầy quà
await E(()=>{const S=__game.S;S.it.evx=100;__game.openTab('hall',1)});await W(400);bad(await p.locator('#tab .evc .gt').count()==4,'quầy thiếu ô');
await E(()=>document.querySelector('#tab .evc').scrollIntoView({block:'center'}));await W(150);
const u=await E(()=>{const t=document.getElementById('tab'),c=t.querySelector('.evc');return{ov:t.scrollWidth-t.clientWidth,h:Math.min(...[...c.querySelectorAll('button')].map(b=>b.getBoundingClientRect().height))}});bad(u.ov<=0,'tràn ngang '+u.ov);bad(u.h>=34,'nút nhỏ '+u.h);
await p.screenshot({path:`${O}/t102_${tag}_shop.png`});const up0=await E(()=>__game.S.it.ups||0);await p.click('#tab .evc [data-act=evb][data-v=ups]');await W(200);bad(await E(()=>__game.S.it.ups)==up0+1,'bấm đổi không chạy');
// mũ
await E(()=>{const g=__game,h=g.S.hunters[0];g.doAct('card',String(h.id));g.doAct('ctab','mng')});await W(300);await E(()=>document.querySelector('#mc .htc').scrollIntoView({block:'center'}));
await p.click('#mc .htc [data-act=evh]');await W(200);const hh=await E(()=>{const h=__game.S.hunters[0];return[h.hat,(h.hats||[]).join(),__game.S.it.evx]});bad(hh[0]=='xmas'&&hh[1]=='xmas'&&hh[2]==95-40,'mua mũ sai '+hh);
await p.screenshot({path:`${O}/t102_${tag}_hat.png`});await p.click('#mc .htc [data-act=evw][data-v$=":"]');await W(150);bad(await E(()=>__game.S.hunters[0].hat)==null,'bỏ mũ không chạy');
await p.click('#mc .htc [data-act=evw][data-v$=":xmas"]');await W(150);
// ngoài mùa: không có quầy
await E(()=>{const g=__game;g.doAct('cclose');g.S.seaF=null;g.ev("seaE0='';seaET=Date.now()");g.openTab('hall',1);g.ev("tabH=''")});await W(400);bad(await p.locator('#tab .evc').count()==0,'ngoài mùa vẫn có quầy');
await p.close()}await b.close();console.log('errs',errs);process.exit(errs?1:0)})();
