// Xong ngay bằng đá quý ở Khu tập luyện và Cây Thế Giới: 1 💎/phút còn lại, bấm 2 lần xác nhận, trên thẻ thợ săn và danh sách trong công trình, xong ngay tất cả (env OUT)
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const O=process.env.OUT||'.';const errs=[];
for(const [vw,vh,tag] of [[390,844,'phone'],[1024,1366,'ipad']]){const p=await b.newPage({viewport:{width:vw,height:vh},deviceScaleFactor:2});p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{Storage.prototype.setItem=function(){}});
await p.goto('file://'+require('path').resolve(__dirname,'../../game/index.html'));await p.waitForTimeout(700);
const r=await p.evaluate(()=>{const g=__game,S=g.S,o={};S.gems=999;g.doAct('sum','10');g.doAct('close');const [a,c,d]=S.hunters;
 for(const h of[a,c]){h.lv=50;h.st='in';h.inside='train';h.goal='train';h.t=250;h.tt=300}d.lv=100;d.aw=1;d.st='in';d.inside='tree';d.goal='tree';d.t=1190;d.tt=1200;
 o.cost=[g.ev('skC(__game.S.hunters[0])'),g.ev('skC(__game.S.hunters[2])')];
 g.doAct('card',a.id);const mc=document.getElementById('mc');o.cardBtn=(mc.querySelector('[data-act=skip]')||{}).textContent;
 g.doAct('skip',''+a.id);o.armed=(mc.querySelector('[data-act=skip]')||{}).textContent;o.stillIn=a.st;const gm=S.gems;g.doAct('skip',''+a.id);o.spent=gm-S.gems;o.lvA=a.lv;o.stA=a.st;g.doAct('cclose');
 g.openTab('town',1);g.ev("tabH=''");g.ev('renderTab()');const T=document.getElementById('tab');o.rows=T.querySelectorAll('.skr').length;o.allBtn=!!T.querySelector('[data-act=skipA]');
 // add another trainee to show "all"
 a.st='in';a.inside='train';a.t=100;a.tt=300;a.lv=60;g.ev("tabH=''");g.ev('renderTab()');o.allBtn2=(T.querySelector('[data-act=skipA]')||{}).textContent;
 return o});
await p.waitForTimeout(200);await p.evaluate(()=>{const e=document.querySelector('.skl');if(e)e.scrollIntoView({block:'nearest'})});await p.screenshot({path:O+'/skip_'+tag+'.png'});
const r2=await p.evaluate(()=>{const g=__game,S=g.S,o={};const gm=S.gems;g.doAct('skipA','train');g.doAct('skipA','train');o.spentAll=gm-S.gems;o.left=S.hunters.filter(h=>h.st=='in'&&h.inside=='train').length;
 S.gems=3;const d=S.hunters[2];g.doAct('skip',''+d.id);g.doAct('skip',''+d.id);o.poorStill=d.st=='in'&&S.gems==3;S.gems=999;const aw=d.aw;g.doAct('skip',''+d.id);g.doAct('skip',''+d.id);o.awUp=d.aw-aw;return o});
console.log(tag,JSON.stringify(Object.assign(r,r2)));await p.close()}
console.log('ERR',errs);await b.close()})();
