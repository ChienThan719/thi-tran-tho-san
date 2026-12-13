const {chromium}=require('playwright');
const MINS=(process.argv[2]||'60,120,180').split(',').map(Number),N=+(process.argv[3]||5);
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1440,height:900}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()=='error')errs.push(m.text())});
await p.addInitScript((SEED)=>{let s=SEED;Math.random=()=>(s=(s*16807)%2147483647)/2147483647},+(process.argv[5]||12345));await p.goto(process.argv[4]||'file://'+require('path').resolve(__dirname,'../../game/index.html'));await p.waitForTimeout(800);
await p.evaluate(([N,GEAR])=>{const g=__game;g.S.hall=Math.ceil((N-1)/2);g.S.gems=9999;for(let i=0;i<N;i++)g.doAct('sum','1');const C=['war','arc','mag','kni','ass','mag'];g.S.hunters.forEach((h,i)=>{h.cls=C[i%6];h.trait=0;h.pts=Array(10).fill(1);g.recalc(h)});
 if(GEAR){const P={wpn:[100,900],arm:[50,750],pant:[50,750],glv:[50,750],helm:[50,750],nek:[800,600],ring:[800,600],belt:[800,600]};g.S.hunters.forEach(h=>{h.eq={};for(const s in P)h.eq[s]={id:g.S.nit++,slot:s,cls:h.cls,z:0,tier:1,q:2,v:P[s][0]*2,p:P[s][1]*2,subs:[],v2:1,rsv:null};g.recalc(h)})}
 g.st={t:0,hunt:0,deaths:{},dead:new Set(),st:{}};},[N,+(process.env.GEAR||0)]);
for(const mins of MINS){
 const r=await p.evaluate((mins)=>{const g=__game,S=g.S,st=g.st;const target=mins*60;
  while(st.t<target){g.tick(0.05);st.t+=0.05;
   for(const h of S.hunters){st.st[h.st]=(st.st[h.st]||0)+0.05;if(h.st=='hunt'){st.hunt+=0.05;if(h.path.length)st.st.hw=(st.st.hw||0)+0.05}
    if(h.dead&&!st.dead.has(h.id)){st.dead.add(h.id);const l=S.log.find(x=>x.includes('gục ngã'))||'?';const k=l.split('trước ')[1]?.split(',')[0]||'?';st.deaths[k]=(st.deaths[k]||0)+1}
    if(!h.dead)st.dead.delete(h.id)}}
  const s={};for(const k in st.st)s[k]=Math.round(st.st[k]/st.t*100/S.hunters.length);
  return {en:S.hunters.map(h=>Object.values(h.eq||{}).reduce((a,i)=>a+(i?i.en||0:0),0)+"/"+Object.values(h.eq||{}).filter(Boolean).length),ens:[S.it.ens,S.hunters.reduce((a,h)=>a+(h.ens||0),0)],hg:S.hunters.reduce((a,h)=>a+h.gold,0),mins,gold:Math.round(S.gold),kills:S.kills,secPerKill:+(st.hunt/S.kills).toFixed(1),stShare:s,deaths:st.deaths,
   h:S.hunters.map(h=>h.cls+' L'+h.lv+'/a'+h.aw+' '+h.st+(h.dead?'D':'')+' g'+Math.round(h.gold)+(h.debt?' d'+h.debt:'')+' sk'+h.sk.join('')),log:S.log.slice(0,5)}},mins);
 console.log(JSON.stringify(r));}
console.log('ERR',errs);await b.close()})();
