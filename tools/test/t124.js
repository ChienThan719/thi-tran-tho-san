// Dòng phụ mới: Giảm hồi chiêu, Sát thương kỹ năng, Sát thương lên quái thường, Bỏ qua DEF (vũ khí), Hồi HP, Phản sát thương, Giảm sát thương từ boss, Vàng/Kinh nghiệm nhận thêm — rơi đúng ô, có tác dụng; Đổi 1 dòng ở chi tiết đồ (giá đá quý theo bậc, chọn giữ cũ/lấy mới); điện thoại và iPad (env OUT = thư mục ảnh)
const {chromium}=require('playwright'),path=require('path');
(async()=>{const b=await chromium.launch();const O=process.env.OUT||require('os').tmpdir();const errs=[];const bad=(c,m)=>{if(!c)errs.push(m)};
for(const [vw,vh,tag] of [[390,844,'phone'],[1024,1366,'ipad']]){const p=await b.newPage({viewport:{width:vw,height:vh}});p.on('pageerror',e=>errs.push(tag+' pageerror: '+e.message));
await p.addInitScript(()=>{Storage.prototype.setItem=function(){}});
await p.goto('file://'+path.resolve(__dirname,'../../game/index.html'));await p.waitForTimeout(800);
const r=await p.evaluate(()=>{const g=__game,S=g.S,ev=g.ev;S.sgOn=false;S.askF=false;S.gems=99999;g.doAct('close');
 // 1. dòng rơi đúng ô
 const roll=(slot,n)=>{const c={};for(let i=0;i<n;i++)for(const[k]of ev('rollSubs')(slot,5))c[k]=1;return Object.keys(c)};
 const W=roll('wpn',3000),A=roll('arm',3000),J=roll('ring',3000);
 const has=(L,ks)=>ks.every(k=>L.includes(k)),no=(L,ks)=>ks.every(k=>!L.includes(k));
 const pool={w:has(W,['skd','nmd','ign'])&&no(W,['rgn','thn','bdr','cdr','gold','xp']),a:has(A,['rgn','thn','bdr'])&&no(A,['cdr','skd','gold','xp','nmd']),j:has(J,['cdr','skd','gold','xp'])&&no(J,['rgn','thn','bdr','nmd'])};
 // 2. tác dụng
 S.D=4;S.maxD=4;S.hall=6;S.gold=1e9;g.doAct('sum','10');g.doAct('close');for(let i=0;i<600;i++)g.tick(.05);
 const h=S.hunters.find(x=>x.cls=='mag')||S.hunters[0];h.cls='mag';h.eq={};g.recalc(h);const base=Object.assign({},h.ex);
 const setX=o=>{g.recalc(h);h.ex=Object.assign({},base,o);h.crit=0;h.x3=false;h.sld=0;h.rs=null;h.eva=0;h.inv=0;h.rsI=0;h.shd=0;h.ft=0;h.ftA=0;h.k3rT=0;h.xdrT=0;h.exT=0;h.lvT=0;h.thD=0;h.thR=0};
 const m=g.mons.find(x=>!x.dg&&!x.wb&&x.type<3)||g.mons[0];
 const hitD=(nrm,type)=>{const t0=m.type;m.type=type;m.hp=1e15;m.def=0;m.dbfT=0;m.vAt=0;m.vBt=0;const a=m.hp;ev('hitM')(h,m,1,0,nrm,true,false);m.type=t0;return a-m.hp};
 setX({});const n0=hitD(true,0),s0=hitD(false,0),b0=hitD(false,3);
 setX({skd:30});const n1=hitD(true,0),s1=hitD(false,0);
 setX({nmd:25});const q1=hitD(true,0),qb=hitD(false,3);
 setX({});const cd0=ev('uCd')(h);setX({cdr:20});const cd1=ev('uCd')(h);setX({cdr:90});const cd2=ev('uCd')(h);
 const hurtD=(type,o)=>{setX(o);h.hp=h.mx.hp=1e12;h.dead=false;const t0=m.type,a0=m.atk;m.type=type;m.atk=1000;m.hp=1e15;m.wk=0;m.dbfT=0;const mh=m.hp;ev('hurt')(h,m,1);const d=1e12-h.hp,back=mh-m.hp;m.type=t0;m.atk=a0;g.recalc(h);return[d,back]};
 const [dn]=hurtD(0,{}),[db]=hurtD(3,{}),[dbr]=hurtD(3,{bdr:20}),[dt,tb]=hurtD(0,{thn:50});
 setX({rgn:20});h.hp=h.mx.hp*.5;h.pots=0;h.dead=false;const hp0=h.hp;ev('hunt')(h,1);const rg=(h.hp-hp0)/h.mx.hp;
 setX({});h.lv=90;h.xp=0;ev('gainXp')(h,1000);const x0=h.xp;h.xp=0;setX({xp:20});ev('gainXp')(h,1000);const x1=h.xp;
 setX({gold:15});const gb=ev('gB')(h);const killSrc=ev('kill').toString().split('gB(').length-1;
 return{pool,n0,n1,s0,s1,b0,q1,qb,cd0,cd1,cd2,dn,db,dbr,dt,tb,rg,x0,x1,gb,killSrc}});
const ap=(a,b,t=.02)=>Math.abs(a-b)<=t*Math.max(1,Math.abs(b));
bad(r.pool.w&&r.pool.a&&r.pool.j,tag+' dòng rơi sai ô '+JSON.stringify(r.pool));
bad(ap(r.n1,r.n0)&&ap(r.s1,r.s0*1.3),tag+' Sát thương kỹ năng sai '+[r.n0,r.n1,r.s0,r.s1]);
bad(ap(r.q1,r.n0*1.25)&&ap(r.qb,r.b0),tag+' Sát thương lên quái thường sai '+[r.n0,r.q1,r.b0,r.qb]);
bad(ap(r.cd1,r.cd0*.8)&&ap(r.cd2,r.cd0*.5),tag+' Giảm hồi chiêu sai '+[r.cd0,r.cd1,r.cd2]);
bad(ap(r.db,r.dn)&&ap(r.dbr,r.db*.8),tag+' Giảm sát thương từ boss sai '+[r.dn,r.db,r.dbr]);
bad(r.tb>0&&ap(r.tb,r.dt*.5,.05),tag+' Phản sát thương sai '+[r.dt,r.tb]);
bad(r.rg>=.019&&r.rg<=.03,tag+' Hồi HP sai '+r.rg);
bad(ap(r.x1,r.x0*1.2),tag+' Kinh nghiệm nhận thêm sai '+[r.x0,r.x1]);
bad(ap(r.gb,1.15)&&r.killSrc>=2,tag+' Vàng nhận thêm sai '+[r.gb,r.killSrc]);
// 3. đổi dòng ở chi tiết đồ
const sw=await p.evaluate(()=>{const g=__game,S=g.S,ev=g.ev;const mk=t=>{const it=ev('makeItem')({slot:'ring',z:1,tier:t});it.subs=[['atk',20],['hp',20]];S.inv.push(it);return it};
 const c={1:ev('swC')(mk(1)),3:ev('swC')(mk(3)),5:ev('swC')(mk(5))};const it=mk(3);S.gems=1000;
 g.doAct('idet',String(it.id));g.doAct('idsw','0');const pend=ev('idS');const gem=S.gems;g.ev("modH=''");return{c,pend:pend&&{k:pend.k,v:pend.v},gem,id:it.id,txt:document.getElementById('ov').textContent}});
await p.waitForTimeout(400);
bad(sw.c[1]==10&&sw.c[3]==20&&sw.c[5]==40,tag+' giá đổi dòng sai '+JSON.stringify(sw.c));
bad(sw.pend&&sw.pend.k!='atk'&&sw.pend.k!='hp'&&sw.gem==980,tag+' đổi dòng không trừ 20 💎 / ra dòng trùng '+JSON.stringify(sw));
const shown=await p.evaluate(()=>document.getElementById('ov').textContent);
bad(shown.includes('Giữ dòng cũ')&&shown.includes('Lấy dòng mới'),tag+' không hiện nút giữ/lấy');
await p.screenshot({path:O+'/t124_'+tag+'_doi_dong.png'});
const tk=await p.evaluate(id=>{const g=__game,S=g.S,ev=g.ev;const it=S.inv.find(x=>x.id==id),pk=ev('idS').k;g.doAct('idsT');const a=it.subs[0][0];
 g.doAct('idsw','1');const k2=ev('idS')&&ev('idS').k;g.doAct('idsK');return{pk,a,b:it.subs[1][0],k2,left:ev('idS'),gems:S.gems}},sw.id);
bad(tk.a==tk.pk&&tk.b=='hp'&&tk.left==null&&tk.gems==960,tag+' lấy/giữ dòng sai '+JSON.stringify(tk));
console.log(tag,JSON.stringify({...r,pool:undefined}),JSON.stringify(tk));await p.close()}
console.log('ERR',errs);await b.close();process.exit(errs.length?1:0)})();
