// Bí Pháp đợt 1: nhận khi mời theo bậc, cộng bù save cũ, hiệu quả chỉ số, Sách triệu hồi Tối thượng, gift code
const {chromium}=require('playwright'),path=require('path');
(async()=>{const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+path.resolve(__dirname,'../code.html'));
const code=await p.evaluate(()=>__codec.encCode(123456,0,[[7,2],[8,500]]));
await p.goto('file://'+path.resolve(__dirname,'../../game/index.html'));await p.waitForTimeout(600);
const r=await p.evaluate(c=>{window.__c=c;return __game.ev(`(()=>{const g=__game,o={};S.gems=9999;S.hall=6;
 // mời: Bí Pháp theo bậc
 const b0=S.it.bp;g.doAct('sum','10');o.sum10={got:S.it.bp-b0,exp:lastPull.reduce((a,h)=>a+BPG[TIERS.indexOf(tierOf(h))],0)};
 // gift code: 2 sách Tối thượng + 500 Bí Pháp
 const b1=S.it.bp;redeem(window.__c);o.code={bkU:S.it.bkU,bp:S.it.bp-b1};
 // dùng sách Tối thượng
 const b2=S.it.bp;useBook('bkU');const h=lastPull[0];o.bkU={tier:tierOf(h)[1],pts:ptsSum(h),bp:S.it.bp-b2,left:S.it.bkU};
 useBook('bp');o.bpNotBook=S.it.bp;
 // hiệu quả cấp 100 mọi Bí Pháp
 const x=S.hunters[0];recalc(x);const s0={hp:x.mx.hp,sat:x.mx.sat,atk:x.atk,def:x.def,crit:x.crit,aspd:x.aspd,eva:x.eva,spd:x.spdB,dr:drn(x,'satD')};
 x.bp={};for(const q of BP)x.bp[q[0]]=100;recalc(x);const s1={hp:x.mx.hp,sat:x.mx.sat,atk:x.atk,def:x.def,crit:x.crit,aspd:x.aspd,eva:x.eva,spd:x.spdB,dr:drn(x,'satD')};
 o.eff={};for(const k in s0)o.eff[k]=k=='crit'||k=='eva'?+(s1[k]-s0[k]).toFixed(2):+(s1[k]/s0[k]).toFixed(4);
 o.cost=[1,25,26,50,51,75,76,100].map(l=>bpC(l-1));let t=0;for(let l=0;l<100;l++)t+=bpC(l);o.total=t;
 return o})()`)},code);
console.log(JSON.stringify(r,null,1));
// save cũ chưa có Bí Pháp → cộng bù
const rr=await p.evaluate(()=>{const g=__game;g.ev('save()');const k='thitran-thosan-v2',o=JSON.parse(localStorage.getItem(k));delete o.bpInit;o.it.bp=0;localStorage.setItem(k,JSON.stringify(o));Storage.prototype.setItem=()=>{};
 return o.hunters.length+o.room.length});
await p.reload();await p.waitForTimeout(700);
console.log('retro',rr,await p.evaluate(()=>({bp:__game.S.it.bp,log:__game.S.log.find(l=>l.includes('nhận bù'))})));
await p.evaluate(()=>__game.doAct('tab','store'));await p.waitForTimeout(400);await p.getByText('Vật phẩm',{exact:true}).click();await p.waitForTimeout(400);console.log('kho',await p.evaluate(()=>['Bí Pháp','Sách triệu hồi Tối thượng'].map(t=>document.querySelector('#side,body').innerText.includes(t))));await p.screenshot({path:(process.env.OUT||'.')+'/bp_itm.png'});
console.log('ERR',errs);await b.close()})();
