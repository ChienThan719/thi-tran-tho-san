// Vũ khí bậc 6: 10% ra thêm dòng Bỏ qua DEF (roll như dòng phụ 35–50%), không tính vào dòng độc nhất/số dòng phụ; tổng bỏ qua DEF tối đa 75%; cường hóa không tăng dòng này; tải save không gỡ dòng này khỏi đồ bậc 6 (env OUT)
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const O=process.env.OUT||'.';const errs=[];
const p=await b.newPage({viewport:{width:1024,height:1366},deviceScaleFactor:1});p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+require('path').resolve(__dirname,'../../game/index.html'));await p.waitForTimeout(800);
const r=await p.evaluate(()=>{const g=__game,S=g.S,o={},E=s=>g.ev(s);S.gems=999;S.hall=5;g.doAct('sum','10');g.doAct('close');S.D=6;S.maxD=6;S.bl=S.bl||{};S.bl.smith=5;
 const give=c=>{for(const[k,n]of E('w6Rc')(c)){if(k.includes('|'))S.mat[k]=(S.mat[k]||0)+n;else S.it[k]=(S.it[k]||0)+n}};
 let n=0,ig=0,vals=[],nsubIgn=[],nsubNo=[];for(let i=0;i<2000;i++){give(1);const it=E('craft6')(1,'arc');n++;const s=it.subs.filter(x=>x[0]=='ign');if(s.length){ig++;vals.push(s[0][1]);nsubIgn.push(it.subs.length-1)}else nsubNo.push(it.subs.length);if(s.length>1)o.dup=1;if(it.wc!=1||it.u==null)o.noUq=1}
 const avg=a=>+(a.reduce((x,y)=>x+y,0)/a.length).toFixed(2);
 o.rate=+(ig/n*100).toFixed(1);o.vMin=Math.min(...vals);o.vMax=Math.max(...vals);o.subsWithIgn=avg(nsubIgn);o.subsNoIgn=avg(nsubNo);
 o.uiNote=E('w6HTML')().includes('Bỏ qua DEF');
 const wIgn=S.inv.find(it=>it.tier==6&&it.subs.some(s=>s[0]=='ign'));o.sub=E('subTxt')(wIgn).includes('class="ign"');
 // sát thương: def 10000
 const h=S.hunters[0];h.eq.wpn={id:8e5,slot:'wpn',cls:h.cls,z:2,tier:6,q:2,v:1000,p:1,subs:[['ign',50]],wc:2,u:10};g.recalc(h);o.Xign=h.ex.ign;h.eq.wpn.subs.push(['crit',10]);h.eq.wpn.en=20;g.recalc(h);o.enIgn=h.ex.ign;o.enCrit=h.ex.crit;o.enTxt=E('subTxt')(h.eq.wpn).includes('Bỏ qua DEF quái +50%');h.eq.wpn.subs.pop();h.eq.wpn.en=0;g.recalc(h);
 const rnd=Math.random;Math.random=()=>.99;const M=E('mons');const mk=()=>{const m={_t:1,z:0,mi:0,type:0,x:9000,y:9000,sz:1,hp:1e12,mhp:1e12,dm:{},def:10000,atk:1,cd:9,anim:0,hit:0,face:1,wx:0,wy:0,wt:0,sw:10,sl:0,slp:0,tt:0};M.push(m);return m};
 const dmg=(ign,idf)=>{h.ex.ign=ign;h.x3=0;const m=mk();E('hitM')(h,m,1,0,false,true,idf);return 1e12-m.hp};
 const d0=dmg(0,false),d50=dmg(50,false),dI=dmg(0,true),dBoth=dmg(50,true),d90=dmg(90,false);Math.random=rnd;for(let i=M.length-1;i>=0;i--)if(M[i]._t)M.splice(i,1);g.recalc(h);
 o.r50=+(d50/d0).toFixed(2);o.rIdf=+(dI/d0).toFixed(2);o.rBoth=+(dBoth/d0).toFixed(2);o.r90=+(d90/d0).toFixed(2);
 o.exp50=+(11000/6000).toFixed(2);o.expCap=+(11000/3500).toFixed(2);
 // save: đồ bậc 5 có ign bị gỡ, bậc 6 giữ
 const w5=E("makeItem({z:2,tier:5,slot:'wpn',cls:'war'})");w5.subs.push(['ign',40]);S.inv.push(w5);o.w5id=w5.id;o.w6id=wIgn.id;
 localStorage.setItem('thitran-thosan-v2',JSON.stringify(S));return o});
await p.reload();await p.waitForTimeout(800);
const r2=await p.evaluate(({a,b})=>{const S=__game.S;const f=id=>S.inv.find(x=>x.id==id);return{w5ign:f(a).subs.some(s=>s[0]=='ign'),w6ign:f(b).subs.some(s=>s[0]=='ign')}},{a:r.w5id,b:r.w6id});
await p.evaluate(()=>{__game.openTab('smith')});await p.waitForTimeout(400);
console.log(JSON.stringify({...r,...r2}));
// từ khi Bỏ qua DEF thành dòng phụ thường của vũ khí: tỉ lệ ≥ 10% thưởng khi rèn (cộng phần roll ra như dòng thường), không còn so số dòng
const bad=[];if(r.rate<7.5||r.rate>60)bad.push('rate '+r.rate);if(r.vMin<35||r.vMax>50)bad.push('range');if(r.dup||r.noUq)bad.push('dup/uq');if(!r.uiNote||!r.sub)bad.push('ui');if(r.Xign!=50)bad.push('Xign');if(r.enIgn!=50||Math.abs(r.enCrit-18)>.01||!r.enTxt)bad.push('enh');
if(Math.abs(r.r50-r.exp50)>.05||Math.abs(r.rBoth-r.expCap)>.05||Math.abs(r.r90-r.expCap)>.05)bad.push('cap');if(r2.w5ign||!r2.w6ign)bad.push('load');
if(bad.length)console.log('ERR ['+bad.join(',')+']');if(errs.length)console.log('Error',errs);await b.close()})();
