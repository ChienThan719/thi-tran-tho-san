// Bỏ bộ đồ Ngục Sâu, chỉ giữ Đai: Cai Ngục/Chúa Ngục không rơi đồ bộ (vũ khí, giáp, quần, găng, dây chuyền, nhẫn) nữa, chỉ rơi Đai (Cai 25%, Chúa luôn có); rương 5 huy hiệu cho Đai Ngục Sâu Hiếm trở lên; đồ bộ Ngục Sâu cũ vẫn giữ và vẫn có bonus bộ; chữ Sổ tay/nút rương; điện thoại và iPad (env OUT = thư mục ảnh)
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const O=process.env.OUT||require('os').tmpdir();const errs=[];const bad=(c,m)=>{if(!c)errs.push(m)};
for(const [vw,vh,tag] of [[390,844,'phone'],[1024,1366,'ipad']]){const p=await b.newPage({viewport:{width:vw,height:vh}});p.on('pageerror',e=>errs.push(tag+' pageerror: '+e.message));
await p.addInitScript(()=>{Storage.prototype.setItem=function(){}});
await p.goto('file://'+require('path').resolve(__dirname,'../../game/index.html'));await p.waitForTimeout(800);
const r=await p.evaluate(()=>{const g=__game,S=g.S,ev=g.ev;S.sgOn=false;S.askF=false;S.D=4;S.maxD=4;g.doAct('close');g.doAct('sum','1');g.doAct('close');
 const SETS=ev('SETS'),cnt=()=>{const n0=S.inv.length;return()=>S.inv.slice(n0)};
 const W=cnt();for(let i=0;i<400;i++)ev("dgDrop({dk:'w',x:500,y:400},2)");const w=W();
 const B=cnt();for(let i=0;i<20;i++)ev("dgDrop({dk:'b',x:500,y:400},2)");const bb=B();
 S.it.bdg=5;const C=cnt();ev('wkChest()');const c=C();
 // đồ bộ Ngục Sâu cũ: mặc 4 món vẫn có bonus bộ
 const h=S.hunters[0];h.eq=h.eq||{};for(const s of['arm','pant','glv','nek'])h.eq[s]=ev(`makeItem({slot:'${s}',cls:null,z:3,tier:3})`);g.recalc(h);const I=h.setI;
 const bk=ev('bkList()').filter(x=>x.k=='dg-w'||x.k=='dg-b').map(x=>x.d).join(' ');
 return{w:{n:w.length,set:w.filter(i=>SETS.includes(i.slot)).length,belt:w.filter(i=>i.slot=='belt'&&i.z==3).length},b:{n:bb.length,set:bb.filter(i=>SETS.includes(i.slot)).length,belt:bb.filter(i=>i.slot=='belt').length},
  c:c.map(i=>({slot:i.slot,z:i.z,q:i.q})),bdg:S.it.bdg,I,sdr:h.sdr,sld:h.sld,bk,itm:ev('ITM.bdg[1]')}});
bad(r.w.set==0&&r.b.set==0,tag+' vẫn rơi đồ bộ Ngục Sâu: '+JSON.stringify([r.w,r.b]));
bad(r.w.belt>=60&&r.w.belt<=140,tag+' Cai Ngục rơi Đai không khoảng 25%: '+r.w.belt+'/400');
bad(r.b.belt==20&&r.b.n==20,tag+' Chúa Ngục phải rơi đúng 1 Đai mỗi lần: '+JSON.stringify(r.b));
bad(r.c.length==1&&r.c[0].slot=='belt'&&r.c[0].z==3&&r.c[0].q>=3&&r.bdg==0,tag+' rương huy hiệu: '+JSON.stringify(r.c));
bad(r.I.z==3&&r.I.c==4&&r.sdr>0,tag+' đồ bộ Ngục Sâu cũ mất bonus: '+JSON.stringify([r.I,r.sdr,r.sld]));
bad(!r.bk.includes('đồ bộ')&&r.bk.includes('Đai Ngục Sâu'),tag+' chữ Sổ tay: '+r.bk);bad(r.itm.includes('Đai Ngục Sâu'),tag+' mô tả huy hiệu: '+r.itm);
await p.evaluate(()=>{const g=__game;g.S.it.bdg=5;g.openTab('dg')});await p.waitForTimeout(500);
const btn=await p.evaluate(()=>{const e=document.querySelector('#tab [data-act=wkc]');if(e)e.scrollIntoView({block:'center'});return e&&e.textContent});
bad(btn&&btn.includes('Đai Ngục Sâu'),tag+' nút rương: '+btn);
if(tag=='ipad'){await p.waitForTimeout(300);await p.screenshot({path:O+'/t120_'+tag+'.png'})}
console.log(tag,JSON.stringify({w:r.w,b:r.b,c:r.c,btn}));await p.close()}
console.log('ERR',errs);await b.close();process.exit(errs.length?1:0)})();
