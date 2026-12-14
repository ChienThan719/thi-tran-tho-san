// Danh hiệu: top 1–3 bảng vinh danh (🥇🥈🥉 Đệ Nhất/Nhị/Tam Thị Trấn), top 1 sát thương boss tuần trước (🌟 Huyền Thoại Diệt Boss); hiện trên bản đồ, thẻ thợ săn, chi tiết và bảng vinh danh; chỉ để trưng (env OUT)
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const O=process.env.OUT||'.';const errs=[];
for(const [vw,vh,tag] of [[390,844,'phone'],[1024,1366,'ipad']]){const p=await b.newPage({viewport:{width:vw,height:vh},deviceScaleFactor:2});p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{Storage.prototype.setItem=function(){}});
await p.goto('file://'+require('path').resolve(__dirname,'../../game/index.html'));await p.waitForTimeout(800);
const r=await p.evaluate(()=>{const g=__game,S=g.S,o={},E=s=>g.ev(s);S.gems=999;S.hall=5;g.doAct('sum','10');g.doAct('close');S.D=6;S.maxD=6;
 const H=S.hunters;const st=h=>[h.atk,h.def,h.crit,h.mx.hp].join();const before=H.slice(0,4).map(st);
 S.hof={t:Date.now(),ids:[H[0].id,H[1].id,H[2].id,H[3].id],pct:{}};E('hofApply')();
 const W=E('wbEnsure')();W.top={id:H[0].id,n:H[0].name,v:1e6};
 const T=h=>E('ttls')(h).map(t=>t[0]);o.t0=T(H[0]);o.t1=T(H[1]);o.t2=T(H[2]);o.t3=T(H[3]);
 for(const h of H.slice(0,4))g.recalc(h);o.same=H.slice(0,4).map(st).join('|')==before.join('|');
 o.hof=E('hofCard')().includes('Đệ Nhì')||E('hofCard')().includes('Đệ Nhị Thị Trấn');
 // tuần sau nữa: mất danh hiệu boss
 W.wk=W.wk-1;o.oldWeek=T(H[0]);W.wk=W.wk+1;
 g.ev('sel=S.hunters[0]');g.ev('follow=S.hunters[0]');return o});
await p.waitForTimeout(1500);await p.screenshot({path:O+'/t80_map_'+tag+'.png'});
await p.evaluate(()=>{__game.ev("card=S.hunters[0];modH=''");__game.doAct('card',String(__game.S.hunters[0].id))});await p.waitForTimeout(500);
const ui=await p.evaluate(()=>document.body.innerText.includes('Huyền Thoại Diệt Boss')&&document.body.innerText.includes('Đệ Nhất Thị Trấn'));
await p.screenshot({path:O+'/t80_card_'+tag+'.png'});
console.log(tag,JSON.stringify({...r,ui}));
const bad=[];if(r.t0.join()!='🌟 Huyền Thoại Diệt Boss,🥇 Đệ Nhất Thị Trấn'||r.t1.join()!='🥈 Đệ Nhị Thị Trấn'||r.t2.join()!='🥉 Đệ Tam Thị Trấn'||r.t3.length)bad.push('ttl');if(!r.same)bad.push('stats');if(!r.hof)bad.push('hof');if(r.oldWeek.includes('🌟 Huyền Thoại Diệt Boss'))bad.push('week');if(!ui)bad.push('ui');
if(bad.length)console.log('ERR ['+bad.join(',')+']');await p.close()}
if(errs.length)console.log('Error',errs);await b.close()})();
