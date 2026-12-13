// Kho: Vật phẩm dạng lưới (icon, số lượng, tên ngắn, nút), bấm icon hiện mô tả ngắn; Sách triệu hồi và Tiệm thuốc cũng dạng lưới (env OUT)
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const O=process.env.OUT||'.';const errs=[];
for(const [vw,vh,tag] of [[390,844,'phone'],[1024,1366,'ipad']]){const p=await b.newPage({viewport:{width:vw,height:vh},deviceScaleFactor:2});p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{Storage.prototype.setItem=function(){}});
await p.goto('file://'+require('path').resolve(__dirname,'../../game/index.html'));await p.waitForTimeout(700);
const r=await p.evaluate(()=>{const g=__game,S=g.S,o={};S.gems=999;g.doAct('sum','1');g.doAct('close');Object.assign(S.it,{tp:2,bkH:1,ens:40,ups:3,bp:12,dk:2});
 g.openTab('store',1);g.doAct('stab','itm');g.ev("tabH=''");g.ev('renderTab()');const T=document.getElementById('tab');
 o.tiles=T.querySelectorAll('.itg .itt').length;o.rows=T.querySelectorAll('.itr').length;o.longText=[...T.querySelectorAll('.itt')].some(e=>e.textContent.length>70);
 const before=document.getElementById('toast')?document.getElementById('toast').textContent:'';T.querySelector('[data-act=itinfo][data-v=ens]').click();o.toast=(document.querySelector('.toast,#toast')||{}).textContent||'';
 o.useBtn=!!T.querySelector('.itt [data-act=tpk]')&&!!T.querySelector('.itt [data-act=ubk]');
 return o});
await p.waitForTimeout(250);await p.screenshot({path:O+'/itg_'+tag+'.png'});
const r2=await p.evaluate(()=>{const g=__game,o={};g.openTab('hall',1);g.ev("tabH=''");g.ev('renderTab()');o.hallGrid=document.querySelectorAll('#tab .itg .itt').length;g.openTab('town',1);g.ev("tabH=''");g.ev('renderTab()');o.shopGrid=document.querySelectorAll('#tab .itg .itt').length;g.openTab('store',1);g.doAct('stab','mat');g.ev("tabH=''");g.ev('renderTab()');o.matEmpty=document.getElementById('tab').textContent.includes('Chưa có nguyên liệu.');return o});
console.log(tag,JSON.stringify(Object.assign(r,r2)));await p.close()}
console.log('ERR',errs);await b.close()})();
