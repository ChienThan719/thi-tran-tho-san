// EXP còn 1% khi số lần thức tỉnh ≥ cấp thế giới (mọi nguồn, kể cả Thức tỉnh 5 ở thế giới Bậc 4); offline EXP 25%; Ngục Sâu không cho EXP, xong ngục (hoặc gục trong ngục) còn tối đa 1/10 thể lực và phải đi nghỉ
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const errs=[];
const p=await b.newPage({viewport:{width:1024,height:1366}});p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{Storage.prototype.setItem=function(){}});
await p.goto('file://'+require('path').resolve(__dirname,'../../game/index.html'));await p.waitForTimeout(800);
const o=await p.evaluate(()=>{const g=__game,S=g.S,ev=g.ev;S.gems=999;S.hall=5;g.doAct('sum','10');g.doAct('close');const h=S.hunters[0],r={};
 const xp=(aw,D,raw)=>{h.aw=aw;S.D=D;h.lv=10;h.xp=0;ev("gainXp")(h,100,raw);return Math.round(h.xp*100)/100};
 r.a1d1=xp(1,1);r.a1d2=xp(1,2);r.a0d1=xp(0,1);r.a5d5=xp(5,5);r.a5d6=xp(5,6);r.a3d2=xp(3,2);r.raw=xp(1,1,1);
 h.aw=0;S.D=1;
 r.of=ev('OFXP');r.ofSrc=ev('document.documentElement.innerHTML.includes("gainXp(h,r*mn*OFXP,1)")');
 r.dgXp=ev('dgKill.toString().includes("gainXp")');
 const a=S.hunters[1],c=S.hunters[2];S.dg.run={t:1,f:1,w:0,nw:1,st:'fight',tm:0};
 for(const x of [h,a,c]){x.sta=x.mx.sta;x.dg=true;x.need={}}c.sta=c.mx.sta*.05;h.st='hunt';
 ev('die')(a,{type:0,name:'x',dg:1});r.dieSta=+(a.sta/a.mx.sta).toFixed(3);
 ev('dgEnd')('quit');r.endSta=+(h.sta/h.mx.sta).toFixed(3);r.need=!!h.need.sta;r.low=+(c.sta/c.mx.sta).toFixed(3);r.goal=h.goal;
 return r});
// thợ săn về nghỉ ở nhà trọ
let inn=false;for(let i=0;i<120&&!inn;i++){inn=await p.evaluate(()=>{const g=__game,h=g.S.hunters[0];for(let k=0;k<20;k++)g.tick(.05);return h.goal=='inn'||h.inside=='inn'})}
o.inn=inn;console.log(JSON.stringify(o));
const ok=o.a1d1==1&&o.a1d2==100&&o.a0d1==100&&o.a5d5==1&&o.a5d6==100&&o.a3d2==1&&o.raw==100&&o.of==.25&&o.ofSrc&&o.dgXp===false&&o.dieSta==.1&&o.endSta==.1&&o.need&&o.low==.05&&o.inn;
console.log(ok?'OK':'ERR [t86]');for(const e of errs)console.log('ERR [page] '+e);await b.close()})();
