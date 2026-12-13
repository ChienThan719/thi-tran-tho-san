// Ngục Sâu: lập đội, vào hang, đánh tầng, phần thưởng, chụp màn hình. node t28.js [phút] [tank=1] [lv] [gearTier]  (env D=bậc thế giới+1, mặc định 2)
const {chromium}=require('playwright');
const MINS=+(process.argv[2]||20),TANK=+(process.argv[3]??1),LV=+(process.argv[4]||45),GT=+(process.argv[5]||1),SHOT=process.env.SHOT,D=+(process.env.D||2);
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:800}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()=='error')errs.push(m.text())});
await p.addInitScript(()=>{let s=4242;Math.random=()=>(s=(s*16807)%2147483647)/2147483647});
await p.goto('file://'+require('path').resolve(__dirname,'../../game/index.html'));await p.waitForTimeout(800);
await p.evaluate(([TANK,LV,GT,D])=>{const g=__game,S=g.S;S.D=D;S.maxD=D;S.it.dk=3;S.hall=4;S.gems=9999;S.gold=1e7;for(let i=0;i<6;i++)g.doAct('sum','1');
 const C=TANK==2?['ass','arc','mag','arc','mag','ass']:TANK?['kni','arc','mag','war','ass','mag']:['war','arc','mag','ass','arc','mag'];
 const P={wpn:[100,900],arm:[50,750],pant:[50,750],glv:[50,750],helm:[50,750],nek:[800,600],ring:[800,600],belt:[800,600]},x=Math.pow(2,GT);
 S.hunters.forEach((h,i)=>{h.cls=C[i];h.trait=0;h.pts=Array(10).fill(1);h.lv=LV;h.aw=D-1;h.gold=20000;h.eq={};for(const s in P)h.eq[s]={id:S.nit++,slot:s,cls:h.cls,z:2,tier:GT,q:2,v:P[s][0]*x,p:P[s][1]*x,subs:[],v2:1,rsv:null};g.recalc(h);for(const k of ['hp','sat','mood','sta'])h[k]=h.mx[k]})},[TANK,LV,GT,D]);
await p.evaluate(()=>{const g=__game;g.doAct('tab','dg');g.doAct('dgs');g.doAct('dgg')});
const out=await p.evaluate(()=>({team:__game.S.dg.team.map(id=>__game.S.hunters.find(h=>h.id==id).cls),run:__game.S.dg.run}));console.log('start',JSON.stringify(out));
let shot=0;
for(let m=1;m<=MINS;m++){
 const r=await p.evaluate(()=>{const g=__game,S=g.S;let mx=0;for(let i=0;i<1200;i++){g.tick(0.05);}const R=S.dg.run;
  return{run:R&&{f:R.f,w:R.w,st:R.st},best:S.dg.best,cp:S.dg.cp,gems:S.gems,dk:S.it.dk,inv:S.inv.map(i=>i.slot+i.z+'*'+i.tier).join(','),ens:S.hunters.reduce((a,h)=>a+(h.ens||0),0),tm:S.hunters.filter(h=>h.dg).map(h=>h.cls+(h.sc==5?'@D':'@'+h.sc)+':'+h.st+':'+Math.round(100*h.hp/h.mx.hp)),dead:S.hunters.filter(h=>h.dead).length,log:S.log.slice(0,2)}});
 console.log(m,JSON.stringify(r));
 if(SHOT&&!shot&&r.run&&r.run.st=='fight'){shot=1;await p.evaluate(()=>{__game.doAct('dgv','1');__game.doAct('close')});await p.waitForTimeout(400);
  await p.evaluate(()=>{for(let i=0;i<40;i++)__game.tick(0.05)});await p.waitForTimeout(500);await p.screenshot({path:SHOT+'/dg_in.png'});
  await p.evaluate(()=>{__game.doAct('dgv','0')});await p.waitForTimeout(800);await p.screenshot({path:SHOT+'/dg_cave.png'});
  await p.evaluate(()=>__game.doAct('tab','dg'));await p.waitForTimeout(400);await p.screenshot({path:SHOT+'/dg_tab.png'});await p.evaluate(()=>__game.doAct('close'))}
 if(!r.run&&m>2)break}
console.log('ERR',errs);await b.close()})();
