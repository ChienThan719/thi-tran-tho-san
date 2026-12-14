// Rương boss: 5% ra thêm 1 lõi của boss khác; Sổ tay vũ khí bậc 6 (20 ô): mở ô lần đầu +20 💎, đủ 4 ô một nghề +3% công nghề đó; save cũ tự ghi vũ khí bậc 6 đang có (env OUT)
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const O=process.env.OUT||'.';const errs=[];
for(const [vw,vh,tag] of [[390,844,'phone'],[1024,1366,'ipad']]){const p=await b.newPage({viewport:{width:vw,height:vh},deviceScaleFactor:2});p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+require('path').resolve(__dirname,'../../game/index.html'));await p.waitForTimeout(800);
const r=await p.evaluate(()=>{const g=__game,S=g.S,o={},E=s=>g.ev(s);S.gems=999;S.hall=5;g.doAct('sum','10');g.doAct('close');S.D=6;S.maxD=6;S.bl=S.bl||{};S.bl.smith=5;
 // lõi khác
 for(const k of['wc0','wc1','wc2','wc3'])S.it[k]=0;S.it.wbc2=4000;E('wbOpen')('wbc2',4000);o.own=S.it.wc2;o.other=S.it.wc0+S.it.wc1+S.it.wc3;o.otherPct=+(o.other/40).toFixed(2);o.ownPct=+(o.own/40).toFixed(2);o.spread=[S.it.wc0,S.it.wc1,S.it.wc3].every(v=>v>30);
 // sổ tay
 const give=c=>{for(const[k,n]of E('w6Rc')(c)){if(k.includes('|'))S.mat[k]=(S.mat[k]||0)+n;else S.it[k]=(S.it[k]||0)+n}};
 S.w6b={};const h=S.hunters.find(x=>x.cls=='mag')||S.hunters[0];h.cls='mag';g.recalc(h);const a0=h.atk;
 let gm=S.gems;give(0);E('craft6')(0,'mag');o.g1=S.gems-gm;gm=S.gems;give(0);E('craft6')(0,'mag');o.g2=S.gems-gm;
 for(const c of[1,2]){give(c);E('craft6')(c,'mag')}o.row3=E('w6Row')('mag');g.recalc(h);o.atk3=h.atk==a0;
 give(3);E('craft6')(3,'mag');o.row4=E('w6Row')('mag');o.cnt=E('w6Cnt20')();o.atkUp=+(h.atk/a0).toFixed(3);
 const other=S.hunters.find(x=>x.cls!='mag');if(other){const b0=other.atk;g.recalc(other);o.otherSame=other.atk==b0}
 // UI
 g.doAct('ftab','craft');return o});
await p.evaluate(()=>{const g=__game;g.doAct('forge');g.doAct('fcat','wpn');g.doAct('ftier','6');g.doAct('w6v','book')});await p.waitForTimeout(500);
const ui=await p.evaluate(()=>{const t=document.body.innerText;return{book:t.includes('Sổ tay vũ khí bậc 6'),on:document.querySelectorAll('.w6c.on').length,all:document.querySelectorAll('.w6c').length}});
await p.screenshot({path:O+'/t79_'+tag+'.png'});
// backfill: save cũ có vũ khí bậc 6 nhưng chưa có sổ tay
const bf=await p.evaluate(()=>{const g=__game,S=g.S;const w=g.ev("makeItem({z:2,tier:6,slot:'wpn',cls:'arc'})");w.wc=2;w.u=60;S.inv.push(w);const s=JSON.parse(JSON.stringify(S));delete s.w6b;localStorage.setItem('thitran-thosan-v2',JSON.stringify(s));return 1});
await p.reload();await p.waitForTimeout(800);
const r2=await p.evaluate(()=>{const S=__game.S;return{arc2:!!(S.w6b&&S.w6b.arc2),mag0:!!(S.w6b&&S.w6b.mag0)}});
console.log(tag,JSON.stringify({...r,...ui,...r2}));
const bad=[];if(r.ownPct<12.5||r.ownPct>17.5)bad.push('own');if(r.otherPct<3.8||r.otherPct>6.2||!r.spread)bad.push('other');if(r.g1!=20||r.g2!=0)bad.push('gems');if(r.row3||!r.atk3||!r.row4||r.cnt!=4||Math.abs(r.atkUp-1.03)>.005)bad.push('row');if(r.otherSame===false)bad.push('otherCls');
if(!ui.book||ui.on!=4||ui.all!=20)bad.push('ui');if(!r2.arc2||!r2.mag0)bad.push('backfill');if(bad.length)console.log('ERR ['+bad.join(',')+']');await p.close()}
if(errs.length)console.log('Error',errs);await b.close()})();
