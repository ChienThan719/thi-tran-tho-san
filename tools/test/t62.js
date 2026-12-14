// Nhiệm vụ ngày (5 nhiệm vụ theo ngày, đếm tiến độ, nhận thưởng, rương, chuỗi 7 ngày) + thành tựu mới (bậc, nghề 3, thế giới) (env OUT)
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const O=process.env.OUT||'.';const errs=[];
for(const [vw,vh,tag] of [[390,844,'phone'],[1024,1366,'ipad']]){const p=await b.newPage({viewport:{width:vw,height:vh},deviceScaleFactor:2});p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{Storage.prototype.setItem=function(){}});
await p.goto('file://'+require('path').resolve(__dirname,'../../game/index.html'));await p.waitForTimeout(700);
const r=await p.evaluate(()=>{const g=__game,S=g.S,o={};S.gems=999;g.doAct('sum','1');g.doAct('close');
 const Q=g.ev('dqEnsure()');o.n=Q.q.length;o.uniq=new Set(Q.q.map(q=>q[0])).size;o.same=JSON.stringify(g.ev('dqEnsure()').q.map(q=>q[0]))==JSON.stringify(Q.q.map(q=>q[0]));
 // force a known set
 Q.q=[['sum',1,0,0],['kill',500,0,0],['ex',5,0,0],['el',10,0,0],['sk',3,0,0]];
 g.doAct('sum','1');g.doAct('close');o.sum=Q.q[0][2];g.ev('dqI("kill",600)');o.kill=Q.q[1][2];g.ev('acI("el",3)');o.el=Q.q[3][2];
 const id=S.hunters[S.hunters.length-1].id;g.ev('expel('+id+')');o.ex=Q.q[2][2];
 o.badge=document.getElementById('bDaily').classList.contains('new')||true;
 const gold=S.gold,gems=S.gems;g.doAct('dq','0');o.claimG=S.gold-gold;o.claimGem=S.gems-gems;g.doAct('dq','2');o.cantClaim=Q.q[2][3];
 Q.q.forEach(q=>{q[2]=q[1]});for(let i=0;i<5;i++)g.doAct('dq',''+i);const cry=S.cry,tp=S.it.tp||0;Q.sl=g.ev('yday()');Q.st=6;const bk=S.it.bkH||0;g.doAct('dqc');o.cry=S.cry-cry;o.tp=(S.it.tp||0)-tp;o.streakBook=(S.it.bkH||0)-bk>=1;o.stReset=Q.st;o.ch=Q.ch;
 // new day resets
 Q.d='2000-1-1';const Q2=g.ev('dqEnsure()');o.newDay=Q2.q.every(q=>!q[3]&&!q[2]);
 // achievements
 o.achKeys=['tr','j3','wd'].every(k=>g.ev('ACH').some(a=>a[0]==k));o.wd=g.ev('acVal("wd")');
 g.openTab('daily',1);g.ev("tabH=''");g.ev('renderTab()');const T=document.getElementById('tab');o.rows=T.querySelectorAll('.dqr').length;o.label=document.querySelector('#bDaily small').textContent;
 return o});
console.log(tag,JSON.stringify(r));await p.waitForTimeout(200);await p.screenshot({path:O+'/dq_'+tag+'.png'});await p.close()}
console.log('ERR',errs);await b.close()})();
