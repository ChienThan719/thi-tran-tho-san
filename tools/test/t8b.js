const {chromium}=require('playwright');
const GEAR=process.argv[2]!='0',NH=+(process.argv[3]||9);
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1440,height:900}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+require('path').resolve(__dirname,'../../game/index.html'));await p.waitForTimeout(600);
const r=await p.evaluate(([GEAR,NH])=>{const g=__game,S=g.S,out=[];S.D=6;S.maxD=6;S.hall=10;S.gems=9999;S.gold=1e9;
 for(let i=0;i<NH;i++)g.doAct('sum','1');
 const mk=(slot,cls)=>{S.forge=[{z:2,tier:5,slot,cls,t:0.01}];g.tick(0.05);return S.inv.pop()};
 for(const h of S.hunters){h.aw=5;h.lv=100;h.gold=2e6;if(GEAR)for(const[s]of [['wpn'],['arm'],['pant'],['glv'],['nek'],['ring']])h.eq[s]=mk(s,h.cls);}
 for(const h of S.hunters)g.recalc(h);
 S.hunters.forEach(h=>{h.hp=h.mx.hp});
 for(let i=0;i<20*90;i++)g.tick(0.05);
 const m0=g.mons?0:0;out.push('pre: '+S.hunters.map(h=>h.st+'/'+h.zone+' atk'+h.atk+' hp'+h.mx.hp+' def'+h.def).slice(0,3).join(' | '));
 const bo=()=>g.mons.find(m=>m.type==3);out.push('kills in 90s farming: '+S.kills+' deaths so far: '+S.log.filter(l=>l.includes('gục ngã')).length);
 g.doAct('bcall');out.push('bs '+JSON.stringify(S.bs)+' bm '+S.hunters.filter(h=>h.bm).length);
 let t=0;const st={};let maxDmg=0;
 while(t<60*17){g.tick(0.05);t+=0.05;if(Math.abs(t-70)<0.03)out.push('t70 '+S.hunters.map(h=>h.st+':'+h.zone+':'+Object.keys(h.bf).join('')).join(' '));
  if(t>200&&t<200.04)break;if(Math.abs(t-300)<0.03&&bo())out.push('t300 boss hp '+Math.round(bo().hp/bo().mhp*100)+'% of '+bo().mhp+' atk '+bo().atk+' near '+S.hunters.filter(h=>h.zone==3&&h.st=='hunt').length);if(S.bs.st=='cd'){out.push('boss ended at t='+Math.round(t)+' log: '+S.log.slice(0,3).join(' / '));break}}
 out.push('cores '+JSON.stringify(S.cores)+' gold-town '+Math.round(S.gold));
 out.push('after: '+S.hunters.map(h=>h.bm+':'+h.st+':'+h.zone).join(' '));
 return out},[GEAR,NH]);
console.log(r.join('\n'));
await p.screenshot({path:'b3.png'});console.log('ERR',errs);await b.close()})();
