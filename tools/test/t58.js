// Thuốc tính cách: nút Dùng ở Kho → Vật phẩm và Tiệm thuốc, mở danh sách thợ săn để chọn người uống (env OUT)
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const O=process.env.OUT||'.';const errs=[];
for(const [vw,vh,tag] of [[390,844,'phone'],[1024,1366,'ipad']]){const p=await b.newPage({viewport:{width:vw,height:vh},deviceScaleFactor:2});p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{Storage.prototype.setItem=function(){}});
await p.goto('file://'+require('path').resolve(__dirname,'../../game/index.html'));await p.waitForTimeout(700);
const r=await p.evaluate(()=>{const g=__game,S=g.S,o={};S.gems=999;for(let i=0;i<3;i++)g.doAct('sum','1');g.doAct('close');S.it.tp=2;S.it.tp2=1;
 g.openTab('store',1);g.doAct('stab','itm');g.ev("tabH=''");g.ev('renderTab()');const kb=document.querySelector('#tab [data-act=tpk][data-v=tp]');o.khoBtn=!!kb&&!kb.disabled;kb.click();g.ev('renderCard()');
 const mc=document.getElementById('mc');o.open=g.ev('mod')=='tpk'&&!document.getElementById('ov').hidden;o.rows=mc.querySelectorAll('[data-act=tpu]').length;
 const h=S.hunters[1],t0=h.trait;mc.querySelector(`[data-act=tpu][data-v="${h.id}"]`).click();o.changed=h.trait!=t0;o.left=S.it.tp;
 g.doAct('tpk','tp2');g.ev('renderCard()');const t1=h.trait;g.doAct('tpu',''+h.id);o.tp2Good=g.ev('TRAITS')[h.trait][1]==1&&h.trait!=t1;o.left2=S.it.tp2;g.ev('renderCard()');o.disabledAt0=document.querySelector('#mc [data-act=tpu]').disabled;
 g.doAct('cclose');g.openTab('town',1);g.ev("tabH=''");g.ev('renderTab()');o.shopBtn=!!document.querySelector('#tab [data-act=tpk][data-v=tp]');
 g.doAct('tpk','tp');g.ev('renderCard()');return o});
await p.waitForTimeout(300);await p.screenshot({path:O+'/tp_'+tag+'.png'});console.log(tag,JSON.stringify(r));await p.close()}
console.log('ERR',errs);await b.close()})();
