const {chromium}=require('playwright');const G='file://'+require('path').resolve(__dirname,'../../game/index.html');
(async()=>{const b=await chromium.launch();const errs=[];
for(const [nm,vp] of [['dk',{width:1280,height:800}],['mb',{width:390,height:844}]]){
const p=await b.newPage({viewport:vp});p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()=='error')errs.push(m.text())});
await p.goto(G);await p.waitForTimeout(900);
const r=await p.evaluate(()=>{const g=__game,S=g.S;S.hall=6;S.gems=1000;S.D=6;S.bl={smith:5};for(let i=0;i<4;i++)g.doAct('sum','1');g.doAct('close');
 const SL=['wpn','helm','arm','pant','glv','nek','ring','belt'];const h=S.hunters[0];h.eq={};
 SL.forEach(s=>h.eq[s]={id:S.nit++,slot:s,cls:h.cls,z:1,tier:3,q:2,v:s=='wpn'?400:200,p:3000,subs:[['crit',5]],v2:1,rsv:null});g.recalc(h);
 S.gold=1e7;S.mat={'1-0-0|3':500,'1-1-0|2':300,'1-0-1|3':200};S.it.prot=3;S.it.ens=300;
 const a0=h.atk,out={a0};const w=h.eq.wpn;
 g.doAct('enOpen',w.id);let n=0;while((w.en||0)<10&&n<200){g.doAct('enGo',w.id);n++}
 out.tries=n;out.en=w.en;out.a10=h.atk;out.crit=h.crit;out.gold=1e7-S.gold;out.mat=S.mat;out.ens=S.it.ens;
 // put second item at +6 to show protect UI
 h.eq.helm.en=6;g.doAct('enSel',h.eq.helm.id);return out});
console.log(nm,JSON.stringify(r));await p.waitForTimeout(600);await p.screenshot({path:`en_${nm}1.png`});
await p.evaluate(()=>{__game.doAct('enSel','')});await p.waitForTimeout(400);await p.screenshot({path:`en_${nm}2.png`});
await p.evaluate(()=>{const g=__game;g.doAct('cclose');g.doAct('card',g.S.hunters[0].id);g.doAct('ctab','eq')});await p.waitForTimeout(500);await p.screenshot({path:`en_${nm}3.png`});
}
console.log(errs);await b.close()})();
