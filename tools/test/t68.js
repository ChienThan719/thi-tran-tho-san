// Lưu bền + nhắc sao lưu 7 ngày; Đội hình Ngục Sâu đặt sẵn (3 đội, lưu/chọn); ghim thợ săn lên đầu, sắp xếp theo Sát thương (env OUT)
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const O=process.env.OUT||'.';const errs=[];
for(const [vw,vh,tag] of [[390,844,'phone'],[1024,1366,'ipad']]){const p=await b.newPage({viewport:{width:vw,height:vh},deviceScaleFactor:2});p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{Storage.prototype.setItem=function(){}});
await p.goto('file://'+require('path').resolve(__dirname,'../../game/index.html'));await p.waitForTimeout(800);
const r=await p.evaluate(()=>{const g=__game,S=g.S,o={};S.gems=999;g.doAct('sum','10');g.doAct('close');S.hall=5;
 // backup reminder
 S.bkS=Date.now()-8*864e5;S.bkT=0;g.ev('hud()');o.due=g.ev('bkDue()');o.dot=document.getElementById('bSet').classList.contains('new');g.ev('bkDone()');g.ev('hud()');o.dueAfter=g.ev('bkDue()');o.dotAfter=document.getElementById('bSet').classList.contains('new');
 g.openTab('set',1);g.ev("tabH=''");g.ev('renderTab()');o.setTxt=/Lần sao lưu gần nhất: hôm nay/.test(document.getElementById('tab').textContent)&&/Lưu bền trên máy/.test(document.getElementById('tab').textContent);
 // dungeon presets
 S.D=2;const ids=S.hunters.slice(0,3).map(h=>h.id);S.dg.team=[...ids];g.openTab('dg',1);g.ev("tabH=''");g.ev('renderTab()');o.preBoxes=document.querySelectorAll('#tab .dgpi').length;
 g.doAct('dgps','0');o.saved=JSON.stringify(S.dg.pre[0])==JSON.stringify(ids);S.dg.team=[];g.doAct('dgpl','0');o.loaded=JSON.stringify(S.dg.team)==JSON.stringify(ids);
 S.dg.team=[ids[0]];g.doAct('dgps','0');o.needConfirm=S.dg.pre[0].length==3;g.doAct('dgps','0');o.overwrote=S.dg.pre[0].length==1;
 // pin + sort
 const last=S.hunters[S.hunters.length-1];g.doAct('pin',''+last.id);g.openTab('hunters',1);g.ev("tabH=''");g.ev('renderTab()');const first=document.querySelector('#tab .hc .nm');o.pinFirst=first&&first.textContent.includes(last.name)&&first.textContent.startsWith('★');
 g.ev('sortM=4');g.ev("tabH=''");g.ev('renderTab()');o.sortLabel=document.getElementById('tab').textContent.includes('⇅ Sát thương');
 g.ev("tabH=''");g.ev('renderTab()');return o});
await p.waitForTimeout(300);await p.screenshot({path:O+'/pin_'+tag+'.png'});
await p.evaluate(()=>{const g=__game;g.openTab('dg',1);g.ev("tabH=''");g.ev('renderTab()')});await p.waitForTimeout(300);await p.screenshot({path:O+'/dgp_'+tag+'.png'});
console.log(tag,JSON.stringify(r));await p.close()}
console.log('ERR',errs);await b.close()})();
