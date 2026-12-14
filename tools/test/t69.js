// Ngày đêm (20 phút: 14 ngày + 6 đêm; đêm quái máu/công ×1,2, rơi đồ ×1,3; lớp tối + đèn), quan hệ thợ săn (500 điểm cùng hạ quái = bạn, +5% công mỗi bạn cùng bãi, tối đa 3) (env OUT)
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const O=process.env.OUT||'.';const errs=[];
for(const [vw,vh,tag] of [[390,844,'phone'],[1024,1366,'ipad']]){const p=await b.newPage({viewport:{width:vw,height:vh},deviceScaleFactor:2});p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{Storage.prototype.setItem=function(){}});
await p.goto('file://'+require('path').resolve(__dirname,'../../game/index.html'));await p.waitForTimeout(800);
const r=await p.evaluate(()=>{const g=__game,S=g.S,o={};S.gems=999;S.hall=5;g.doAct('sum','10');g.doAct('close');
 S.dayT=100;o.day=[g.ev('isNight()'),g.ev('nightM()'),+g.ev('dropM()').toFixed(2),g.ev('darkA()')];
 S.dayT=900;o.night=[g.ev('isNight()'),g.ev('nightM()'),+(g.ev('dropM()')/g.ev('evD()')).toFixed(2),g.ev('darkA()')];
 S.dayT=845;o.dusk=+g.ev('darkA()').toFixed(2);S.dayT=1195;o.dawn=+g.ev('darkA()').toFixed(2);S.dayT=1200+10;o.wrap=[g.ev('isNight()'),+g.ev('darkA()').toFixed(2)];
 // night spawn stronger
 const MR=Math.random;Math.random=()=>.5;S.dayT=100;g.ev('spawnMon(0)');const md=g.mons[g.mons.length-1];S.dayT=900;g.ev('spawnMon(0)');const mn=g.mons[g.mons.length-1];Math.random=MR;o.hpRatio=+(mn.mhp/md.mhp).toFixed(2);o.spawnRatio=+(mn.atk/md.atk/(mn.mhp/md.mhp)).toFixed(2);o.atkRatio=+(mn.atk/md.atk).toFixed(2);
 g.ev('hud()');o.hud=document.getElementById('dnn').textContent;
 // friendship
 const [a,c,d,e]=S.hunters;g.ev('frShare(__game.S.hunters.slice(0,2))');o.frPts=S.fr[g.ev('frK('+a.id+','+c.id+')')];S.fr[g.ev('frK('+a.id+','+c.id+')')]=499;g.ev('frShare(__game.S.hunters.slice(0,2))');o.friends=g.ev('frOf(__game.S.hunters[0])').map(x=>x.name).includes(c.name);
 for(const x of[d,e])S.fr[g.ev('frK('+a.id+','+x.id+')')]=500;for(const x of[a,c,d,e]){x.st='hunt';x.zone=0;x.sc=1;x.dead=false}g.ev('frT=0');g.ev('frTick(1)');o.frN=a.frN;const base=a.atk;o.atkMul=+(g.ev('atkE(__game.S.hunters[0])')/base).toFixed(2);
 g.doAct('card',a.id);o.cardFr=/🤝 Bạn: .*đang săn cùng 3 bạn: \+15% công/.test(document.getElementById('mc').textContent);g.doAct('cclose');
 S.dayT=950;return o});
await p.waitForTimeout(400);await p.screenshot({path:O+'/night_'+tag+'.png'});
console.log(tag,JSON.stringify(r));await p.close()}
console.log('ERR',errs);await b.close()})();
