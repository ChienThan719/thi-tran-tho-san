// Bí Pháp đợt 2: tab Bí pháp trong thẻ thợ săn, trừ Bí Pháp, đi Học viện học, chỉ số tăng (env OUT)
const {chromium}=require('playwright'),path=require('path');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:800}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+path.resolve(__dirname,'../../game/index.html'));await p.waitForTimeout(600);
const r=await p.evaluate(()=>__game.ev(`(()=>{const g=__game,o={};S.gems=999;for(let i=0;i<3;i++)g.doAct('sum','1');g.doAct('close');for(let i=0;i<600;i++)g.tick(.05);
 S.it.bp=1000;const h=S.hunters[0];sel=h;o.atk0=h.atk;o.hp0=h.mx.hp;
 g.doAct('bpup','atk:1');g.doAct('bpup','atk:5');g.doAct('bpup','hp:5');for(let i=0;i<5;i++)g.doAct('bpup','atk:5');
 o.afterBuy={bp:S.it.bp,q:JSON.stringify(h.bpq),pend:bpPend(h)};
 // mua vượt 100 cấp
 h.bp={crit:98};g.doAct('bpup','crit:5');o.capq=h.bpq.crit;o.capBp=S.it.bp;
 let t=0,went=0;while(t<400&&bpPend(h)){g.tick(.05);t+=.05;if(h.goal=='aca')went=1}
 o.learned={t:Math.round(t),went,bp:JSON.stringify(h.bp),atk:+(h.atk/o.atk0).toFixed(4),hp:+(h.mx.hp/o.hp0).toFixed(4),log:S.log.find(l=>l.includes('học Bí Pháp'))};
 return o})()`));
console.log(JSON.stringify(r,null,1));
await p.evaluate(()=>{const g=__game,h=g.S.hunters[0];g.doAct('card',h.id);g.doAct('ctab','bp');g.doAct('bpup','spd:5')});await p.waitForTimeout(700);
await p.screenshot({path:(process.env.OUT||'.')+'/bp_tab.png'});
await p.setViewportSize({width:390,height:844});await p.waitForTimeout(700);await p.screenshot({path:(process.env.OUT||'.')+'/bp_tab_m.png'});
console.log('ERR',errs);await b.close()})();
