// Quái công thành: gọi công thành, cảnh báo, 3 đợt, thợ săn về thủ, quái lọt, tháp canh, phần thưởng. node t32.js [lv] [gearTier] [nHunters]  (env D, TW=cấp tháp, SHOT=thư mục ảnh)
const {chromium}=require('playwright');
const LV=+(process.argv[2]||45),GT=+(process.argv[3]||1),NH=+(process.argv[4]||6),D=+(process.env.D||2),TW=+(process.env.TW||0),SHOT=process.env.SHOT;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:800}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()=='error')errs.push(m.text())});
await p.addInitScript(`window.__PRM=${JSON.stringify(process.env.PRM||'')};window.__SEED=${+(process.env.SEED||777)}`);await p.addInitScript(()=>{let s=+(window.__SEED||777);Math.random=()=>(s=(s*16807)%2147483647)/2147483647});
await p.goto('file://'+require('path').resolve(__dirname,'../../game/index.html'));await p.waitForTimeout(800);
await p.evaluate(([LV,GT,D,NH,TW])=>{const g=__game,S=g.S;S.D=D;S.maxD=D;S.hall=4;S.gems=9999;S.gold=1e6;S.tw=TW;if(window.__PRM)__game.ev(window.__PRM);for(let i=0;i<NH;i++)g.doAct('sum','1');
 const C=['kni','arc','mag','war','ass','mag','arc','war','kni','ass'];
 const P={wpn:[100,900],arm:[50,750],pant:[50,750],glv:[50,750],helm:[50,750],nek:[800,600],ring:[800,600],belt:[800,600]},x=Math.pow(2,GT);
 S.hunters.forEach((h,i)=>{h.cls=C[i%C.length];h.trait=0;h.pts=Array(10).fill(1);h.lv=LV;h.aw=D-1;h.gold=20000;h.eq={};for(const s in P)h.eq[s]={id:S.nit++,slot:s,cls:h.cls,z:2,tier:GT,q:2,v:P[s][0]*x,p:P[s][1]*x,subs:[],v2:1,rsv:null};g.recalc(h);for(const k of ['hp','sat','mood','sta'])h[k]=h.mx[k]})},[LV,GT,D,NH,TW]);
// chạy 60s cho thợ săn ra bãi săn
await p.evaluate(()=>{for(let i=0;i<1200;i++)__game.tick(0.05)});
const st=await p.evaluate(()=>{const g=__game,S=g.S;g.doAct('tab','town');g.doAct('sgcall');return{sg:S.sg.st,g:S.sg.gs,man:S.sg.man,zones:S.hunters.map(h=>h.zone+':'+h.st+':'+h.sc)}});
console.log('call',JSON.stringify(st));
let shot=0;
for(let s=10;s<=900;s+=10){
 const r=await p.evaluate(()=>{const g=__game,S=g.S;for(let i=0;i<200;i++)g.tick(0.05);const G=S.sg;
  return{st:G.st,w:G.w,t:Math.round(G.t),lk:G.lk,q:G.q&&G.q.length,alive:g.mons.filter(m=>m.sg&&m.hp>0).length,ld:g.mons.filter(m=>m.sg&&m.type==2&&m.hp>0).map(m=>Math.round(100*m.hp/m.mhp)),hz:S.hunters.map(h=>h.zone+(h.dead?'x':'')).join(''),dmg:Object.keys(S.dmg),gs:G.gs,br:G.br&&Object.keys(G.br),ar:g.mons.filter(m=>m.sarc&&m.hp>0).length,ram:g.mons.filter(m=>m.ram&&m.hp>0).map(m=>Math.round(100*m.hp/m.mhp)+'%'+(m.bash!=null?'/'+Math.ceil(m.bash):'')),dead:S.hunters.filter(h=>h.dead).length,sgg:S.hunters.map(h=>h.sgg||'-').join(''),ag:g.mons.filter(m=>m.sg&&m.hp>0).map(m=>m.gt+(m.rush?'R':m.rn?'r':m.sarc?'a':'')).join('')}});
 console.log(s,JSON.stringify(r));
 if(SHOT&&!shot&&r.st=='wave'&&r.alive>=4){shot=1;await p.evaluate(()=>{__game.doAct('close');const G=__game.S.sg,p=__game.ev('GTi')[G.g];__game.ev(`follow=null;fly=null`);const c=__game.cam();c.x=__game.ev('OFF')[0][0]+(p.x*.6+640*.4);c.y=__game.ev('OFF')[0][1]+(p.y*.6+595*.4);c.z=1});await p.waitForTimeout(150);await p.evaluate(()=>{for(let i=0;i<30;i++)__game.tick(0.05)});await p.waitForTimeout(500);await p.screenshot({path:SHOT+'/sg_wave.png'})}
 if(r.st=='idle')break}
const end=await p.evaluate(()=>{const S=__game.S;return{lv:S.sgLv,L:S.sgL,ach:__game.ev("acVal('sg')"),gems:S.gems,dk:S.it.dk,ens:S.it.ens,dmg:S.dmg,log:S.log.slice(0,6)}});
console.log('end',JSON.stringify(end,null,1));
if(SHOT){await p.evaluate(()=>__game.doAct('tab','town'));await p.waitForTimeout(500);await p.screenshot({path:SHOT+'/sg_tab.png'})}
console.log('ERR',errs);await b.close()})();
