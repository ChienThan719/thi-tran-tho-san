const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();
for(const [nm,vp,mob] of [['dk',{width:1440,height:900},false],['mb',{width:390,height:844},true]]){
const p=await b.newPage({viewport:vp,deviceScaleFactor:1,isMobile:mob,hasTouch:mob});
const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()=='error')errs.push(m.text())});
// old-format save to test migration
await p.goto('file://'+require('path').resolve(__dirname,'../../game/index.html'));await p.waitForTimeout(500);
await p.evaluate(()=>{const g=__game;g.S.hall=4;g.S.gems=9999;g.S.gold=1e6;g.S.D=3;g.S.bl.smith=2;for(let i=0;i<8;i++)g.doAct('sum','1');g.doAct('close');
 g.S.inv.push({id:900,slot:'arm',cls:null,z:1,tier:1,q:2,v:150,p:1500,subs:[['hp',20],['sat',25],['mood',22],['ls',7]],rsv:null});
 const h=g.S.hunters[0];h.eq.wpn={id:901,slot:'wpn',cls:h.cls,z:0,tier:1,q:3,v:220,p:1800,subs:[['atk',20],['sta',25]]};
 for(const k of ['0-0-0|0','0-1-0|0','0-0-1|0','0-1-1|0','0-0-2|0','0-1-2|0','1-0-2|1','1-1-2|1','1-0-0|1','1-1-0|1','1-0-1|1','1-1-1|1','2-0-0|2','2-1-1|2'])g.S.mat[k]=12;});
await p.evaluate(()=>{dispatchEvent(new Event('visibilitychange'))});
// save manually
await p.evaluate(()=>{Object.defineProperty(document,'hidden',{get:()=>true,configurable:true});document.dispatchEvent(new Event('visibilitychange'))});
await p.reload();await p.waitForTimeout(600);
const mig=await p.evaluate(()=>{const g=__game;return{inv:g.S.inv.map(i=>[i.v2,i.subs]),eq:g.S.hunters[0].eq.wpn&&[g.S.hunters[0].eq.wpn.v2,g.S.hunters[0].eq.wpn.subs]}});
console.log(nm,'mig',JSON.stringify(mig));
// forge modal via building tap simulation
await p.evaluate(()=>{__game.doAct('close');__game.doAct('forge')});await p.waitForTimeout(400);await p.screenshot({path:`w_${nm}1.png`});
await p.click('[data-act=fcat][data-v=armor]');await p.waitForTimeout(300);await p.screenshot({path:`w_${nm}2.png`});
await p.click('label.chk');await p.waitForTimeout(300);
const fo=await p.evaluate(()=>document.querySelectorAll('.fi').length);
await p.click('.fi button.buy');await p.waitForTimeout(200);
const q=await p.evaluate(()=>__game.S.forge.length);
await p.screenshot({path:`w_${nm}3.png`});
await p.click('.mf button');
await p.evaluate(()=>{const g=__game;for(let i=0;i<20*40;i++)g.tick(0.05);for(let i=0;i<6;i++)g.S.forge.push({z:i%3,tier:Math.min(2,i%3+0),slot:['wpn','arm','nek','ring','glv','pant'][i],cls:g.S.hunters[0].cls,t:0});for(let i=0;i<20*2;i++)g.tick(0.05);g.doAct('tab','store')});
await p.waitForTimeout(400);await p.screenshot({path:`w_${nm}4.png`});
await p.click('[data-act=stab][data-v=mat]');await p.waitForTimeout(300);await p.screenshot({path:`w_${nm}5.png`});
// hunter card w/ items equip + transform
await p.evaluate(()=>{const g=__game,h=g.S.hunters[0];for(const it of g.S.inv.slice()){if(it.slot!='wpn'||it.cls==h.cls){h.eq[it.slot]=it}}h.eq.wpn.subs.push(['tf',100]);g.recalc(h);g.doAct('card',h.id);h.tfT=8});
await p.waitForTimeout(500);await p.screenshot({path:`w_${nm}6.png`});
await p.evaluate(()=>document.querySelector('#mc [data-act=ctab][data-v=eq]').click());await p.waitForTimeout(300);await p.screenshot({path:`w_${nm}7.png`});
await p.evaluate(()=>document.querySelector('#mc [data-act=ctab][data-v=skill]').click());await p.waitForTimeout(300);await p.screenshot({path:`w_${nm}8.png`});
await p.evaluate(()=>document.querySelector('#mc [data-act=cclose]').click());
const tf=await p.evaluate(()=>{const g=__game;g.setScene(1);for(let i=0;i<20*60;i++)g.tick(0.05);return g.S.hunters.map(h=>[h.cls,h.ex&&h.ex.tf,+(h.tfT||0).toFixed(1)])});
console.log(nm,'fonly',fo,'queue',q,'tf',JSON.stringify(tf),errs);
await p.evaluate(()=>{const g=__game,h=g.S.hunters[0];g.follow=h;g.setScene(h.sc||1)});await p.waitForTimeout(300);await p.screenshot({path:`w_${nm}9.png`});
}
await b.close()})();
