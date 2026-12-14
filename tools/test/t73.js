// Thời tiết: mỗi ngày tối đa 1 loại (giông 10%, mưa 30%, sương 20%); sương mù đầu ngày 4 phút (cung/pháp tầm −25%, trượt +5%); giông 3 phút (chậm 15%, trượt +8%, hao thể lực +30%, sét −5% HP, không chết) (env OUT)
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const O=process.env.OUT||'.';const errs=[];
for(const [vw,vh,tag] of [[390,844,'phone'],[1024,1366,'ipad']]){const p=await b.newPage({viewport:{width:vw,height:vh},deviceScaleFactor:2});p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{Storage.prototype.setItem=function(){}});
await p.goto('file://'+require('path').resolve(__dirname,'../../game/index.html'));await p.waitForTimeout(800);
const r=await p.evaluate(()=>{const g=__game,S=g.S,o={};S.gems=999;S.hall=5;g.doAct('sum','10');g.doAct('close');
 const cnt={storm:0,rain:0,fog:0,none:0};let fogMaxStart=0,fd=-1,sd=-1;for(let d=0;d<2000;d++){S.dayT=d*1200;const w=g.ev('wxDay()');cnt[w?w.k:'none']++;if(w&&w.k=='fog'){fogMaxStart=Math.max(fogMaxStart,w.s);if(fd<0)fd=d*1200+w.s+5}if(w&&w.k=='storm'&&sd<0)sd=d*1200+w.s+5}
 o.pct=Object.fromEntries(Object.entries(cnt).map(([k,v])=>[k,Math.round(v/20)]));o.fogEarly=fogMaxStart<=300;
 const arc=S.hunters.find(h=>h.cls=='arc'||h.cls=='mag'),war=S.hunters.find(h=>h.cls!='arc'&&h.cls!='mag');for(const h of[arc,war]){h.sc=1;h.dg=false;h.st='hunt'}
 S.dayT=fd;g.ev('recalc')(arc);const base=arc.rng;g.ev('wxTick(0.1)');o.fog=g.ev('wx()');o.fogRng=+(arc.rng/base).toFixed(2);o.fogMiss=g.ev('wxMiss()');const wb=war.rng;g.ev('wxTick(0.1)');o.warSame=war.rng==wb;
 S.dayT=sd;g.ev('wxTick(0.1)');o.arcBack=+(arc.rng/base).toFixed(2);o.storm=g.ev('wx()');o.stormMiss=g.ev('wxMiss()');const a1=g.ev('aspdE')(war);S.dayT=sd+400;const a0=g.ev('aspdE')(war);o.stormAspd=+(a1/a0).toFixed(3);S.dayT=sd;
 o.staMul=+(g.ev('drn')(war,'staD')/(()=>{S.dayT=sd+400;const v=g.ev('drn')(war,'staD');S.dayT=sd;return v})()).toFixed(2);
 for(const h of S.hunters){h.st='hunt';h.sc=1;h.dg=false;h.dead=false;h.hp=h.mx.hp*.03}g.ev('wxLt=0');g.ev('wxTick(0.1)');o.strikeNoKill=S.hunters.every(h=>h.hp>=1);
 for(const h of S.hunters)h.hp=h.mx.hp;g.ev('wxLt=0');g.ev('wxTick(0.1)');o.struck=S.hunters.filter(h=>Math.abs(h.hp/h.mx.hp-.95)<.01).length;
 g.ev('hud()');o.hud=document.getElementById('dnn').textContent;return o});
await p.waitForTimeout(150);await p.screenshot({path:O+'/storm_'+tag+'.png'});
await p.evaluate(()=>{const g=__game,S=g.S;for(let d=0;d<200;d++){S.dayT=d*1200;const w=g.ev('wxDay()');if(w&&w.k=='fog'){S.dayT=d*1200+w.s+5;break}}});await p.waitForTimeout(300);await p.screenshot({path:O+'/fog_'+tag+'.png'});
console.log(tag,JSON.stringify(r));await p.close()}
console.log('ERR',errs);await b.close()})();
