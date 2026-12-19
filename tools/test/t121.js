// Cường hóa chỉ tốn đá cường hóa: không vàng, không nguyên liệu, cho mọi đồ (cả đồ Ngục Sâu/Đai Địa Ngục, trước đây đòi nguyên liệu "khu 3" không tồn tại); đồ trong Kho cường hóa được; khung chỉ còn ô đá; thợ săn tự cường hóa (tới +5) dùng đá trong túi; điện thoại và iPad (env OUT = thư mục ảnh)
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const O=process.env.OUT||require('os').tmpdir();const errs=[];const bad=(c,m)=>{if(!c)errs.push(m)};
for(const [vw,vh,tag] of [[390,844,'phone'],[1024,1366,'ipad']]){const p=await b.newPage({viewport:{width:vw,height:vh}});p.on('pageerror',e=>errs.push(tag+' pageerror: '+e.message));
await p.addInitScript(()=>{Storage.prototype.setItem=function(){}});
await p.goto('file://'+require('path').resolve(__dirname,'../../game/index.html'));await p.waitForTimeout(800);
const r=await p.evaluate(()=>{const g=__game,S=g.S,ev=g.ev;S.sgOn=false;S.askF=false;S.D=4;S.maxD=4;S.hall=6;g.doAct('close');g.doAct('sum','1');g.doAct('close');
 S.bl=S.bl||{};S.bl.smith=5;S.mat={};const h=S.hunters[0];h.gold=5000;S.it.ens=999;
 const bt=ev("makeItem({slot:'belt',cls:null,z:3,tier:3})"),fo=ev("makeItem({slot:'glv',cls:null,z:0,tier:3})"),kv=ev("makeItem({slot:'arm',cls:null,z:1,tier:3})");h.eq.belt=bt;h.eq.glv=fo;S.inv.push(kv);g.recalc(h);
 const cs=[bt,fo,kv].map(i=>ev('enCost')(i)),chk=[bt,fo,kv].map(i=>ev('enChk')(i));const g0=h.gold,s0=S.it.ens;for(const i of[bt,fo,kv])ev('enGo')(i.id);const en=[bt.en||0,fo.en||0,kv.en||0],gd=g0-h.gold,st=s0-S.it.ens;
 // thợ săn tự cường hóa bằng đá trong túi
 const h2=S.hunters[0];h2.lv=20;h2.ens=10;h2.gold=0;for(const s in h2.eq)h2.eq[s].en=0;const pick=ev('hunterEn')(h2);const e1=ev('hunterEn')(Object.assign({},h2,{ens:0}));
 return{cs,chk,en,gold:gd,stone:st,pick:!!pick,e1:!!e1}});
bad(r.cs.every(c=>c.g==0&&c.n==0&&c.r==0&&c.s>0),tag+' giá cường hóa phải chỉ có đá: '+JSON.stringify(r.cs));
bad(r.chk.every(c=>c===''),tag+' cường hóa bị chặn: '+JSON.stringify(r.chk));
bad(r.en.every(e=>e==1)&&r.gold==0&&r.stone==r.cs.reduce((a,c)=>a+c.s,0),tag+' cường hóa không đúng: '+JSON.stringify(r));
bad(r.pick&&!r.e1,tag+' thợ săn tự cường hóa phải cần đá trong túi: '+JSON.stringify([r.pick,r.e1]));
// khung cường hóa ở Lò rèn: chỉ còn ô đá
await p.evaluate(()=>{const g=__game,it=g.ev("makeItem({slot:'belt',cls:null,z:3,tier:3})");g.S.inv.push(it);g.ev(`ftab='enh';enSel=${it.id}`);g.ev("mod='forge';modH=''");g.ev('renderCard()')});await p.waitForTimeout(500);
const t=await p.evaluate(()=>{const m=document.querySelector('#ov .enp .mats')||document.querySelector('#ov .mats');if(m)m.scrollIntoView({block:'center'});return{m:m&&m.textContent,all:document.getElementById('ov').textContent}});
bad(t.m&&t.m.includes('🔷')&&!t.m.includes('🪙')&&!t.m.includes('NL'),tag+' khung cường hóa: '+(t.m||'không thấy'));bad(t.all.includes('Đai Địa Ngục'),tag+' khung không có Đai Địa Ngục');
if(tag=='ipad'){await p.waitForTimeout(300);await p.screenshot({path:O+'/t121_'+tag+'.png'})}
console.log(tag,JSON.stringify(r),t.m);await p.close()}
console.log('ERR',errs);await b.close();process.exit(errs.length?1:0)})();
