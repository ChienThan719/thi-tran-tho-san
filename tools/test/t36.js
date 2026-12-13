// Hắc Linh / Nghề 2 đợt 1: nhận Hắc Linh, chọn nghề ở Học viện, nâng cấp, Lệnh Hoàn Nghề, né tránh quái (env OUT)
const {chromium}=require('playwright'),path=require('path');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:800}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+path.resolve(__dirname,'../../game/index.html'));await p.waitForTimeout(600);
const r=await p.evaluate(()=>__game.ev(`(()=>{const g=__game,o={};S.gems=999;for(let i=0;i<3;i++)g.doAct('sum','1');g.doAct('close');for(let i=0;i<300;i++)g.tick(.05);
 const h=S.hunters[0],h2=S.hunters[1];h.lv=100;h.aw=5;h2.lv=100;h2.aw=4;recalc(h);recalc(h2);
 gainXp(h,12345);gainXp(h2,99999);o.gain={hl:h.hl,hlx:h.hlx,h2:h2.hl||0};
 sel=h;h.hl=99999;g.doAct('j2pick','1');g.doAct('j2pick','1');o.notEnough=h.j2p;
 h.hl=250000;g.doAct('j2pick','1');o.armedOnly=h.j2p;g.doAct('j2pick','1');o.picked={j2p:h.j2p,hl:h.hl,s:h.j2s};
 g.doAct('j2up','1');o.upBefore=h.j2w||0;
 let t=0;while(t<1500&&j2Pend(h)){g.tick(.05);t+=.05}o.learn={t:Math.round(t),j2:h.j2,j2l:h.j2l,name:jobN(h)};
 g.doAct('j2up','1');g.doAct('j2up','5');o.up={w:h.j2w,hl:h.hl,s:h.j2s,exp:150000-(5000+2000)-(7000+9000+11000+13000+15000)};
 t=0;while(t<1500&&j2Pend(h)){g.tick(.05);t+=.05}o.after={j2l:h.j2l,t:Math.round(t)};
 h.hl=1e7;h.j2w=0;for(let i=0;i<10;i++)g.doAct('j2up','5');o.cap=h.j2l+h.j2w;
 g.doAct('j2rs');o.noItem=h.j2;S.it.j2r=1;const sp=h.j2s,hl0=h.hl;g.doAct('j2rs');g.doAct('j2rs');o.reset={j2:h.j2,j2l:h.j2l,w:h.j2w,ref:h.hl-hl0==sp,it:S.it.j2r,name:jobN(h)};
 // né tránh
 const ev=[];for(const ty of[0,1,2]){const m={type:ty,hp:1e12,mhp:1e12,def:0,x:500,y:500,z:0,sz:1,dm:{},aggro:h};let miss=0;for(let i=0;i<4000;i++){const hp=m.hp;hitM(h,m,1);if(m.hp==hp)miss++}ev.push(+(miss/40).toFixed(1))}
 const m={type:0,hp:1e12,mhp:1e12,def:0,x:500,y:500,z:0,sz:1,dm:{},aggro:h};let mi=0;for(let i=0;i<2000;i++){const hp=m.hp;hitM(h,m,1,0,0,1);if(m.hp==hp)mi++}
 o.eva={pct:ev,dg20:mEva({dg:1,type:0}),ign:mi};fx.length=0;
 return o})()`));
console.log(JSON.stringify(r,null,1));
await p.evaluate(()=>{const g=__game,S=g.S,h=S.hunters[1];h.aw=5;h.lv=100;h.hl=123456;g.recalc(h);g.doAct('card',h.id);g.doAct('ctab','skill')});await p.waitForTimeout(700);
await p.evaluate(()=>{const e=document.querySelector('.j2c');if(e)e.scrollIntoView()});await p.waitForTimeout(200);
await p.screenshot({path:(process.env.OUT||'.')+'/j2_pick.png'});
await p.setViewportSize({width:390,height:844});await p.waitForTimeout(500);await p.evaluate(()=>{const e=document.querySelector('.j2c');if(e)e.scrollIntoView()});await p.waitForTimeout(300);await p.screenshot({path:(process.env.OUT||'.')+'/j2_pick_m.png'});
await p.evaluate(()=>{const g=__game,h=g.S.hunters[0];g.doAct('card',h.id);g.doAct('ctab','skill');h.hl=40000;h.j2=2;h.j2l=12;h.j2s=250000;g.S.it.j2r=1});await p.waitForTimeout(500);await p.evaluate(()=>{const e=document.querySelector('.j2c');if(e)e.scrollIntoView()});await p.waitForTimeout(300);await p.screenshot({path:(process.env.OUT||'.')+'/j2_lv_m.png'});
console.log('ERR',errs);await b.close()})();
