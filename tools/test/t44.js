// Thế giới tới bậc 50: hệ số quái, Tinh anh/Thủ lĩnh tăng theo bậc, nguyên liệu hiếm tối đa 25%, mở bậc dừng ở 50 (env OUT)
const {chromium}=require('playwright'),path=require('path');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844},deviceScaleFactor:2});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{Storage.prototype.setItem=function(){}});
await p.goto('file://'+path.resolve(__dirname,'../../game/index.html'));await p.waitForTimeout(600);
const r=await p.evaluate(()=>__game.ev(`(()=>{const g=__game,o={};o.mul=[6,11,26,31,32,36,41,46,51].map(D=>[D-1,Math.round(mulD(D))]);
 // tỉ lệ tinh anh/thủ lĩnh: giả lập spawn với cờ pe/pb
 o.spawn={};for(const W of[0,10,25,50]){S.D=W+1;let e=0,l=0,N=2000;for(let i=0;i<N;i++){mons.length=0;for(let j=0;j<ZONES[0].mons.length;j++){const kc=S.kc['0-'+j]=S.kc['0-'+j]||{a:0,b:0};kc.pe=1;kc.pb=0}spawnMon(0);const m=mons[mons.length-1];if(m.type==1)e++;if(m.type==2)l++}
  // ngưỡng thủ lĩnh
  const kc=S.kc['0-0']||(S.kc['0-0']={a:0,b:0});kc.a=0;kc.b=0;kc.pb=0;let k=0;while(!kc.pb&&k<200){k++;kc.b++;if(kc.b>=Math.max(50,100-(S.D-1))){kc.pb=1}}
  o.spawn['w'+W]={elite:e/N,need:k}}
 // tỉ lệ thủ lĩnh riêng (không có cờ tinh anh)
 for(const W of[0,10,25,50]){S.D=W+1;let l=0,N=2000;for(let i=0;i<N;i++){mons.length=0;for(let j=0;j<ZONES[0].mons.length;j++){const kc=S.kc['0-'+j]=S.kc['0-'+j]||{a:0,b:0};kc.pe=0;kc.pb=1}spawnMon(0);if(mons[mons.length-1].type==2)l++}o.spawn['w'+W].leader=l/N}
 // trần tinh anh mỗi khu
 o.ecap={};for(const W of[0,10,30,50]){S.D=W+1;mons.length=0;for(let i=0;i<40;i++){for(let j=0;j<ZONES[0].mons.length;j++){const kc=S.kc['0-'+j]=S.kc['0-'+j]||{a:0,b:0};kc.pe=1;kc.pb=0}spawnMon(0)}o.ecap['w'+W]=mons.filter(m=>m.type==1).length}
 // nguyên liệu hiếm
 o.rare={};const h=S.hunters[0]||(g.doAct('sum','1'),g.doAct('close'),S.hunters[0]);for(const W of[5,20,30,50]){S.D=W+1;h.bag={};h.bf={};for(let i=0;i<4000;i++)kill(h,{z:0,mi:0,type:0,x:h.x,y:h.y,dm:{},name:'x',hp:0,mhp:1});const t=tierNow();o.rare['w'+W]=+(((h.bag[mkey(0,0,1,t)]||0)/4000)).toFixed(3)}
 // mở bậc
 S.D=50;S.maxD=50;S.cores[49]=1;S.bs={st:'cd',t:100};o.can50=canRaise();g.doAct('raise');o.after=S.D;S.cores[50]=1;o.can51=canRaise();
 return o})()`));
console.log(JSON.stringify(r));
const O=process.env.OUT;if(O){await p.evaluate(()=>{__game.doAct('tab','build')});await p.waitForTimeout(300);await p.screenshot({path:O+'/w50.png'})}
console.log('ERR',errs);await b.close()})();
