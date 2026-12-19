// Lò rèn tốn vàng của thợ săn đang mặc (Thần, nâng cấp, tiềm ẩn; cường hóa chỉ tốn đá nên đồ trong Kho/thợ săn hết vàng vẫn cường hóa được); đồ trong Kho phải trang bị trước (trừ cường hóa); thiếu vàng không lấy vàng thị trấn; nút Thu hồi về kho (env OUT)
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const O=process.env.OUT||'.';const errs=[];
for(const [vw,vh,tag] of [[390,844,'phone'],[1024,1366,'ipad']]){const p=await b.newPage({viewport:{width:vw,height:vh},deviceScaleFactor:2});p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{Storage.prototype.setItem=function(){}});
await p.goto('file://'+require('path').resolve(__dirname,'../../game/index.html'));await p.waitForTimeout(800);
const r=await p.evaluate(()=>{const g=__game,S=g.S,o={},E=s=>g.ev(s);S.gems=999;S.hall=5;g.doAct('sum','10');g.doAct('close');S.D=6;S.maxD=6;S.bl.smith=5;
 S.it.ens=999;S.it.ups=99;S.it.th1=9;S.it.vtr=9;for(const k in S.mat)S.mat[k]=9999;for(let z=0;z<3;z++)for(let mi=0;mi<2;mi++)for(let t=0;t<6;t++)for(const k of[0,1,2])S.mat[E('mkey')(z,mi,k,t)]=9999;
 const it=E("makeItem({z:0,tier:1,slot:'arm'})");S.inv.push(it);S.gold=1e9;
 o.kho=E('enChk')(it);
 const h=S.hunters[0];h.eq.arm=it;S.inv=S.inv.filter(x=>x!==it);g.recalc(h);h.gold=0;o.poor=E('enChk')(it);
 const G0=S.gold;h.gold=1e6;const hg=h.gold,c=E('enCost')(it).g;E('enGo')(it.id);o.enHunter=hg-h.gold==c;o.enTown=S.gold==G0;
 // nâng cấp
 const hg2=h.gold;E('upGo')(it.id);o.up=hg2-h.gold>0&&S.gold==G0;
 // thần
 it.en=20;const hg3=h.gold;E('thGo')(it.id);o.th=hg3-h.gold>0&&S.gold==G0;
 // tiềm ẩn
 it.tier=5;const hg4=h.gold;E('potGo')(it.id);o.pot=hg4-h.gold>0&&S.gold==G0;
 // thu hồi
 const inv0=S.inv.length;g.doAct('idret',String(it.id));o.ret=!h.eq.arm&&S.inv.length==inv0+1&&S.inv.includes(it);o.retChk=E('potChk')(it);
 // giao diện: mặc lại, mở chi tiết
 h.eq.arm=it;S.inv=S.inv.filter(x=>x!==it);g.recalc(h);h.gold=12345;it.en=0;g.doAct('enOpen',String(it.id));g.S.sgOn=false;for(let i=0;i<2400&&h.st!='call';i++)g.tick(.05);h.gold=12345;g.doAct('svo',String(h.id));return o});
await p.waitForTimeout(500);const ui=await p.evaluate(()=>{const t=document.body.innerText;return t.includes('🔷')&&!t.includes(__game.S.hunters[0].name+': 12.345/')});await p.screenshot({path:O+'/t84_'+tag+'.png'});
await p.evaluate(()=>{__game.doAct('cclose');__game.doAct('idet',String(__game.S.hunters[0].eq.arm.id))});await p.waitForTimeout(400);const ui2=await p.evaluate(()=>document.body.innerText.includes('Thu hồi về kho'));
console.log(tag,JSON.stringify({...r,ui,ui2}));
const bad=[];if(r.kho!=='')bad.push('kho');if(r.poor!=='')bad.push('poor');if(!r.enHunter||!r.enTown)bad.push('en');if(!r.up)bad.push('up');if(!r.th)bad.push('th');if(!r.pot)bad.push('pot');if(!r.ret||r.retChk!='Trang bị cho thợ săn trước')bad.push('ret');if(!ui||!ui2)bad.push('ui');
if(bad.length)console.log('ERR ['+bad.join(',')+']');await p.close()}
if(errs.length)console.log('Error',errs);await b.close()})();
