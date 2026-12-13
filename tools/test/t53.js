// Lò rèn: chọn theo bậc (chỉ hiện đồ bậc đã chọn), số món chế được trên từng bậc, rèn xong ngay (env OUT)
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const O=process.env.OUT||'.';const errs=[];
for(const [vw,vh,tag] of [[390,844,'phone'],[1024,1366,'ipad']]){const p=await b.newPage({viewport:{width:vw,height:vh},deviceScaleFactor:2});p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{let s=7;Math.random=()=>(s=(s*16807)%2147483647)/2147483647;Storage.prototype.setItem=function(){}});
await p.goto('file://'+require('path').resolve(__dirname,'../../game/index.html'));await p.waitForTimeout(700);
const r=await p.evaluate(()=>{const g=__game,S=g.S,o={};g.doAct('close');S.bl.smith=5;S.D=4;S.maxD=4;
 const rc=g.ev('recipe');for(const [k,n] of rc(0,2,'wpn'))S.mat[k]=(S.mat[k]||0)+n*2;
 g.doAct('forge');g.ev("modH=''");g.ev('renderCard()');const mc=()=>document.getElementById('mc');
 o.auto=g.ev('ftier');o.segs=[...mc().querySelectorAll('[data-act=ftier]')].map(e=>e.textContent).join('|');
 const tiers=()=>[...new Set([...mc().querySelectorAll('.fi button.buy')].map(e=>+e.dataset.v.split(':')[1]))].join(',');
 o.rows=mc().querySelectorAll('.fi').length;o.tiersShown=tiers();o.enabled=mc().querySelectorAll('.fi button.buy:not([disabled])').length;
 const n0=S.inv.length;mc().querySelector('.fi button.buy:not([disabled])').click();o.instant=S.inv.length-n0;o.queue=S.forge.length;o.newTier=S.inv[S.inv.length-1].tier;
 g.doAct('ftier','0');g.ev('renderCard()');o.t0=tiers();o.t0rows=mc().querySelectorAll('.fi').length;
 g.doAct('ftier','2');g.ev('renderCard()');
 return o});
await p.waitForTimeout(400);await p.screenshot({path:O+'/forge_'+tag+'.png'});console.log(tag,JSON.stringify(r));await p.close()}
console.log('ERR',errs);await b.close()})();
