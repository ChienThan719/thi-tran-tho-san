// Thú cưng: trứng chỉ rơi ở Ngục (2%/tầng, Chúa Ngục 100%), ấp 30 phút (xong ngay 1💎/phút), 5 loài × 3 độ hiếm (70/25/5), mỗi thợ săn 1 con, ghép 3 cùng loài cùng độ hiếm lên 1 bậc, thú đi theo trên bản đồ (env OUT)
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const O=process.env.OUT||'.';const errs=[];
for(const [vw,vh,tag] of [[390,844,'phone'],[1024,1366,'ipad']]){const p=await b.newPage({viewport:{width:vw,height:vh},deviceScaleFactor:2});p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{Storage.prototype.setItem=function(){}});
await p.goto('file://'+require('path').resolve(__dirname,'../../game/index.html'));await p.waitForTimeout(800);
const r=await p.evaluate(()=>{const g=__game,S=g.S,o={};S.gems=999;S.hall=5;g.doAct('sum','10');g.doAct('close');
 o.petsJs=typeof PET=='object'&&Object.keys(PET.f).length;
 // độ hiếm và loài
 const c=[0,0,0],sp={};for(let i=0;i<20000;i++){const q=g.ev('petRoll()');c[q.r]++;sp[q.s]=(sp[q.s]||0)+1}o.rar=c.map(v=>Math.round(v/200));o.species=Object.keys(sp).length;
 // trứng từ Chúa Ngục
 g.ev('petEgg')('test');o.eggs=S.eggs.length;o.hatchMin=Math.round((S.eggs[0].e-Date.now())/6e4);o.skipCost=g.ev('petSkC')(S.eggs[0]);
 const gm=S.gems;g.doAct('petegg','0');o.skipPaid=gm-S.gems;o.eggsAfter=S.eggs.length;o.pets=S.pets.length;
 // tự nở khi hết giờ
 g.ev('petEgg')('t2');S.eggs[0].e=Date.now()-1;g.ev('petT=0');g.ev('petTick(0.1)');o.autoHatch=S.pets.length==2&&S.eggs.length==0;
 // gắn và chỉ số
 S.pets=[{id:901,s:'wolf',r:1,h:null},{id:902,s:'owl',r:2,h:null},{id:903,s:'rab',r:0,h:null}];
 const h=S.hunters[0],h2=S.hunters[1];g.recalc(h);const a0=h.atk,c0=h.crit,s0=h.spdB;
 g.doAct('petfor',String(h.id));g.doAct('petset','901');g.recalc(h);o.atkUp=+(h.atk/a0).toFixed(2);
 g.doAct('petset','902');o.oneOnly=S.pets.filter(p=>p.h===h.id).length;g.recalc(h);o.critUp=+(h.crit-c0).toFixed(1);o.atkBack=h.atk==a0;
 g.doAct('petfor',String(h2.id));g.doAct('petset','902');o.moved=S.pets.find(p=>p.id==902).h===h2.id;g.recalc(h);o.critBack=h.crit==c0;
 g.doAct('petfor',String(h.id));g.doAct('petset','903');g.recalc(h);o.spdUp=+(h.spdB/s0).toFixed(2);g.doAct('petoff','903');g.recalc(h);o.offOk=h.spdB==s0;
 // ghép
 S.pets.push({id:904,s:'cat',r:0,h:null},{id:905,s:'cat',r:0,h:null},{id:906,s:'cat',r:0,h:h.id});
 g.doAct('petmg','cat|0');o.armed=S.pets.filter(p=>p.s=='cat').length;g.doAct('petmg','cat|0');const cats=S.pets.filter(p=>p.s=='cat');o.merged=cats.length==1&&cats[0].r==1;o.keepHolder=cats[0].h===h.id;
 S.pets.push({id:907,s:'cat',r:2,h:null},{id:908,s:'cat',r:2,h:null},{id:909,s:'cat',r:2,h:null});g.doAct('petmg','cat|2');g.doAct('petmg','cat|2');o.noLegendMerge=S.pets.filter(p=>p.s=='cat'&&p.r==2).length==3;
 // rơi trứng ở Ngục
 const src=g.ev('dgClear.toString()');o.dgHook=src.includes('PEGG')&&g.ev('dgDrop.toString()').includes("petEgg('Chúa Ngục')");o.peg=g.ev('PEGG');
 // không rơi ngoài Ngục
 o.fieldNoEgg=!g.ev('kill.toString()').includes('petEgg');
 // thợ săn rời đi thì tháo thú
 S.pets.push({id:910,s:'tur',r:0,h:99999});g.ev('petT=0');g.ev('petTick(0.1)');o.orphan=S.pets.find(p=>p.id==910).h===null;
 S.eggs=[{id:950,e:Date.now()+20*60e3}];
 for(const x of S.hunters.slice(0,5)){x.st='idle';x.sc=0}
 g.doAct('petfor',String(h.id));return o});
await p.waitForTimeout(500);await p.screenshot({path:O+'/pet_'+tag+'.png'});
await p.evaluate(()=>{const g=__game,S=g.S;g.doAct('close');const hs=S.hunters.slice(0,5);S.pets=[{id:1,s:'wolf',r:2,h:hs[0].id},{id:2,s:'cat',r:1,h:hs[1].id},{id:3,s:'rab',r:0,h:hs[2].id},{id:4,s:'tur',r:1,h:hs[3].id},{id:5,s:'owl',r:2,h:hs[4].id}];
 hs.forEach((x,i)=>{x.st='idle';x.path=[];x.sc=0;x.x=420+i*90;x.y=540;x._pt=null});const c=g.cam();c.x=1300+600;c.y=700+520;c.z=2.2;g.ev('follow=null')});
await p.waitForTimeout(700);await p.screenshot({path:O+'/petmap_'+tag+'.png'});
console.log(tag,JSON.stringify(r));await p.close()}
console.log('ERR',errs);await b.close()})();
