// Khung trang bị gọn hơn + chân dung thợ săn có hoạt ảnh đứng chờ (thở) ở thẻ và danh sách (env OUT)
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const O=process.env.OUT||'.';const errs=[];
for(const [vw,vh,tag] of [[390,844,'phone'],[1024,1366,'ipad']]){const p=await b.newPage({viewport:{width:vw,height:vh},deviceScaleFactor:2});p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{let s=5;Math.random=()=>(s=(s*16807)%2147483647)/2147483647;Storage.prototype.setItem=function(){}});
await p.goto('file://'+require('path').resolve(__dirname,'../../game/index.html'));await p.waitForTimeout(700);
const snap=sel=>p.evaluate(sel=>{const c=document.querySelector(sel);return c?c.toDataURL():''},sel);
await p.evaluate(()=>{const g=__game,S=g.S;S.gems=999;for(let i=0;i<3;i++)g.doAct('sum','1');g.doAct('close');g.openTab('hunters',1);g.ev("tabH=''");g.ev('renderTab()')});
await p.waitForTimeout(300);const a1=await snap('#tab canvas[data-h]');await p.waitForTimeout(350);const a2=await snap('#tab canvas[data-h]');
await p.evaluate(()=>{const g=__game;g.ev('closeSheet()');g.doAct('card',g.S.hunters[0].id);g.ev("ctab='eq'");g.ev('renderCard()')});
await p.waitForTimeout(300);const c1=await snap('#mc .doll canvas');await p.waitForTimeout(350);const c2=await snap('#mc .doll canvas');
const r=await p.evaluate(()=>{const d=document.querySelector('#mc .doll'),s=[...d.querySelectorAll('.slot')].map(e=>e.getBoundingClientRect()),c=d.querySelector('canvas').getBoundingClientRect(),D=d.getBoundingClientRect();
 const ov=(a,b)=>!(a.right<=b.left||b.right<=a.left||a.bottom<=b.top||b.bottom<=a.top);let n=0;for(let i=0;i<s.length;i++)for(let j=i+1;j<s.length;j++)if(ov(s[i],s[j]))n++;
 return {dollH:Math.round(D.height),slotOverlap:n,inside:s.every(x=>x.top>=D.top-1&&x.bottom<=D.bottom+1),canvas:Math.round(c.width)+'x'+Math.round(c.height)}});
r.listAnim=!!a1&&a1!=a2;
r.standInFight=await p.evaluate(()=>{const g=__game,h=g.S.hunters[0],c=document.createElement('canvas');c.style.cssText='width:90px;height:110px;position:fixed;left:0;top:0';document.body.appendChild(c);const pn=performance.now;performance.now=()=>1000;const port=g.ev('portrait');
 h.atkT=0;port(c,h,1.9);const u0=c.toDataURL();h.atkT=.3;h.atkD=.6;h.inv=1;port(c,h,1.9);const u1=c.toDataURL();h.atkT=0;h.inv=0;performance.now=pn;c.remove();return u0==u1});r.cardAnim=!!c1&&c1!=c2;
await p.screenshot({path:O+'/doll_'+tag+'.png'});console.log(tag,JSON.stringify(r));await p.close()}
console.log('ERR',errs);await b.close()})();
