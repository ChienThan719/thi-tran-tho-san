// Quyên góp 1.000/10.000/100.000/1.000.000 + "Góp đủ cho Lò rèn"; Lò rèn mở đúng tab (bản đồ/Kho → Chế tạo, nút trên món đồ → đúng tab, Rèn vũ khí/giáp từ thẻ thợ săn → đúng loại) và cuộn lên đầu (env OUT)
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const O=process.env.OUT||'.';const errs=[];
for(const [vw,vh,tag] of [[390,844,'phone'],[1024,1366,'ipad']]){const p=await b.newPage({viewport:{width:vw,height:vh},deviceScaleFactor:2});p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{Storage.prototype.setItem=function(){}});
await p.goto('file://'+require('path').resolve(__dirname,'../../game/index.html'));await p.waitForTimeout(800);
const E=s=>p.evaluate(s);const st=()=>p.evaluate(()=>{const mb=document.querySelector('#mc .mb')||document.querySelector('.mb');return mb?mb.scrollTop:-1});
const ftab=()=>p.evaluate(()=>__game.ev('ftab+"|"+fcat'));
await E(()=>{const g=__game,S=g.S;S.gems=999;S.hall=5;g.doAct('sum','10');g.doAct('close');S.gold=5e6;S.bl.smith=5;S.it.ens=99;});
const o={};
// nút trên món đồ → đúng tab, cuộn đầu
await E(()=>{const g=__game,S=g.S,h=S.hunters[0];const it=g.ev("makeItem({z:0,tier:1,slot:'arm'})");h.eq.arm=it;g.recalc(h);h.gold=10;g.doAct('ftab','than');g.doAct('forge')});await p.waitForTimeout(300);
await E(()=>{const m=document.querySelector('.mb');if(m)m.scrollTop=400});
await E(()=>{const g=__game,h=g.S.hunters[0];g.doAct('enOpen',String(h.eq.arm.id));g.S.sgOn=false;for(let i=0;i<2400&&h.st!='call';i++)g.tick(.05);h.gold=10;g.doAct('svo',String(h.id))});await p.waitForTimeout(300);o.en=await ftab();o.enTop=await st();
// thiếu vàng → nút Góp trong lò (tab Nâng cấp; cường hóa chỉ tốn đá nên không cần góp)
await E(()=>{const g=__game,h=g.S.hunters[0];g.doAct('ftab','up');g.ev('upSel='+h.eq.arm.id);h.gold=10;g.ev("modH=''")});await p.waitForTimeout(300);
await p.waitForSelector('[data-act=fdon]',{timeout:3000}).catch(()=>{});// chờ vẽ lại (máy bận có thể chậm hơn 300 ms)
o.fdonBtn=await E(()=>!!document.querySelector('[data-act=fdon]'));
const g0=await E(()=>__game.S.gold);await E(()=>{document.querySelector('[data-act=fdon]').click()});await p.waitForTimeout(200);
o.fdon=await E(()=>{const S=__game.S,h=S.hunters[0],c=h.eq.arm.p;return h.gold>=c&&h.gold-c<1});
o.paid=await E(()=>__game.S.gold)<g0;
// đổi tab → cuộn đầu
await E(()=>{const m=document.querySelector('.mb');if(m)m.scrollTop=400;__game.doAct('ftab','than')});await p.waitForTimeout(300);o.tabTop=await st();
// bản đồ → Chế tạo
await E(()=>{__game.doAct('cclose');__game.doAct('fOpen','')});await p.waitForTimeout(300);o.map=await ftab();
// Rèn giáp từ thẻ thợ săn
await E(()=>{__game.doAct('cclose');__game.doAct('fOpen','armor')});await p.waitForTimeout(300);o.armor=await ftab();
await E(()=>{__game.doAct('cclose');__game.doAct('fOpen','wpn')});await p.waitForTimeout(300);o.wpn=await ftab();
// thẻ thợ săn: nút Rèn + quyên góp
await E(()=>{const g=__game,S=g.S,h=S.hunters[0];g.doAct('cclose');g.ev('sel=S.hunters[0]');g.doAct('card',String(h.id));g.doAct('ctab','eq');g.doAct('eqcat','armor')});await p.waitForTimeout(400);
o.rèn=await E(()=>!!document.querySelector('[data-act=fOpen][data-v=armor]'));
await E(()=>{const g=__game,S=g.S,h=S.hunters[0];g.ev('ftab="up"');g.ev('upSel='+h.eq.arm.id);h.gold=0;g.doAct('ctab','mng')});await p.waitForTimeout(300);
o.don=await E(()=>[...document.querySelectorAll('[data-act=don]')].map(b=>b.textContent).join('|'));
await p.screenshot({path:O+'/t85_'+tag+'.png'});
console.log(tag,JSON.stringify(o));
const bad=[];if(!o.don.includes('Góp đủ cho Lò rèn'))bad.push('cardfdon');if(o.en!='enh|'+o.en.split('|')[1]||o.enTop!=0)bad.push('en');if(!o.fdonBtn||!o.fdon||!o.paid)bad.push('fdon');if(o.tabTop!=0)bad.push('tab');if(!o.map.startsWith('craft'))bad.push('map');if(o.armor!='craft|armor'||o.wpn!='craft|wpn')bad.push('cat');if(!o.rèn)bad.push('renbtn');if(!o.don.includes('1.000.000')||!o.don.includes('10.000'))bad.push('don');
if(bad.length)console.log('ERR ['+bad.join(',')+']');await p.close()}
if(errs.length)console.log('Error',errs);await b.close()})();
