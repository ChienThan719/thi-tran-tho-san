
{
const KEY='thitran-thosan-v2',TW=1400,TH=1040,ZW=1300,ZH=760;
const $=id=>document.getElementById(id);
const cv=$('cv');let ctx=cv.getContext('2d');
const R=(a,b)=>a+Math.random()*(b-a),RI=(a,b)=>Math.floor(R(a,b+1)),pick=a=>a[Math.floor(Math.random()*a.length)];
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const fmt=n=>{n=Math.floor(n);return n>=1e6?(n/1e6).toFixed(2).replace('.',',')+'M':n.toLocaleString('vi-VN')};
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const ROMAN=['','I','II','III','IV','V'];
// ---------- data ----------
const ST=[['hp','HP'],['sat','No đủ'],['mood','Tâm trạng'],['sta','Thể lực'],['atk','ATK'],['def','DEF'],['crit','CRIT'],['cdmg','CRIT DMG'],['aspd','Tốc đánh'],['eva','Né tránh']];
const BASE={hp:5000,sat:100,mood:100,sta:100,atk:150,def:150};
const MK=['hp','sat','mood','sta'],MKN={hp:'HP',sat:'No đủ',mood:'Tâm trạng',sta:'Thể lực'},MKC={hp:'#4fc35a',sat:'#f0a04b',mood:'#7cc96f',sta:'#4f8fe0'};
const PTC=['#ffffff','#5cc96a','#4f8fe0','#f2c94c','#eb5757'];
const TIERS=[[0,'Bình thường','#8a9199'],[5,'Hiếm','#3fae4f'],[10,'Siêu việt','#2f80ed'],[15,'Anh hùng','#9b51e0'],[20,'Huyền thoại','#e8892f'],[25,'Tối thượng','#e5484d']];
const CLS={war:{n:'Chiến binh',col:'#c0392b',rng:25,b:{hp:.1,def:.1}},arc:{n:'Cung thủ',col:'#2e8b57',rng:120,b:{aspd:.2}},mag:{n:'Pháp sư',col:'#5b4bd6',rng:95,b:{atk:.1}},kni:{n:'Hiệp sĩ',col:'#3b6fb6',rng:25,b:{def:.2}},ass:{n:'Sát thủ',col:'#3a3a48',rng:25,b:{crit:5}}};
const TRAITS=[['Mạnh mẽ',1,{atk:.1},'ATK +10%'],['Chạy nhanh',1,{spd:.1},'Tốc chạy +10%'],['Nhanh nhẹn',1,{aspd:.1},'Tốc đánh +10%'],['Thông thái',1,{eva:3},'Né tránh +3%'],['Nhạy bén',1,{crit:3},'CRIT +3%'],['Nhà lãnh đạo',1,{},'Chỉ số team +5% ở Ngục (chưa có tác dụng)'],['Năng động',1,{staD:-.2},'Thể lực tiêu hao −20%'],['Gầy còm',1,{satD:-.2},'No đủ tiêu hao −20%'],['Lạc quan',1,{moodD:-.2},'Tâm trạng tiêu hao −20%'],['Anh dũng',1,{atk:.07,aspd:.07,spd:.07},'ATK, tốc đánh, tốc chạy +7%'],['Giàu có',1,{gold:.2},'Vàng từ quái +20%'],['Anh hùng thép',1,{taken:-.1},'Sát thương nhận −10%'],
 ['Yếu ớt',0,{atk:-.1},'ATK −10%'],['Chậm chạp',0,{spd:-.1},'Tốc chạy −10%'],['Kém nhạy bén',0,{aspd:-.1},'Tốc đánh −10%'],['Lề mề',0,{eva:-3},'Né tránh −3%'],['Ngốc nghếch',0,{crit:-3},'CRIT −3%'],['Gánh nặng',0,{},'Chỉ số team −5% ở Ngục (chưa có tác dụng)'],['Mắt thâm',0,{staD:.2},'Thể lực tiêu hao +20%'],['Thừa cân',0,{satD:.2},'No đủ tiêu hao +20%'],['Bi quan',0,{moodD:.2},'Tâm trạng tiêu hao +20%']];
const pc=v=>Math.round(v),p1=v=>(Math.round(v*10)/10).toString().replace('.',',');
const SKD={
 war:[{n:'Chém xoáy',cd:8,d:f=>pc(150*f)+'% ATK lên mọi quái quanh mình'},{n:'Da thép',d:f=>'HP dưới 30% thì DEF +'+pc(30*f)+'%'},{n:'Cuồng chiến',cd:45,d:f=>p1(10*f)+' giây ATK +'+pc(30*f)+'%, tốc đánh +'+pc(20*f)+'%'}],
 arc:[{n:'Tên ba mũi',cd:8,d:f=>'Bắn 3 quái gần nhất, mỗi mũi '+pc(120*f)+'% ATK'},{n:'Mắt ưng',d:f=>'Tầm đánh +'+pc(20*f)+', CRIT +'+p1(5*f)+'%'},{n:'Mũi tên xuyên',cd:20,d:f=>pc(400*f)+'% ATK lên 1 mục tiêu'}],
 mag:[{n:'Cầu lửa',cd:6,d:f=>pc(200*f)+'% ATK, quái xung quanh nhận 60% số đó'},{n:'Tàn lửa',d:f=>'Đòn thường có '+pc(20*f)+'% gây thêm '+pc(50*f)+'% ATK lan ra xung quanh'},{n:'Bão băng',cd:30,d:f=>pc(300*f)+'% ATK lên một vùng, quái trúng −'+pc(Math.min(60,30*f))+'% tốc đánh trong '+p1(5*f)+' giây'}],
 kni:[{n:'Khiêu khích',cd:15,d:f=>'Quái trong bán kính 80 phải đánh Hiệp sĩ trong '+p1(6*f)+' giây'},{n:'Khiên chắn',d:f=>pc(20*f)+'% cơ hội chặn một nửa sát thương của một đòn'},{n:'Thành trì',cd:40,d:f=>p1(8*f)+' giây bản thân nhận ít hơn '+pc(50*(1+.4*(f-1)))+'% sát thương, đồng đội ở gần DEF +'+pc(20*f)+'%'}],
 ass:[{n:'Đâm xuyên',cd:7,d:f=>pc(250*f)+'% ATK, đòn này CRIT +'+pc(30*f)+'%'},{n:'Sát ý',d:f=>'Mỗi lần chí mạng tốc đánh +'+pc(10*f)+'% trong '+p1(3*f)+' giây, cộng dồn tối đa 3 lần'},{n:'Liên thương',cd:25,d:f=>'5 nhát trong 2 giây, mỗi nhát '+pc(80*f)+'% ATK'}]};
const NAMES=['An','Bình','Châu','Dũng','Giang','Hà','Khoa','Lam','Minh','Ngân','Phong','Quân','Sơn','Tâm','Uyên','Vy','Yến','Khải','Linh','Tú','Hải','Nhi','Đạt','Thảo','Kiên','Mai','Trung','Hưng','Ly','Nam','Oanh','Phúc','Quế','Thắng','Vũ','Xuân'];
const HAIR=['#2b1d14','#6b3e1f','#d9a441','#8a2b2b','#e8e1d4','#3b3f6b'];
const ZONES=[
 {n:'Rừng Sương',lv:'1–30',y0:427,y1:640,hp:1400,atk:48,def:50,xp:75,g:30,tax:6,c1:'#3c7d44',c2:'#2f6b3a',mons:[['Slime','#6fd16a','slime'],['Nấm độc','#d4534a','shroom']]},
 {n:'Đầm Lầy',lv:'31–60',y0:213,y1:427,hp:1850,atk:130,def:65,xp:210,g:60,tax:12,c1:'#4b5e3d',c2:'#3a4a33',mons:[['Ếch độc','#9ccc4a','slime'],['Rễ ma','#8a6a48','shroom']]},
 {n:'Núi Lửa',lv:'61–100',y0:0,y1:213,hp:2300,atk:250,def:80,xp:450,g:90,tax:18,c1:'#5e2f25',c2:'#41201b',mons:[['Hỏa tinh','#ff7a2f','wisp'],['Golem dung nham','#6d4c41','golem']]}];
const MT=[{p:'',hp:1,atk:1,xp:1,g:1,tx:1,col:'#ffffff',sz:1},{p:'Tinh anh ',hp:5,atk:2,xp:10,g:10,tx:3,col:'#ffd45a',sz:1.4},{p:'Thủ lĩnh ',hp:50,atk:5,xp:50,g:50,tx:10,col:'#ff5a4f',sz:2}];
const BLD={tree:{n:'Cây Thế Giới',x:230,y:250},hall:{n:'Hội quán',x:640,y:250,c:'#8e3b2f',big:1},train:{n:'Khu tập luyện',x:1060,y:260},
 food:{n:'Quán ăn',x:230,y:470,c:'#d27a2c'},eq:{n:'Shop trang bị',x:440,y:450,c:'#8a5a2b'},shop:{n:'Tiệm thuốc',x:850,y:450,c:'#c0392b'},tavern:{n:'Quán rượu',x:1060,y:470,c:'#7a3e8e'},
 inn:{n:'Nhà trọ',x:230,y:720,c:'#3f7fbf'},smith:{n:'Lò rèn',x:440,y:740,c:'#4f565e'},market:{n:'Chợ',x:850,y:740,c:'#c49a2c'},temple:{n:'Điện thờ',x:1060,y:720,c:'#2a9d8f'},
 altar:{n:'Thánh đàn',x:880,y:900},aca:{n:'Học viện',x:620,y:900,c:'#2d5f9e'}};
const SVC={temple:['hp',.01],food:['sat',.3],tavern:['mood',.3],inn:['sta',.1]},NEEDB={hp:'temple',sat:'food',mood:'tavern',sta:'inn'};
const FOUNT={x:640,y:595,sc:0},TG={x:1350,y:595},ZE={x:50,y:380},BOSSP={x:500,y:360},TM=[1.2,1.05,1.05,1.05,1.05],DLY=[20,20,30,30,40,50,100],POT=25,AWC=[5000,10000,15000,20000,25000],TRC=[2500,5000,7500,10000,12500],REQ=[1,2,3,4,10],ACAC=[5000,20000,80000,320000],MCD=2;
const MAT=[[['Gel slime','Nhân slime'],['Bào tử độc','Mũ nấm']],[['Da ếch','Túi độc'],['Gỗ ma','Nhựa ma']],[['Than lửa','Hạt lửa'],['Đá dung nham','Lõi golem']]],ZADJ=['Sương','Đầm Lầy','Dung Nham'];
const SLOTS=[['wpn','Vũ khí'],['arm','Giáp'],['pant','Quần'],['glv','Găng tay'],['nek','Dây chuyền'],['ring','Nhẫn']],SLN=Object.fromEntries(SLOTS);
const WPN={war:'Kiếm',arc:'Cung',mag:'Trượng',kni:'Khiên',ass:'Thương'};
const MAIN={wpn:['atk',[100,150,300],[900,1350,2700]],arm:['def',[50,75,150],[750,1125,2250]],nek:['hp',[800,1200,2400],[600,900,1800]]};MAIN.pant=MAIN.glv=MAIN.arm;MAIN.ring=MAIN.nek;
const CAT={wpn:['Vũ khí',['wpn']],armor:['Giáp',['arm','pant','glv']],jew:['Trang sức',['nek','ring']]};
const QL=[['Rất kém',.75,'#8a9199',10],['Kém',.9,'#b9c0c7',20],['Thường',1,'#3fae4f',45],['Hiếm',1.1,'#2f80ed',20],['Siêu việt',1.25,'#b04fe0',5]];
const SUBS=[['hp','HP',15,25],['atk','ATK',15,25],['def','DEF',15,25],['aspd','Tốc đánh',15,25],['sat','No đủ',20,30],['mood','Tâm trạng',20,30],['sta','Thể lực',20,30],['crit','CRIT',10,15],['eva','Né tránh',10,15],['cdmg','CRIT DMG',20,25],['ls','Hút HP',5,10]],SUBN=Object.fromEntries(SUBS.map(s=>[s[0],s[1]]));
const RC={wpn:[10,10,2,2],arm:[9,9,2,1],pant:[8,8,1,2],glv:[8,7,1,1],nek:[8,8,2,1],ring:[7,8,1,1]};
const UPG=['food','tavern','inn','temple','market','smith','eq','aca'],lvB=k=>(S.bl&&S.bl[k])||1,bMax=()=>Math.min(5,Math.max(1,S.D-1)),tierNow=()=>Math.min(5,S.D-1),okT=(k,t)=>Math.max(1,t)<=lvB(k);
const mkey=(z,mi,r,t)=>z+'-'+mi+'-'+r+'|'+t,mname=k=>{const[a,t]=k.split('|'),[z,mi,r]=a.split('-').map(Number);return MAT[z][mi][r]+(+t?' b'+t:'')},mtier=k=>+k.split('|')[1],mrare=k=>k.split('|')[0].endsWith('-1');
const iname=it=>(it.slot=='wpn'?WPN[it.cls]:SLN[it.slot])+' '+ZADJ[it.z]+(it.tier?' · bậc '+it.tier:'');
const wN=d=>d<=1?'Bình thường':'Bậc '+(d-1), sf=L=>1+0.1*(L-1), skCost=L=>500*(L-1)*(L-1), skCap=()=>Math.min(10,2*lvB('aca'));
const need=L=>Math.round(10*Math.pow(L,1.7)), zoneOf=lv=>lv<=30?0:lv<=60?1:2, mulD=D=>{const N=D-1;return N<=4?Math.pow(2,N):32*(1+0.2*(N-5))}, dm=()=>mulD(S.D), hi=()=>S.D>=6;
const zst=zi=>hi()?ZONES[2]:ZONES[zi], zname=i=>i==3?'Hư Không':ZONES[i].n, rp=zi=>zi==3?{x:R(BOSSP.x-190,BOSSP.x+190),y:R(BOSSP.y+60,BOSSP.y+200),sc:4}:{x:R(170,ZW-60),y:R(90,ZH-40),sc:zi+1};
const plaza=()=>{const a=R(0,6.28),r=R(70,150);return{x:FOUNT.x+Math.cos(a)*r,y:FOUNT.y+Math.sin(a)*r*.6,sc:0}};
const zoneFor=h=>h.bm?3:hi()&&h.az!=null?h.az:zoneOf(h.lv), fmx=v=>v%1?v.toFixed(1).replace('.',','):fmt(v);
const BUFF=[['def','Thuốc giáp','DEF +20%'],['rage','Thuốc cuồng nộ','Tốc đánh +15%'],['luck','Thuốc may mắn','Tỉ lệ rơi nguyên liệu ×1,2']],bp=()=>Math.round(100*dm());
const reserve=h=>MK.reduce((a,s)=>a+h.mx[s]*SVC[NEEDB[s]][1],0);
function wantBuff(h,force){const o=[];let g=h.gold;for(const[b]of BUFF){if(h.bf[b]>0)continue;const p=bp();if(force?g>=p:g-p>=reserve(h)){o.push(b);g-=p}}return o}
let VS=0,cams=[],follow=null,bgSc=-1,ZOOM=1,CS=0,shOpen=false,eqCat=null,fz=0,ftier=0,S,mons=[],fx=[],shots=[],rings=[],sel=null,tab='hall',speed=1,spawnT=[0,0,0],inc=[],bg=null,ptr=false,armed={},now=0,taxT=60,lastPull=[];

// ---------- hunters ----------
const tr=h=>TRAITS[h.trait][2], ptsSum=h=>h.pts.reduce((a,b)=>a+b,0), tierOf=h=>{const p=ptsSum(h);let t=TIERS[0];for(const x of TIERS)if(p>=x[0])t=x;return t};
function eqSum(h){const E={f:{},p:{},crit:0,eva:0,cdmg:0,ls:0};for(const s in h.eq||{}){const it=h.eq[s];if(!it)continue;const k=MAIN[s][0];E.f[k]=(E.f[k]||0)+it.v;
  for(const[a,v]of it.subs){if(a=='crit'||a=='eva'||a=='cdmg'||a=='ls')E[a]+=v;else E.p[a]=(E.p[a]||0)+v/100}}return E}
function calc(h){const c=CLS[h.cls].b,t=tr(h),A=1+h.aw,L=1+0.01*(h.lv-1),P=i=>h.pts[i],E=eqSum(h);
 const f=(k,i)=>Math.round((BASE[k]*A*(1+0.1*P(i))*L*(1+(c[k]||0)+(t[k]||0))+(E.f[k]||0))*(1+(E.p[k]||0)));
 h.mx={hp:f('hp',0),sat:f('sat',1),mood:f('mood',2),sta:f('sta',3)};h.atk=f('atk',4);h.def=f('def',5);
 const sk=h.sk||(h.sk=[1,1,1]),ae=h.cls=='arc'?sf(sk[1]):0;
 h.crit=clamp(5+P(6)+h.aw+(t.crit||0)+(c.crit||0)+5*ae+E.crit,0,100);h.cdmg=50+5*P(7)+5*h.aw+E.cdmg;h.ls=E.ls;
 h.aspd=Math.max(0.25,2.5/(1+0.1*P(8)+(c.aspd||0)+(t.aspd||0)+(E.p.aspd||0)));h.eva=clamp(5+P(9)+h.aw+(t.eva||0)+E.eva,0,50);
 h.spdB=60*(1+(t.spd||0));h.rng=CLS[h.cls].rng+20*ae;h.dps=h.atk*(1+h.crit/100*h.cdmg/100)/h.aspd}
function recalc(h){const r={};for(const k of MK)r[k]=h.mx?h[k]/h.mx[k]:1;calc(h);for(const k of MK)h[k]=r[k]*h.mx[k]}
function rollPts(){const r=Math.random(),[a,b]=r<.5?[0,6]:r<.8?[7,12]:r<.95?[13,18]:[19,24];let n=RI(a,b);const p=Array(10).fill(0);while(n>0){const i=RI(0,9);if(p[i]<3){p[i]++;n--}}return p}
function mkHunter(){const h={id:S.nid++,name:pick(NAMES),cls:pick(Object.keys(CLS)),trait:RI(0,TRAITS.length-1),pts:rollPts(),lv:1,xp:0,aw:Math.min(5,S.D-1),gold:100,debt:0,pots:2,kills:0,hair:pick(HAIR),sk:[1,1,1],req:null,bag:{},eq:{},buy:null,bf:{},az:null};calc(h);for(const k of MK)h[k]=h.mx[k];return h}
const SAVEK=['id','name','cls','trait','pts','lv','xp','aw','gold','debt','pots','kills','hair','hp','sat','mood','sta','sk','req','bag','eq','buy','bf','az','lock'];
const strip=h=>{const o={};for(const k of SAVEK)o[k]=h[k];if(h.dead)o.hp=1;return o};
function place(h){if(!h.sk)h.sk=[1,1,1];if(!h.bag)h.bag={};if(!h.eq)h.eq={};if(h.buy===undefined)h.buy=null;if(!h.bf)h.bf={};if(h.az===undefined)h.az=null;if(h.req===undefined)h.req=null;if(!CLS[h.cls])h.cls='war';calc(h);for(const k of MK)h[k]=clamp(h[k]??h.mx[k],0,h.mx[k]);if(h.hp<=0)h.hp=h.mx.hp*0.1;
 Object.assign(h,{...plaza(),path:[],st:'idle',goal:null,t:R(.2,1),cd:0,hot:0,tgt:null,zone:0,dead:false,face:1,anim:0,need:{},toRoom:false,scd:[0,0,0],rg:0,ft:0,fa:0,fap:0,sy:[],mh:null});
 for(const k of MK)if(h[k]<h.mx[k]*0.35)h.need[k]=true}
function logm(s){S.log.unshift(s);S.log.length=Math.min(S.log.length,40)}
function float(x,y,txt,col,big){fx.push({x,y,txt,col,t:0,big,sc:CS})}
function gemDrop(n,m){S.gems+=n;float(m.x,m.y-(m.type==3?130:40*m.sz),'+'+n+' đá quý','#d58bff',true);if(n>=10)logm('Nhận '+n+' đá quý từ '+(MT[m.type]?MT[m.type].p:'')+m.name)}
function earn(v,x,y){v=Math.round(v);if(v<=0)return;S.gold+=v;inc.push([now,v]);if(x!=null)float(x,y,'+'+fmt(v),'#ffd45a')}
function gain(h,g){g=Math.round(g);if(h.debt>0){const p=Math.min(h.debt,g);h.debt-=p;g-=p;earn(p)}h.gold+=g}
function pay(h,c,x,y){c=Math.round(c);if(c<=0)return;if(h.gold>=c){h.gold-=c;earn(c,x,y)}else{const s=c-h.gold;earn(h.gold,x,y);h.gold=0;const d=Math.ceil(s*1.1);h.debt+=d;logm(h.name+' ghi nợ '+fmt(d)+' vàng (lãi 10%)')}}
let toastT;function toast(s){const t=$('toast');t.textContent=s;t.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('on'),2800)}
const door=k=>({x:BLD[k].x,y:BLD[k].y+38,sc:0});
function route(h,to){const p=[],a=h.sc||0,b=to.sc||0;
 if(a!=b){if(a==0)p.push({x:TG.x-90,y:TG.y},{x:TG.x,y:TG.y});else p.push({x:ZE.x,y:ZE.y});
  p.push(b==0?{w:0,x:TG.x,y:TG.y}:{w:b,x:ZE.x-20,y:ZE.y});if(b==0)p.push({x:TG.x-90,y:TG.y})}
 p.push(to);return p}
function go(h,k){h.st='walk';h.goal=k;h.tgt=null;h.path=route(h,door(k))}
const awCost=h=>AWC[Math.min(4,h.aw)], trCost=h=>Math.round(TRC[Math.min(4,h.aw)]*(100-h.lv)/100), revCost=h=>20*h.lv*(1+h.aw);
const canHunt=h=>h.aw>=Math.min(5,S.D-1);
function decide(h){
 h.tgt=null;
 if(h.toRoom)return go(h,'hall');
 if(h.buy!=null)return go(h,'eq');
 if(h.req!=null)return go(h,'aca');
 if(h.sell){h.sell=false;if(canSell(h))return go(h,'market')}
 if(!canHunt(h))return go(h,h.lv<100?'train':'tree');
 if(h.lv>=100&&h.aw<5&&h.gold>=awCost(h))return go(h,'tree');
 if(h.prep)for(const k of MK)if(h[k]<h.mx[k]*0.99)h.need[k]=true;
 for(const k of MK)if(h.need[k])return go(h,NEEDB[k]);
 if(h.pots<5&&h.gold>=POT||wantBuff(h,h.prep).length)return go(h,'shop');
 h.prep=false;h.zone=zoneFor(h);h.st='walk';h.goal='field';h.path=route(h,fpt(h.zone));
}
const canSell=h=>Object.keys(h.bag).some(k=>h.bag[k]>0&&okT('market',mtier(k)));
function goHome(h){h.sell=true;for(const k of MK)if(h[k]<h.mx[k]*0.35)h.need[k]=true;h.st='walk';h.goal='home';h.tgt=null;h.path=route(h,plaza())}
function step(o,tx,ty,s){const dx=tx-o.x,dy=ty-o.y,d=Math.hypot(dx,dy);if(Math.abs(dx)>0.5)o.face=dx>0?1:-1;if(d<=s){o.x=tx;o.y=ty;return true}o.x+=dx/d*s;o.y+=dy/d*s;return false}
function walk(h,dt){let p=h.path[0];while(p&&p.w!=null){h.sc=p.w;h.x=p.x;h.y=p.y;h.path.shift();p=h.path[0]}if(!p)return true;h.anim+=dt*9;if(!h.dead)h.sta=Math.max(0,h.sta-dt*0.5*(1+(tr(h).staD||0)));const sp=h.spdB*(h.st=='walk'?TM[h.sc||0]:1)*(h.sta<=0&&!h.dead?0.75:1);if(step(h,p.x,p.y,sp*dt))h.path.shift();return !h.path.length}
function costAt(h,k){if(k=='altar')return revCost(h);if(k=='train')return trCost(h);if(k=='tree')return awCost(h);return 0}
function arrive(h){const k=h.goal;
 if(k=='field'){h.st='hunt';return}
 if(k=='home'){decide(h);return}
 if(k=='hall'&&h.toRoom){toRoom(h);return}
 if(k=='altar'||k=='train'||k=='tree'){const c=costAt(h,k);if(h.gold<c){if(h.st!='wait'){h.st='wait';logm(h.name+' thiếu '+fmt(c-h.gold)+' vàng ở '+BLD[k].n+', cần quyên góp')}return}
  pay(h,c,BLD[k].x,BLD[k].y-40);h.st='in';h.inside=k;h.t=k=='altar'?10:k=='train'?300*(h.aw+1):600*(h.aw+1);h.tt=h.t;return}
 if(k=='aca'){const i=h.req;if(i==null){decide(h);return}const L=h.sk[i]+1,c=skCost(L);
  if(L>skCap()){h.req=null;logm(h.name+': Học viện chưa đủ cấp để nâng '+SKD[h.cls][i].n);decide(h);return}
  if(h.gold<c){h.req=null;logm(h.name+' thiếu '+fmt(c-h.gold)+' vàng để nâng '+SKD[h.cls][i].n+', không học');decide(h);return}
  pay(h,c,BLD.aca.x,BLD.aca.y-40);h.st='in';h.inside=k;h.t=60*L;h.tt=h.t;return}
 if(k=='eq'){const it=S.inv.find(i=>i.id==h.buy);if(!it||it.rsv!==h.id||h.gold<it.p||!okT('eq',it.tier)){if(it&&it.rsv===h.id)it.rsv=null;logm(h.name+(it&&h.gold<it.p?' không đủ vàng mua '+iname(it):' không mua được trang bị'));h.buy=null;decide(h);return}
  h.st='in';h.inside=k;h.t=2;h.tt=2;return}
 h.st='in';h.inside=k;h.t=k=='shop'||k=='market'?1.5:SVC[k]?svcT(h,k):3;h.tt=h.t}
function svcT(h,k){const s=SVC[k][0];return (1+8*(h.mx[s]-h[s])/h.mx[s])/(1+0.5*(lvB(k)-1))}
function finish(h){const k=h.inside,b=BLD[k];h.inside=null;
 if(SVC[k]){const[s,p]=SVC[k];pay(h,(h.mx[s]-h[s])*p,b.x,b.y-40);h[s]=h.mx[s];h.need[s]=false}
 else if(k=='shop'){let n=0;while(h.pots<5&&h.gold>=POT){h.gold-=POT;h.pots++;n++}earn(n*POT,b.x,b.y-40);for(const x of wantBuff(h,h.prep)){h.gold-=bp();earn(bp());h.bf[x]=600}h.prep=false}
 else if(k=='altar'){h.dead=false;h.hp=h.mx.hp*0.1;h.need.hp=true;for(const s of MK)if(h[s]<h.mx[s]*0.35)h.need[s]=true;logm(h.name+' đã hồi sinh')}
 else if(k=='market'){let got=0,n=0;for(const key in h.bag){const c=h.bag[key];if(!c||!okT('market',mtier(key)))continue;const u=(mrare(key)?20:5)*Math.pow(2,mtier(key)),q=Math.min(c,Math.floor(S.gold/u));if(q<=0)continue;
   S.gold-=q*u;got+=q*u;n+=q;h.bag[key]-=q;if(!h.bag[key])delete h.bag[key];S.mat[key]=(S.mat[key]||0)+q}
  if(got){gain(h,got);float(b.x,b.y-40,'−'+fmt(got)+' · '+n+' NL','#ffe7a8')}}
 else if(k=='eq'){const it=S.inv.find(i=>i.id==h.buy);h.buy=null;if(it&&h.gold>=it.p){S.inv=S.inv.filter(i=>i!==it);it.rsv=null;pay(h,it.p,b.x,b.y-40);h.eq[it.slot]=it;recalc(h);logm(h.name+' mua '+iname(it)+' ('+QL[it.q][0]+')');float(b.x,b.y-60,iname(it),QL[it.q][2],true)}else if(it)it.rsv=null}
 else if(k=='aca'){const i=h.req;h.req=null;if(i!=null){h.sk[i]++;recalc(h);logm(h.name+' nâng '+SKD[h.cls][i].n+' lên cấp '+h.sk[i]);float(b.x,b.y-60,SKD[h.cls][i].n+' Lv'+h.sk[i],'#9fd0ff',true)}}
 else if(k=='train'){h.lv=100;h.xp=0;recalc(h);logm(h.name+' tập luyện xong, đạt cấp 100')}
 else if(k=='tree'){h.aw++;h.lv=1;h.xp=0;calc(h);for(const s of MK)h[s]=h.mx[s];h.need={};logm(h.name+' thức tỉnh lần '+h.aw+'!');toast(h.name+' thức tỉnh lần '+h.aw+'!');float(b.x,b.y-60,'THỨC TỈNH!','#9ff0ff',true)}
 const d=door(k);h.x=d.x;h.y=d.y+6;h.sc=0;decide(h)}
function die(h,m){h.hp=0;h.dead=true;h.tgt=null;h.hot=0;for(const m of mons){if(m.aggro===h)m.aggro=null;if(m.tb===h)m.tb=null}h.mh=null;logm(h.name+' gục ngã trước '+(m?(MT[m.type]?MT[m.type].p:'')+m.name:'quái')+', linh hồn về Thánh đàn');go(h,'altar')}
const tdr=L=>.5*(1+.04*(L-1));
const atkE=h=>h.atk*(1+(h.rg>0?.3*sf(h.sk[2]):0));
const aspdE=h=>Math.max(0.25,h.aspd/(1+(h.bf.rage>0?.15:0)+(h.rg>0?.2*sf(h.sk[2]):0)+(h.cls=='ass'?h.sy.length*.1*sf(h.sk[1]):0)));
const defE=h=>h.def*(1+(h.cls=='war'&&h.hp<h.mx.hp*0.3?.3*sf(h.sk[1]):0)+(h.fa>0?h.fap:0)+(h.bf.def>0?.2:0));
function solo(h,m){const dps=atkE(h)*1000/(1000+m.def)*(1+h.crit/100*h.cdmg/100)/aspdE(h),t=m.hp/dps,taken=m.atk*1000/(1000+defE(h))*(1-h.eva/100)*(1+(tr(h).taken||0))/MCD*t;return taken<h.hp*0.9+h.pots*h.mx.hp*0.2}
function nearCount(m){let n=0;for(const o of S.hunters)if(o.st=='hunt'&&!o.dead&&o.zone==m.z&&dist(o,m)<180)n++;return n}
function allowed(h,m){if(m.aggro===h||m.type==0||m.type==3)return true;if(m.type==2)return nearCount(m)>=3;return nearCount(m)>=3||solo(h,m)}
function pickTarget(h){let b=null,bd=1e9;for(const m of mons)if(m.z==h.zone&&m.hp>0){if(m.aggro===h)return m;const d=dist(h,m);if(d<bd&&allowed(h,m)){bd=d;b=m}}return b}
const near=(p,z,r)=>mons.filter(o=>o.z==z&&o.hp>0&&dist(p,o)<=r+8*o.sz);
function ring(x,y,r,col){rings.push({x,y,r,col,t:0,sc:CS})}
function hunt(h,dt){
 if(h.hp<h.mx.hp*0.4&&h.pots>0&&h.hot<=0){h.pots--;h.hot=5;float(h.x,h.y-44,'Uống thuốc','#7dff8a')}
 for(const k of MK)if(h[k]<h.mx[k]*0.1)return goHome(h);
 let m=h.tgt;if(!m||m.hp<=0||(m.aggro!==h&&!allowed(h,m)))m=h.tgt=pickTarget(h);
 if(!m){if(!h.path.length)h.path=[fpt(h.zone)];walk(h,dt);return}
 const d=dist(h,m);
 if(d>h.rng+8*m.sz){h.path=[{x:m.x,y:m.y}];walk(h,dt)}
 else{h.path=[];h.face=m.x>h.x?1:-1;if(cast(h,m))return;if(h.cd<=0){h.cd=aspdE(h);attack(h,m)}}
}
function hitM(h,m,mult,cb){if(m.hp<=0)return;const crit=Math.random()*100<h.crit+(cb||0),dmg=Math.max(1,Math.round(atkE(h)*mult*1000/(1000+m.def)*(crit?1+h.cdmg/100:1)));
 m.hp-=dmg;m.hit=0.12;if(!m.aggro)m.aggro=h;m.dm[h.id]=(m.dm[h.id]||0)+dmg;
 float(m.x+R(-6,6),m.y-24*m.sz,fmt(dmg),crit?'#ffe14d':'#fff',crit);
 if(h.ls)h.hp=Math.min(h.mx.hp,h.hp+dmg*h.ls/100);
 if(crit&&h.cls=='ass'){const f=sf(h.sk[1]);h.sy.push(3*f);if(h.sy.length>3)h.sy.shift()}
 if(m.hp<=0)kill(h,m)}
function shoot(h,m,k){shots.push({x:h.x,y:h.y-16,tx:m.x,ty:m.y-10*m.sz,t:0,k:k||h.cls,sc:CS})}
function cast(h,m){const D=SKD[h.cls];
 for(const i of[0,2]){if(h.scd[i]>0)continue;const f=sf(h.sk[i]),c=h.cls+i;
  if(c=='kni0'&&!near(h,h.zone,80).some(o=>o.aggro&&o.aggro!==h&&(o.type>0||o.aggro.hp<o.aggro.mx.hp*0.5)))continue;
  if(c=='kni2'&&h.hp>h.mx.hp*0.6&&m.type==0)continue;
  h.scd[i]=D[i].cd;float(h.x,h.y-62,D[i].n,'#9fd0ff');
  if(c=='war0'){h.swing=0.3;ring(h.x,h.y-10,45,'#ffd9a0');for(const o of near(h,h.zone,45))hitM(h,o,1.5*f)}
  else if(c=='war2'){h.rg=10*f;ring(h.x,h.y-10,30,'#ff7a5a')}
  else if(c=='arc0'){const ts=near(h,h.zone,h.rng+10).sort((a,b)=>dist(h,a)-dist(h,b)).slice(0,3);for(const o of ts){shoot(h,o);hitM(h,o,1.2*f)}}
  else if(c=='arc2'){shoot(h,m,'pierce');hitM(h,m,4*f)}
  else if(c=='mag0'){shoot(h,m,'fire');const ar=near(m,m.z,45);hitM(h,m,2*f);for(const o of ar)if(o!==m)hitM(h,o,1.2*f);ring(m.x,m.y-10,45,'#ff9a3d')}
  else if(c=='mag2'){ring(m.x,m.y-10,60,'#9fe8ff');for(const o of near(m,m.z,60)){o.sl=5*f;o.slp=Math.min(.6,.3*f);hitM(h,o,3*f)}}
  else if(c=='kni0'){ring(h.x,h.y-10,80,'#ffe27a');for(const o of near(h,h.zone,80)){o.aggro=h;o.tb=h;o.tt=6*f}}
  else if(c=='kni2'){h.ft=8*f;ring(h.x,h.y-10,120,'#bcd7ff');for(const o of S.hunters)if(o!==h&&!o.dead&&o.st=='hunt'&&o.zone==h.zone&&dist(o,h)<120){o.fa=8*f;o.fap=.2*f}}
  else if(c=='ass0'){h.swing=0.25;hitM(h,m,2.5*f,30*f)}
  else if(c=='ass2'){h.mh={n:5,t:0}}
  return true}
 return false}
function attack(h,m){h.sat=Math.max(0,h.sat-(1+(tr(h).satD||0)));
 if(h.cls=='arc'||h.cls=='mag')shoot(h,m);else h.swing=0.2;
 hitM(h,m,1);
 if(h.cls=='mag'){const f=sf(h.sk[1]);if(Math.random()<.2*f){ring(m.x,m.y-10,45,'#ffb35a');for(const o of near(m,m.z,45))hitM(h,o,.5*f)}}}
function kill(h,m){if(m.type==3)return bossDown(h,m);const z=zst(m.z),T=MT[m.type],D=dm();
 h.kills++;S.kills++;S.taxAcc+=z.tax*T.tx*D;
 {const tt=tierNow(),ck=mkey(m.z,m.mi,0,tt),rk=mkey(m.z,m.mi,1,tt),ad=(k,n)=>{if(n>0)h.bag[k]=(h.bag[k]||0)+n},lm=h.bf.luck>0?1.2:1;
  if(m.type==0){if(Math.random()<.3*lm)ad(ck,1);if(Math.random()<(.05+Math.max(0,S.D-5)/100)*lm)ad(rk,1)}else if(m.type==1){ad(ck,RI(3,5));ad(rk,RI(1,2))}else{ad(ck,10);ad(rk,5)}}
 {const gp=[[.005,1],[.05,3],[.3,10]][m.type];if(Math.random()<gp[0])gemDrop(gp[1],m)}
 const sh=S.hunters.filter(o=>!o.dead&&m.dm[o.id]>0),tot=sh.reduce((a,o)=>a+m.dm[o.id],0)||1;if(!sh.length)sh.push(h);
 const kc=S.kc[m.z+'-'+m.mi]||(S.kc[m.z+'-'+m.mi]={a:0,b:0,pe:0,pb:0});kc.a++;kc.b++;if(kc.a>=10){kc.a=0;kc.pe=1}if(kc.b>=100){kc.b=0;kc.pb=1}
 for(const o of sh){const q=sh.length>1?m.dm[o.id]/tot:1,zm=hi()?1:zoneOf(o.lv)==m.z?1.25:zoneOf(o.lv)>m.z?0.75:1,pen=o.aw>S.D-1&&o.aw<5?0.5:1;
  gain(o,z.g*T.g*D*(1+(tr(o).gold||0))*q);gainXp(o,z.xp*T.xp*D*zm*pen*q)}
 if(m.type==2){logm(h.name+' hạ gục '+T.p+m.name+'!');toast(h.name+' hạ gục '+T.p+m.name+'!')}
 for(const o of S.hunters)if(o.tgt===m)o.tgt=null}
function gainXp(h,x){if(h.lv>=100)return;h.xp+=x;let up=false;while(h.lv<100&&h.xp>=need(h.lv)){h.xp-=need(h.lv);h.lv++;up=true}if(h.lv>=100)h.xp=0;
 if(up){recalc(h);float(h.x,h.y-52,'LÊN CẤP '+h.lv,'#ffd45a',true);if(h.lv%10==0)logm(h.name+' đạt cấp '+h.lv);const nz=zoneFor(h);if(nz!=h.zone&&h.st=='hunt'){h.zone=nz;h.tgt=null;h.st='walk';h.goal='field';h.path=route(h,fpt(nz))}}}
function hurt(h,m){if(Math.random()*100<h.eva){float(h.x,h.y-40,'Né','#bfe3ff');return}
 let d=m.atk*1000/(1000+defE(h))*(1+(tr(h).taken||0));
 if(h.ft>0)d*=1-tdr(h.sk[2]);
 if(h.cls=='kni'&&Math.random()<.2*sf(h.sk[1])){d*=.5;float(h.x-12,h.y-58,'Chặn','#bcd7ff')}
 d=Math.max(1,Math.round(d));h.hp-=d;h.mood=Math.max(0,h.mood-(1+(tr(h).moodD||0)));float(h.x+R(-5,5),h.y-40,'-'+fmt(d),'#ff6b6b');if(h.hp<=0)die(h,m)}
function updH(h,dt){
 h.cd-=dt;if(h.swing>0)h.swing-=dt;if(h.hot>0&&!h.dead){h.hot-=dt;h.hp=Math.min(h.mx.hp,h.hp+h.mx.hp*0.2/5*dt)}
 for(let i=0;i<3;i++)if(h.scd[i]>0)h.scd[i]-=dt;
 for(const k in h.bf){h.bf[k]-=dt;if(h.bf[k]<=0)delete h.bf[k]}
 if(h.rg>0)h.rg-=dt;if(h.ft>0)h.ft-=dt;if(h.fa>0)h.fa-=dt;if(h.sy.length){for(let i=0;i<h.sy.length;i++)h.sy[i]-=dt;h.sy=h.sy.filter(v=>v>0)}
 if(h.mh){if(h.dead||h.st!='hunt')h.mh=null;else{h.mh.t-=dt;if(h.mh.t<=0){h.mh.t=0.4;const m=h.tgt;if(m&&m.hp>0&&dist(h,m)<=h.rng+8*m.sz+5){h.swing=0.15;hitM(h,m,.8*sf(h.sk[2]))}if(--h.mh.n<=0)h.mh=null}}}
 if(h.st=='idle'){h.t-=dt;if(h.t<=0)decide(h)}
 else if(h.st=='walk'){if(walk(h,dt))arrive(h)}
 else if(h.st=='wait'){h.t-=dt;if(h.t<=0){h.t=1;if(h.toRoom&&h.goal!='altar')return go(h,'hall');if(!canHunt(h)||h.goal=='altar')arrive(h);else decide(h)}}
 else if(h.st=='in'){h.t-=dt;if(h.t<=0)finish(h)}
 else if(h.st=='hunt'){if(h.toRoom||!canHunt(h)||h.req!=null||h.buy!=null||h.zone==3&&!h.bm)return goHome(h);hunt(h,dt)}
}
function makeItem(j){let r=Math.random()*100,q=0;for(;q<4;q++){r-=QL[q][3];if(r<0)break}const M=MAIN[j.slot],x=Math.pow(2,j.tier)*QL[q][1];
 const pool=[...SUBS].sort(()=>Math.random()-.5).slice(0,4);return{id:S.nit++,slot:j.slot,cls:j.cls||null,z:j.z,tier:j.tier,q,v:Math.round(M[1][j.z]*x),p:Math.round(M[2][j.z]*x),subs:pool.map(s=>[s[0],RI(s[2],s[3])]),rsv:null}}
function recipe(z,t,slot){const r=RC[slot],o=[[mkey(z,0,0,t),r[0]],[mkey(z,1,0,t),r[1]],[mkey(z,0,1,t),r[2]],[mkey(z,1,1,t),r[3]]];if(t>=5)for(let oz=0;oz<3;oz++)if(oz!=z)o.push([mkey(oz,0,0,t),5],[mkey(oz,1,0,t),5]);return o}
const rname=k=>{const[z,mi,r]=k.split('|')[0].split('-').map(Number);return MAT[z][mi][r]};
function craft(z,t,slot,cls){const rc=recipe(z,t,slot);if(!okT('smith',t)||rc.some(([k,n])=>(S.mat[k]||0)<n))return;
 for(const[k,n]of rc){S.mat[k]-=n;if(!S.mat[k])delete S.mat[k]}S.forge.push({z,tier:t,slot,cls,t:30});logm('Bắt đầu rèn '+(slot=='wpn'?WPN[cls]:SLN[slot])+' '+ZADJ[z])}
function unres(h){if(h.buy!=null){const it=S.inv.find(i=>i.id==h.buy);if(it)it.rsv=null;h.buy=null}}
function toRoom(h){unres(h);S.hunters=S.hunters.filter(o=>o!==h);S.room.push(strip(h));if(sel===h)sel=null;for(const m of mons)if(m.aggro===h)m.aggro=null;logm(h.name+' vào phòng chờ')}
// ---------- monsters ----------
function spawnPos(zi){const hs=S.hunters.filter(h=>h.zone==zi&&(h.sc||0)==zi+1&&(h.st=='hunt'||h.st=='walk'&&h.goal=='field'));if(hs.length){const o=pick(hs),a=R(0,6.28),r=R(50,150);return{x:clamp(o.x+Math.cos(a)*r,170,ZW-60),y:clamp(o.y+Math.sin(a)*r*.7,90,ZH-40)}}const p=rp(zi);return{x:p.x,y:p.y}}
const fpt=zi=>zi==3?rp(3):{...spawnPos(zi),sc:zi+1};
function spawnMon(zi){const z=ZONES[zi],zs=zst(zi),mi=RI(0,z.mons.length-1),mt=z.mons[mi],kc=S.kc[zi+'-'+mi];let type=0;
 if(kc&&kc.pb){kc.pb=0;if(Math.random()<.3&&!mons.some(m=>m.z==zi&&m.type==2))type=2}
 if(!type&&kc&&kc.pe){kc.pe=0;if(Math.random()<.5&&mons.filter(m=>m.z==zi&&m.type==1).length<2)type=1}
 const T=MT[type],D=dm();
 const m={z:zi,mi,type,name:mt[0],c:mt[1],s:mt[2],...spawnPos(zi),mhp:Math.round(zs.hp*T.hp*D),atk:zs.atk*T.atk*D,def:zs.def*D,cd:R(0,2),wx:0,wy:0,wt:0,aggro:null,sz:T.sz,anim:R(0,6),hit:0,face:1,dm:{},tt:0,tb:null,sw:10,sl:0,slp:0};m.hp=m.mhp;mons.push(m);
 if(type==2){logm(T.p+m.name+' xuất hiện ở '+z.n+'!');toast(T.p+m.name+' xuất hiện ở '+z.n+'!')}}
function spawnBoss(){const z=ZONES[2],D=dm(),m={z:3,mi:0,type:3,name:'Kẻ Giữ Cửa Vạn Giới',c:'#6b6478',s:'gate',x:BOSSP.x,y:BOSSP.y,mhp:Math.round(z.hp*500*D),atk:z.atk*10*D,def:z.def*D,cd:2,wx:0,wy:0,wt:0,aggro:null,sz:2.4,anim:0,hit:0,face:1,dm:{},tt:0,tb:null,sw:10,sl:0,slp:0,rage:false};m.hp=m.mhp;mons.push(m);
 logm('Kẻ Giữ Cửa Vạn Giới đã xuất hiện ở Hư Không!');toast('Kẻ Giữ Cửa Vạn Giới xuất hiện!')}
function endBoss(msg){S.bs={st:'cd',t:300};mons=mons.filter(m=>m.type!=3);for(const h of S.hunters){h.bm=false;h.prep=false}logm(msg)}
function bossDown(h,m){const N=S.D-1,p=.1*(h.bf.luck>0?1.1:1);m.hp=0;gemDrop(30,m);for(const o of S.hunters)if(o.tgt===m)o.tgt=null;
 if(Math.random()<p){S.cores[N]=(S.cores[N]||0)+1;toast('Rơi Lõi thế giới '+N+'!');logm(h.name+' hạ Kẻ Giữ Cửa, rơi Lõi thế giới '+N+'!');float(m.x,m.y-110,'LÕI THẾ GIỚI '+N,'#d9a6ff',true)}
 else toast('Đã hạ Kẻ Giữ Cửa Vạn Giới, không rơi lõi');endBoss(h.name+' hạ gục Kẻ Giữ Cửa Vạn Giới')}
function bossTick(dt){if(!hi())return;const B=S.bs;B.t-=dt;
 if(B.st=='called'&&B.t<=0){spawnBoss();B.st='live';B.t=600}
 else if(B.st=='live'){const m=mons.find(x=>x.type==3);if(!m)return;if(B.t<=60&&!m.rage){m.rage=true;m.atk*=1.25;m.def*=1.25;toast('Kẻ Giữ Cửa cuồng bạo!')}if(B.t<=0)endBoss('Kẻ Giữ Cửa Vạn Giới biến mất')}
 else if(B.st=='cd'&&B.t<=0){B.st='ready';B.t=0;logm('Kẻ Giữ Cửa Vạn Giới đã sẵn sàng')}}
function callBoss(){if(!hi()||S.bs.st!='ready')return;S.bs={st:'called',t:60};let n=0;
 for(const h of S.hunters)if(!h.dead&&!h.toRoom&&h.buy==null&&h.req==null&&canHunt(h)&&(h.st=='hunt'&&h.zone<3||h.st=='walk'&&h.goal=='field')){h.bm=true;h.prep=true;goHome(h);n++}
 logm('Gọi Kẻ Giữ Cửa Vạn Giới: '+n+' thợ săn về chuẩn bị');toast(n+' thợ săn về chuẩn bị đánh boss')}
const vh=(a,m)=>a&&!a.dead&&a.st=='hunt'&&a.zone==m.z&&S.hunters.includes(a);
function updM(m,dt){
 m.anim+=dt*4;m.cd-=dt;m.hit-=dt;if(m.sl>0)m.sl-=dt;let a=m.aggro;
 if(!vh(a,m))a=m.aggro=null;
 if(m.tt>0){m.tt-=dt;if(vh(m.tb,m))a=m.aggro=m.tb;else m.tt=0}
 else if(m.type>=2){m.sw-=dt;if(m.sw<=0){m.sw=10;let b=null,bv=0;for(const o of S.hunters)if(vh(o,m)&&(m.dm[o.id]||0)>bv){bv=m.dm[o.id];b=o}if(b)a=m.aggro=b}}
 if(!a&&m.type==0)for(const h of S.hunters)if(vh(h,m)&&dist(h,m)<AGR){a=m.aggro=h;break}
 if(a){const d=dist(a,m);if(d>20*m.sz)step(m,a.x,a.y,(m.type==3?14:m.type==2?28:36)*dt);else if(m.cd<=0){m.cd=MCD*(m.sl>0?1+m.slp:1)/(m.rage?1.25:1);hurt(a,m)}}
 else if(m.type!=3){m.wt-=dt;if(m.wt<=0){m.wt=R(2,5);const[ww,wh]=SCW[m.z+1];m.wx=clamp(m.x+R(-50,50),170,ww-60);m.wy=clamp(m.y+R(-35,35),90,wh-40)}step(m,m.wx,m.wy,(m.type==2?8:16)*dt)}
}
// ---------- loop ----------
function tick(dt){
 now+=dt;
 for(const h of [...S.hunters]){CS=h.sc||0;updH(h,dt)}
 for(const m of mons){CS=m.z+1;updM(m,dt)}CS=0;
 bossTick(dt);
 mons=mons.filter(m=>m.hp>0);
 ZONES.forEach((z,i)=>{const n=mons.filter(m=>m.z==i&&m.type==0).length,hz=S.hunters.filter(h=>h.zone==i&&h.st=='hunt').length;spawnT[i]-=dt;const f=[1,1.5,3][(S.dens[i]||1)-1];if(n<Math.round(Math.min(18,6+hz*2)*f)&&spawnT[i]<=0){spawnMon(i);spawnT[i]=1/f}});
 if(S.forge.length){const j=S.forge[0];j.t-=dt;if(j.t<=0){S.forge.shift();const it=makeItem(j);S.inv.push(it);const b=BLD.smith;float(b.x,b.y-60,iname(it),QL[it.q][2],true);logm('Lò rèn xong '+iname(it)+' ('+QL[it.q][0]+')')}}
 taxT-=dt;if(taxT<=0){taxT=60;if(S.taxAcc>0){const b=BLD.hall;earn(S.taxAcc,b.x,b.y-70);float(b.x,b.y-92,'Thuế','#ffd45a',true);S.taxAcc=0}}
 for(const r of rings)r.t+=dt/0.4;rings=rings.filter(r=>r.t<1);
 for(const s of shots)s.t+=dt/0.18;shots=shots.filter(s=>s.t<1);
 for(const f of fx)f.t+=dt;fx=fx.filter(f=>f.t<(f.big?1.1:.75));
 inc=inc.filter(e=>now-e[0]<120);
}
let last=performance.now(),uiT=0,saveT=0;
function frame(t){const real=Math.min(0.05,(t-last)/1000);last=t;
 for(let i=0;i<speed;i++)tick(real);
 camFollow(real);draw(t/1000);uiT-=real;if(uiT<=0){uiT=0.33;hud();if(!ptr){renderTab();renderCard()}}
 saveT-=real;if(saveT<=0){saveT=5;save()}
 requestAnimationFrame(frame)}
// ---------- drawing ----------
function rnd(seed){return()=>(seed=(seed*16807)%2147483647)/2147483647}
function rr(g,x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
function tree(g,x,y,s,c1,c2){g.fillStyle='#0003';g.beginPath();g.ellipse(x,y+2,s,s*.4,0,0,7);g.fill();g.fillStyle='#5b3b24';g.fillRect(x-2,y-s*.6,4,s*.7);g.fillStyle=c2;g.beginPath();g.arc(x,y-s*1.1,s,0,7);g.fill();g.fillStyle=c1;g.beginPath();g.arc(x-s*.25,y-s*1.3,s*.7,0,7);g.fill()}
const AGR=120,BGS=2,SCBG=['#3f6a39','#1d4423','#232f1c','#24100d','#0a0612'],SCW=[[TW,TH],[ZW,ZH],[ZW,ZH],[ZW,ZH],[1000,700]];
const TWALL=[90,100,1310,990];
function buildBG(sc){const[w,h]=SCW[sc],c=document.createElement('canvas');c.width=w*BGS;c.height=h*BGS;const g=c.getContext('2d'),r=rnd(11+sc*7),RR=(a,b)=>a+r()*(b-a);g.scale(BGS,BGS);
 const dots=(n,x0,y0,x1,y1,cols,s)=>{for(let i=0;i<n;i++){g.fillStyle=cols[i%cols.length];g.fillRect(RR(x0,x1),RR(y0,y1),s,s*.66)}};
 const blob=(x,y,rx,ry,col)=>{g.fillStyle=col;g.beginPath();g.ellipse(x,y,rx,ry,0,0,7);g.fill()};
 const rock=(x,y,s,c1,c2)=>{blob(x,y+s*.3,s*1.15,s*.38,'#0003');g.fillStyle=c2;g.beginPath();g.moveTo(x-s,y+s*.3);g.lineTo(x-s*.7,y-s*.5);g.lineTo(x+s*.2,y-s*.8);g.lineTo(x+s,y-s*.1);g.lineTo(x+s*.8,y+s*.35);g.closePath();g.fill();g.fillStyle=c1;g.beginPath();g.moveTo(x-s*.7,y-s*.5);g.lineTo(x+s*.2,y-s*.8);g.lineTo(x+s*.5,y-s*.3);g.lineTo(x-s*.4,y-s*.1);g.closePath();g.fill()};
 const bush=(x,y,s,c1,c2)=>{blob(x,y+2,s*1.25,s*.42,'#0003');blob(x-s*.55,y-s*.4,s*.7,s*.6,c2);blob(x+s*.55,y-s*.4,s*.7,s*.6,c2);blob(x,y-s*.75,s*.8,s*.7,c1)};
 const grass=(x,y,col)=>{g.strokeStyle=col;g.lineWidth=1.6;g.beginPath();for(const d of[-3,0,3]){g.moveTo(x+d,y);g.lineTo(x+d*1.7,y-7-r()*5)}g.stroke()};
 const flowers=(x,y)=>{const cs=['#ffd45a','#ff8fb1','#ffffff','#b48cff'];for(let i=0;i<6;i++){g.fillStyle=cs[(i+(x|0))%4];g.beginPath();g.arc(x+RR(-12,12),y+RR(-6,6),2,0,7);g.fill()}};
 const deadTree=(x,y,s)=>{blob(x,y+2,s*.8,s*.25,'#0004');g.strokeStyle='#2e2419';g.lineCap='round';g.lineWidth=s*.22;g.beginPath();g.moveTo(x,y);g.lineTo(x,y-s*1.6);g.stroke();g.lineWidth=s*.11;g.beginPath();g.moveTo(x,y-s);g.lineTo(x-s*.6,y-s*1.5);g.moveTo(x,y-s*1.25);g.lineTo(x+s*.55,y-s*1.8);g.moveTo(x,y-s*1.6);g.lineTo(x-s*.25,y-s*2.05);g.stroke()};
 const segD=(x,y,a,b)=>{const dx=b.x-a.x,dy=b.y-a.y,l=dx*dx+dy*dy,t=clamp(((x-a.x)*dx+(y-a.y)*dy)/l,0,1);return Math.hypot(x-a.x-t*dx,y-a.y-t*dy)};
 const sign=()=>{g.fillStyle='#6b4428';g.fillRect(70,ZE.y-60,5,48);g.fillStyle='#a87a48';g.beginPath();g.moveTo(42,ZE.y-70);g.lineTo(104,ZE.y-70);g.lineTo(104,ZE.y-50);g.lineTo(42,ZE.y-50);g.lineTo(34,ZE.y-60);g.closePath();g.fill();g.fillStyle='#fff3d6';g.font='800 12px Nunito,sans-serif';g.fillText('Thị trấn',50,ZE.y-56)};
 if(sc==0){const[X0,Y0,X1,Y1]=TWALL;
  g.fillStyle='#4a7a42';g.fillRect(0,0,w,h);dots(1200,0,0,w,h,['#41703a','#57894d'],4);
  g.fillStyle='#8cbf6e';g.fillRect(X0,Y0,X1-X0,Y1-Y0);dots(2200,X0,Y0,X1,Y1,['#7fb162','#99ca7b','#86b86b'],3);
  const segs=[];for(const k in BLD)segs.push([FOUNT,door(k)]);segs.push([FOUNT,{x:w,y:TG.y}]);
  g.lineCap='round';g.lineJoin='round';
  for(const[a,b]of segs){g.strokeStyle='#b39a66';g.lineWidth=40;g.beginPath();g.moveTo(a.x,a.y);g.lineTo(b.x,b.y);g.stroke()}
  for(const[a,b]of segs){g.strokeStyle='#d8c48f';g.lineWidth=32;g.beginPath();g.moveTo(a.x,a.y);g.lineTo(b.x,b.y);g.stroke()}
  blob(FOUNT.x,FOUNT.y,165,98,'#b39a66');blob(FOUNT.x,FOUNT.y,158,92,'#d8c48f');
  for(const[a,b]of segs){const L=Math.hypot(b.x-a.x,b.y-a.y);for(let s=0;s<L;s+=7){const t=s/L,o=RR(-13,13);g.fillStyle=r()<.5?'#c9b37e':'#e6d6a6';g.beginPath();g.ellipse(a.x+(b.x-a.x)*t+o*.3,a.y+(b.y-a.y)*t+o,3.2,2.2,0,0,7);g.fill()}}
  for(let i=0;i<500;i++){const a=r()*6.28,q=Math.sqrt(r());g.fillStyle=r()<.5?'#c9b37e':'#e6d6a6';g.beginPath();g.ellipse(FOUNT.x+Math.cos(a)*150*q,FOUNT.y+Math.sin(a)*86*q,3.4,2.3,0,0,7);g.fill()}
  const ok=(x,y,d)=>{if(Math.hypot((x-FOUNT.x)/180,(y-FOUNT.y)/110)<1)return false;for(const k in BLD)if(Math.abs(x-BLD[k].x)<d+40&&y>BLD[k].y-d-60&&y<BLD[k].y+d+40)return false;for(const[a,b]of segs)if(segD(x,y,a,b)<d)return false;return true};
  for(let i=0;i<260;i++){const x=RR(X0+30,X1-30),y=RR(Y0+30,Y1-20);if(!ok(x,y,24))continue;const t=r();if(t<.12)tree(g,x,y,13+r()*5,'#4f8f45','#3b7337');else if(t<.32)bush(x,y,9+r()*4,'#5ea34f','#477f3c');else if(t<.5)flowers(x,y);else if(t<.6)rock(x,y,6+r()*5,'#b9bec4','#8d939a');else grass(x,y,'#5e9a4c')}
  for(const[dx,dy]of[[-175,-30],[175,-30],[-175,40],[175,40]]){const x=FOUNT.x+dx,y=FOUNT.y+dy;blob(x,y+2,7,3,'#0004');g.fillStyle='#3b3f46';g.fillRect(x-2,y-34,4,36);g.fillStyle='#ffe9a8';g.shadowColor='#ffd77a';g.shadowBlur=12;g.fillRect(x-5,y-44,10,11);g.shadowBlur=0;g.fillStyle='#3b3f46';g.fillRect(x-6,y-46,12,3)}
  // outside: trees ring
  for(let i=0;i<220;i++){const x=RR(-10,w+10),y=RR(-10,h+20);if(x>X0-30&&x<X1+30&&y>Y0-40&&y<Y1+30)continue;if(x>X1&&Math.abs(y-TG.y)<60)continue;tree(g,x,y,14+r()*8,'#2f6b35','#24552a')}
  // wall (slightly tilted: top face + front face)
  const wt='#a9adb3',wf='#7d8188',wd='#5d6168',T=24,F=16;
  const hw=(x0,x1,y)=>{g.fillStyle=wf;g.fillRect(x0,y+T/2,x1-x0,F);g.fillStyle=wt;g.fillRect(x0,y-T/2,x1-x0,T);g.fillStyle=wd;for(let x=x0;x<x1;x+=26)g.fillRect(x,y+T/2,2,F);g.fillStyle='#c3c7cc';for(let x=x0+4;x<x1-8;x+=18)g.fillRect(x,y-T/2-6,10,7)};
  const vw=(x,y0,y1)=>{g.fillStyle=wf;g.fillRect(x-T/2,y1,T,F);g.fillStyle=wt;g.fillRect(x-T/2,y0,T,y1-y0);g.fillStyle=wd;g.fillRect(x+T/2-3,y0,3,y1-y0);g.fillStyle='#c3c7cc';for(let y=y0+6;y<y1-6;y+=18)g.fillRect(x-T/2-5,y,7,10)};
  hw(X0-T/2,X1+T/2,Y0);vw(X0,Y0,Y1);vw(X1,Y0,TG.y-56);vw(X1,TG.y+56,Y1);hw(X0-T/2,X1+T/2,Y1);
  for(const s of[-1,1]){const y=TG.y+s*58;g.fillStyle='#0003';g.fillRect(X1-22,y+22,48,10);g.fillStyle=wf;g.fillRect(X1-22,y-6,44,30);g.fillStyle=wt;g.fillRect(X1-22,y-26,44,22);g.fillStyle='#8e3b2f';g.beginPath();g.moveTo(X1-28,y-24);g.lineTo(X1,y-56);g.lineTo(X1+28,y-24);g.fill();g.fillStyle='#ffffff26';g.beginPath();g.moveTo(X1-28,y-24);g.lineTo(X1,y-56);g.lineTo(X1,y-48);g.lineTo(X1-18,y-24);g.fill()}
 }else if(sc<4){const zi=sc-1,Z=[['#3f8048','#2b5f33'],['#4b5e3d','#313f2a'],['#5a2c22','#361812']][zi],gr=g.createLinearGradient(0,0,w*.3,h);gr.addColorStop(0,Z[0]);gr.addColorStop(1,Z[1]);g.fillStyle=gr;g.fillRect(0,0,w,h);
  dots(1600,0,0,w,h,['#ffffff0d','#0000001a'],4);
  const P=[];let px=0,py=ZE.y;for(let i=0;i<14;i++){P.push({x:px,y:py});px+=RR(80,110);py=clamp(py+RR(-70,70),140,h-140)}
  g.lineCap='round';g.lineJoin='round';g.strokeStyle=zi==2?'#4a2a22':zi==1?'#5b5a3b':'#8a7a4f';g.lineWidth=46;g.beginPath();P.forEach((p,i)=>i?g.lineTo(p.x,p.y):g.moveTo(p.x,p.y));g.stroke();g.strokeStyle=zi==2?'#6a3a2c':zi==1?'#6f6c48':'#a8955f';g.lineWidth=34;g.stroke();
  const cl=(x,y)=>Math.hypot((x-w*.56)/(w*.4),(y-h*.52)/(h*.38))<1,onP=(x,y,d)=>P.some((p,i)=>i&&segD(x,y,P[i-1],p)<d);
  if(zi==0){for(let i=0;i<14;i++)blob(RR(0,w),RR(0,h),RR(80,180),RR(30,60),'#ffffff0b');
   for(let i=0;i<420;i++){const x=RR(-10,w+10),y=RR(-10,h+20);if(onP(x,y,30))continue;const t=r(),inC=cl(x,y);
    if(t<(inC?.03:.3))tree(g,x,y,14+r()*10,'#2d6b34','#1f5226');else if(t<.36)bush(x,y,8+r()*4,'#3f8a45','#2f6f37');else if(t<.56){g.fillStyle='#efe2c4';g.fillRect(x-1.5,y-5,3,5);blob(x,y-6,5,3.5,r()<.5?'#d4534a':'#e0a040')}else if(t<.62)rock(x,y,5+r()*6,'#9ea7a0','#737d76');else grass(x,y,'#5c9a5a')}}
  if(zi==1){for(let i=0;i<22;i++){const x=RR(60,w-40),y=RR(60,h-40),rx=RR(30,80),ry=RR(12,26);if(onP(x,y,rx+20))continue;blob(x,y,rx+6,ry+4,'#5d7448');blob(x,y,rx,ry,'#24331f');blob(x-rx*.3,y-ry*.3,rx*.35,ry*.25,'#3d5a46');for(let j=0;j<3;j++)if(r()<.6)blob(x+RR(-rx*.6,rx*.6),y+RR(-ry*.5,ry*.5),6,3,'#6f9a4a')}
   for(let i=0;i<520;i++){const x=RR(-10,w+10),y=RR(-10,h+20);if(onP(x,y,26))continue;const t=r(),inC=cl(x,y);
    if(t<(inC?.03:.22))deadTree(x,y,14+r()*10);else if(t<.38)grass(x,y,'#8ba35c');else if(t<.44)bush(x,y,7+r()*3,'#56703f','#435833');else if(t<.48)rock(x,y,5+r()*4,'#7c8572','#5a6253')}}
  if(zi==2){g.save();for(let i=0;i<18;i++){let x=RR(40,w-60),y=RR(60,h-40);g.strokeStyle='#ff8a3d';g.lineWidth=3;g.shadowColor='#ff6a00';g.shadowBlur=10;g.beginPath();g.moveTo(x,y);for(let s=0;s<5;s++){x+=8+r()*16;y+=r()*18-9;g.lineTo(x,y)}g.stroke()}g.restore();
   for(let i=0;i<9;i++){const x=RR(80,w-60),y=RR(80,h-60),rx=RR(26,60),ry=RR(10,22);if(onP(x,y,rx+20))continue;blob(x,y,rx+7,ry+5,'#2a120e');g.save();g.shadowColor='#ff6a00';g.shadowBlur=18;blob(x,y,rx,ry,'#e8561f');g.restore();blob(x-rx*.2,y-ry*.2,rx*.55,ry*.45,'#ffa53a')}
   for(let i=0;i<22;i++){const x=RR(0,w),y=RR(-30,40);g.fillStyle='#2a120e';g.beginPath();g.moveTo(x-70,y+60);g.lineTo(x,y-20);g.lineTo(x+70,y+60);g.fill()}
   for(let i=0;i<300;i++){const x=RR(-10,w+10),y=RR(40,h+20);if(onP(x,y,28))continue;const t=r(),inC=cl(x,y);if(t<(inC?.05:.3))rock(x,y,8+r()*14,'#4a2a24','#2e1714');else if(t<.4){g.fillStyle='#ffffff14';g.fillRect(x,y,3,2)}}}
  sign();
 }else{const gr=g.createRadialGradient(w/2,h/2,40,w/2,h/2,w*.7);gr.addColorStop(0,'#2b1a3d');gr.addColorStop(1,'#0a0612');g.fillStyle=gr;g.fillRect(0,0,w,h);
  for(let i=0;i<260;i++){g.fillStyle=r()<.5?'#c9a6ff55':'#ffffff44';g.fillRect(RR(0,w),RR(0,h),2,2)}
  for(let i=0;i<14;i++){const x=RR(40,w-40),y=RR(40,h-40);if(Math.hypot((x-w/2)/360,(y-h*.55)/220)<1)continue;blob(x,y+18,26,6,'#0006');g.fillStyle='#3d2a55';g.beginPath();g.moveTo(x-26,y);g.lineTo(x+26,y);g.lineTo(x+8,y+22);g.lineTo(x-6,y+18);g.closePath();g.fill();blob(x,y,26,8,'#5a3d7a')}
  blob(w/2,h*.55+16,330,150,'#08040e');blob(w/2,h*.55,330,150,'#3d2a55');blob(w/2,h*.55,300,132,'#2b1d40');g.strokeStyle='#9b6bd6';g.lineWidth=3;g.beginPath();g.ellipse(w/2,h*.55,250,106,0,0,7);g.stroke();g.lineWidth=1.5;g.beginPath();g.ellipse(w/2,h*.55,210,88,0,0,7);g.stroke();
  for(let i=0;i<16;i++){const a=i/16*6.28;g.fillStyle='#c77dff';g.fillRect(w/2+Math.cos(a)*230-3,h*.55+Math.sin(a)*97-3,6,6)}
  sign()}
 bg=c;bgSc=sc}
function label(b,txt,dim){ctx.font='800 13px Nunito,sans-serif';const tw=ctx.measureText(txt).width;ctx.fillStyle=dim?'#3b2a1e99':'#3b2a1ee6';rr(ctx,b.x-tw/2-8,b.y+26,tw+16,20,6);ctx.fill();ctx.fillStyle='#fff3d6';ctx.textAlign='center';ctx.fillText(txt,b.x,b.y+41);ctx.textAlign='left'}
function house(k,T){const b=BLD[k],w=b.big?118:92,hh=b.big?52:42,x=b.x-w/2,y=b.y-hh+20;
 ctx.fillStyle='#0003';ctx.beginPath();ctx.ellipse(b.x,b.y+22,w/2+6,9,0,0,7);ctx.fill();
 ctx.fillStyle='#cdb88f';ctx.beginPath();ctx.moveTo(x+w,y);ctx.lineTo(x+w+12,y-7);ctx.lineTo(x+w+12,y+hh-7);ctx.lineTo(x+w,y+hh);ctx.fill();ctx.fillStyle='#efe2c4';ctx.fillRect(x,y,w,hh);ctx.fillStyle='#d6c49e';ctx.fillRect(x,y+hh-8,w,8);
 {const tp=y-(b.big?44:32);ctx.fillStyle=b.c;ctx.beginPath();ctx.moveTo(x+w+10,y+2);ctx.lineTo(b.x,tp);ctx.lineTo(b.x+12,tp-7);ctx.lineTo(x+w+22,y-5);ctx.fill();ctx.fillStyle='#0000003a';ctx.fill()}
 ctx.fillStyle=b.c;ctx.beginPath();ctx.moveTo(x-10,y+2);ctx.lineTo(b.x,y-(b.big?44:32));ctx.lineTo(x+w+10,y+2);ctx.fill();
 ctx.fillStyle='#ffffff30';ctx.beginPath();ctx.moveTo(x-10,y+2);ctx.lineTo(b.x,y-(b.big?44:32));ctx.lineTo(b.x,y-(b.big?38:26));ctx.lineTo(x-2,y+2);ctx.fill();
 ctx.fillStyle='#5a3a22';rr(ctx,b.x-9,b.y-2,18,22,6);ctx.fill();ctx.fillStyle='#ffd77a';ctx.fillRect(x+10,y+11,13,11);ctx.fillRect(x+w-23,y+11,13,11);
 if(k=='smith'){ctx.fillStyle='#555';ctx.fillRect(x+w-22,y-26,11,22)}
 if(k=='eq'){ctx.strokeStyle='#dfe6ee';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(b.x-7,y-8);ctx.lineTo(b.x+7,y-22);ctx.moveTo(b.x+7,y-8);ctx.lineTo(b.x-7,y-22);ctx.stroke()}
 if(k=='market'){ctx.fillStyle='#fff3d6';for(let i=0;i<4;i++)ctx.fillRect(x+4+i*(w-8)/4,y+hh-10,(w-8)/8,4)}
 if(k=='aca'){ctx.fillStyle='#f2e6c8';ctx.fillRect(b.x-9,y-19,18,11);ctx.strokeStyle='#2d5f9e';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(b.x,y-19);ctx.lineTo(b.x,y-8);ctx.stroke()}
 if(k=='temple'){ctx.fillStyle='#e8f6f3';ctx.fillRect(x+6,y,6,hh-8);ctx.fillRect(x+w-12,y,6,hh-8)}
 if(b.big){ctx.strokeStyle='#5a3a22';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(b.x,y-44);ctx.lineTo(b.x,y-64);ctx.stroke();ctx.fillStyle='#f2b134';ctx.beginPath();ctx.moveTo(b.x,y-64);ctx.lineTo(b.x+16+Math.sin(T*4)*2,y-58);ctx.lineTo(b.x,y-52);ctx.fill()}
 label(b,b.n+(k=='hall'?' · '+S.hall:UPG.includes(k)?' · '+lvB(k):''))}
function drawTree(T){const b=BLD.tree;ctx.fillStyle='#0003';ctx.beginPath();ctx.ellipse(b.x,b.y+22,46,10,0,0,7);ctx.fill();ctx.fillStyle='#6b4428';ctx.beginPath();ctx.moveTo(b.x-12,b.y+20);ctx.lineTo(b.x-6,b.y-30);ctx.lineTo(b.x+6,b.y-30);ctx.lineTo(b.x+12,b.y+20);ctx.fill();
 for(const[dx,dy,r,c]of[[-26,-44,24,'#2f7d4a'],[24,-46,24,'#2f7d4a'],[0,-66,30,'#3c9a5a'],[-12,-52,20,'#4fb36d'],[14,-60,18,'#62c47e']]){ctx.fillStyle=c;ctx.beginPath();ctx.arc(b.x+dx,b.y+dy,r,0,7);ctx.fill()}
 for(let i=0;i<6;i++){const p=(T*0.3+i/6)%1,a=i*1.1;ctx.fillStyle=`rgba(190,255,230,${1-p})`;ctx.beginPath();ctx.arc(b.x+Math.cos(a)*30,b.y-40-p*40,2,0,7);ctx.fill()}label(b,b.n)}
function drawTrain(T){const b=BLD.train;ctx.fillStyle='#c9ad74';rr(ctx,b.x-50,b.y-24,100,46,6);ctx.fill();ctx.strokeStyle='#7a5a3a';ctx.lineWidth=3;rr(ctx,b.x-50,b.y-24,100,46,6);ctx.stroke();
 for(const dx of[-24,24]){ctx.fillStyle='#7a5a3a';ctx.fillRect(b.x+dx-2,b.y-18,4,32);ctx.fillStyle='#d9b77a';ctx.beginPath();ctx.ellipse(b.x+dx,b.y-6+Math.sin(T*6+dx)*1,9,12,0,0,7);ctx.fill();ctx.beginPath();ctx.arc(b.x+dx,b.y-24,7,0,7);ctx.fill()}label(b,b.n)}
function drawAltar(T){const b=BLD.altar;ctx.fillStyle='#0003';ctx.beginPath();ctx.ellipse(b.x,b.y+20,34,8,0,0,7);ctx.fill();ctx.fillStyle='#d9dde3';ctx.fillRect(b.x-28,b.y+4,56,14);ctx.fillStyle='#bfc5cd';ctx.fillRect(b.x-20,b.y-8,40,12);
 ctx.shadowColor='#9ff0ff';ctx.shadowBlur=14+Math.sin(T*3)*6;ctx.fillStyle='#bff6ff';ctx.beginPath();ctx.moveTo(b.x,b.y-40);ctx.lineTo(b.x+9,b.y-22);ctx.lineTo(b.x,b.y-8);ctx.lineTo(b.x-9,b.y-22);ctx.fill();ctx.shadowBlur=0;label(b,b.n)}
function fountain(T){const{x,y}=FOUNT;ctx.fillStyle='#9aa3ad';ctx.beginPath();ctx.ellipse(x,y,34,20,0,0,7);ctx.fill();ctx.fillStyle='#4aa3df';ctx.beginPath();ctx.ellipse(x,y-2,28,15,0,0,7);ctx.fill();ctx.fillStyle='#9aa3ad';ctx.fillRect(x-4,y-22,8,20);
 for(let i=0;i<6;i++){const p=(T*0.9+i/6)%1,a=i/6*6.28;ctx.fillStyle=`rgba(200,235,255,${1-p})`;ctx.beginPath();ctx.arc(x+Math.cos(a)*p*20,y-24+p*p*22-Math.sin(p*3.1)*10,2,0,7);ctx.fill()}}
function bar(x,y,w,v,c){ctx.fillStyle='#000a';ctx.fillRect(x-w/2-1,y-1,w+2,5);ctx.fillStyle=c;ctx.fillRect(x-w/2,y,w*clamp(v,0,1),3)}
function drawH(h,T,pf){
 const f=h.face,mv=h.path.length&&h.st!='wait',bob=mv?Math.abs(Math.sin(h.anim))*2:Math.sin(T*3+h.id)*0.6,c=CLS[h.cls],tc=tierOf(h)[2];
 ctx.save();ctx.translate(h.x,h.y);if(h.dead){ctx.globalAlpha=0.5;ctx.translate(0,-6+Math.sin(T*4)*3)}
 ctx.fillStyle='#0004';ctx.beginPath();ctx.ellipse(0,0,9,3.5,0,0,7);ctx.fill();
 if(!pf){ctx.strokeStyle=sel===h?'#f2b134':tc;ctx.lineWidth=sel===h?2.5:1.5;ctx.beginPath();ctx.ellipse(0,0,sel===h?15:11,sel===h?6:4.5,0,0,7);ctx.stroke()}
 ctx.fillStyle='#3a2a20';const lg=mv?Math.sin(h.anim)*3:0;ctx.fillRect(-5+lg,-7,4,7);ctx.fillRect(1-lg,-7,4,7);
 ctx.fillStyle=h.dead?'#cfe6ff':c.col;rr(ctx,-7,-19-bob,14,13,4);ctx.fill();
 ctx.fillStyle=h.dead?'#e8f3ff':'#f2c9a0';ctx.beginPath();ctx.arc(0,-26-bob,8,0,7);ctx.fill();
 ctx.fillStyle=h.hair;ctx.beginPath();ctx.arc(-f,-29-bob,8,Math.PI*1.05,Math.PI*1.95);ctx.fill();
 ctx.fillStyle='#222';ctx.fillRect(f*3-1,-27-bob,2,3);ctx.fillRect(f*6-1,-27-bob,2,3);
 if(h.cls=='war'){ctx.fillStyle='#a9b1bb';ctx.beginPath();ctx.arc(0,-29-bob,8.5,Math.PI,0);ctx.fill();ctx.fillRect(-9,-30-bob,18,3);ctx.save();ctx.translate(f*8,-14-bob);ctx.rotate(f*(h.swing>0?1.4:0.5));ctx.fillStyle='#dfe6ee';ctx.fillRect(-1.5,-18,3,18);ctx.fillStyle='#7a5a3a';ctx.fillRect(-4,-2,8,3);ctx.restore()}
 else if(h.cls=='arc'){ctx.fillStyle='#2b6b45';ctx.beginPath();ctx.moveTo(-9,-25-bob);ctx.quadraticCurveTo(0,-44-bob,9,-25-bob);ctx.lineTo(4,-30-bob);ctx.lineTo(-4,-30-bob);ctx.fill();ctx.strokeStyle='#8a5a2b';ctx.lineWidth=2;ctx.beginPath();ctx.arc(f*9,-14-bob,10,f>0?-1.3:1.84,f>0?1.3:4.44);ctx.stroke()}
 else if(h.cls=='kni'){ctx.fillStyle='#c9d3de';ctx.beginPath();ctx.arc(0,-29-bob,8.5,Math.PI,0);ctx.fill();ctx.fillRect(-9,-30-bob,18,3);ctx.fillStyle='#e04848';ctx.fillRect(-1.5,-43-bob,3,7);ctx.save();ctx.translate(f*(h.swing>0?11:9),-12-bob);ctx.fillStyle='#3b6fb6';ctx.beginPath();ctx.moveTo(-6,-8);ctx.lineTo(6,-8);ctx.lineTo(6,2);ctx.lineTo(0,9);ctx.lineTo(-6,2);ctx.closePath();ctx.fill();ctx.strokeStyle='#f2c94c';ctx.lineWidth=1.5;ctx.stroke();ctx.restore()}
 else if(h.cls=='ass'){ctx.fillStyle='#2a2a36';ctx.beginPath();ctx.arc(0,-28-bob,9,Math.PI*0.95,Math.PI*2.05);ctx.fill();ctx.fillStyle='#b8333a';ctx.fillRect(-8,-23-bob,16,2);ctx.save();ctx.translate(f*8,-12-bob);ctx.rotate(f*(h.swing>0?1.5:0.9));ctx.strokeStyle='#8a6a48';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(0,6);ctx.lineTo(0,-26);ctx.stroke();ctx.fillStyle='#dfe6ee';ctx.beginPath();ctx.moveTo(-3,-26);ctx.lineTo(0,-35);ctx.lineTo(3,-26);ctx.fill();ctx.restore()}
 else{ctx.fillStyle='#3d2f9a';ctx.beginPath();ctx.ellipse(0,-31-bob,12,3,0,0,7);ctx.fill();ctx.beginPath();ctx.moveTo(-7,-32-bob);ctx.lineTo(f*4,-50-bob);ctx.lineTo(7,-32-bob);ctx.fill();ctx.strokeStyle='#7a5a3a';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(f*10,-2);ctx.lineTo(f*10,-30-bob);ctx.stroke();ctx.fillStyle='#8fe3ff';ctx.shadowColor='#8fe3ff';ctx.shadowBlur=8;ctx.beginPath();ctx.arc(f*10,-32-bob,3.5,0,7);ctx.fill();ctx.shadowBlur=0}
 ctx.restore();
 if(pf)return;
 if(!h.dead)bar(h.x,h.y-48,24,h.hp/h.mx.hp,h.hp/h.mx.hp>0.4?'#5ee06a':'#ff5a4f');
 if(follow===h){ctx.fillStyle='#f2b134';ctx.beginPath();ctx.moveTo(h.x-7,h.y-76);ctx.lineTo(h.x+7,h.y-76);ctx.lineTo(h.x,h.y-67);ctx.fill()}
 if(sel===h||h.st=='wait'){const t=sel===h?h.name+' Lv'+h.lv:h.name+' · chờ góp';ctx.font='800 13px Nunito,sans-serif';const lx=h.x;ctx.textAlign='center';ctx.fillStyle='#000a';ctx.fillText(t,lx+1,h.y-53);ctx.fillStyle=h.st=='wait'&&sel!==h?'#ffb3b3':'#fff';ctx.fillText(t,lx,h.y-54);ctx.textAlign='left'}}
function drawM(m,T){const s=m.sz,sq=Math.sin(m.anim)*0.08;ctx.save();ctx.translate(m.x,m.y);ctx.scale(s,s);
 ctx.fillStyle='#0004';ctx.beginPath();ctx.ellipse(0,0,11,4,0,0,7);ctx.fill();const col=m.hit>0?'#fff':m.c;
 if(m.type==1){ctx.strokeStyle='#ffd45a';ctx.lineWidth=1.2;ctx.beginPath();ctx.ellipse(0,0,13,5,0,0,7);ctx.stroke()}
 if(m.s=='slime'){ctx.fillStyle=col;ctx.beginPath();ctx.ellipse(0,-8,12*(1+sq),9*(1-sq),0,Math.PI,0);ctx.lineTo(12,0);ctx.lineTo(-12,0);ctx.fill();ctx.fillStyle='#ffffff55';ctx.beginPath();ctx.ellipse(-4,-12,3,2,0,0,7);ctx.fill();ctx.fillStyle='#222';ctx.fillRect(-5,-9,2.5,3);ctx.fillRect(3,-9,2.5,3)}
 else if(m.s=='shroom'){ctx.fillStyle='#efe2c4';ctx.fillRect(-4,-10,8,10);ctx.fillStyle=col;ctx.beginPath();ctx.ellipse(0,-12+sq*10,13,8,0,Math.PI,0);ctx.fill();ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(-5,-15,2,0,7);ctx.arc(4,-17,1.6,0,7);ctx.fill();ctx.fillStyle='#222';ctx.fillRect(-3,-7,2,2);ctx.fillRect(1,-7,2,2)}
 else if(m.s=='wisp'){const fl=Math.sin(T*12+m.anim)*2;ctx.shadowColor='#ff7a2f';ctx.shadowBlur=14;ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(-10,-6);ctx.quadraticCurveTo(-8,-22,0,-30-fl);ctx.quadraticCurveTo(8,-22,10,-6);ctx.arc(0,-8,10,0,Math.PI);ctx.fill();ctx.shadowBlur=0;ctx.fillStyle='#ffe08a';ctx.beginPath();ctx.arc(0,-10,5,0,7);ctx.fill();ctx.fillStyle='#3a1a0a';ctx.fillRect(-4,-13,2,3);ctx.fillRect(2,-13,2,3)}
 else{ctx.fillStyle=col;rr(ctx,-13,-26,26,24,5);ctx.fill();ctx.fillStyle='#4e342e';ctx.fillRect(-17,-22,5,14);ctx.fillRect(12,-22,5,14);ctx.fillStyle='#ffb347';ctx.fillRect(-7,-20,4,3);ctx.fillRect(3,-20,4,3)}
 if(m.type==2){ctx.fillStyle='#f2b134';ctx.beginPath();ctx.moveTo(-7,-28);ctx.lineTo(-7,-35);ctx.lineTo(-3,-31);ctx.lineTo(0,-37);ctx.lineTo(3,-31);ctx.lineTo(7,-35);ctx.lineTo(7,-28);ctx.fill()}
 ctx.restore();const top=m.y-(m.s=='wisp'?34:30)*s;
 if(m.hp<m.mhp||m.type)bar(m.x,top-6,m.type?36:20,m.hp/m.mhp,'#ff5a4f');
 if(m.type||ZOOM>=1.4){ctx.font=(m.type?'800 13px':'700 11px')+' Nunito,sans-serif';ctx.textAlign='center';const nm=MT[m.type].p+m.name;ctx.fillStyle='#000a';ctx.fillText(nm,m.x+1,top-9);ctx.fillStyle=MT[m.type].col;ctx.fillText(nm,m.x,top-10);ctx.textAlign='left'}}
function drawBoss(m,T){const rg=m.rage,y=m.y-30+Math.sin(T*1.5)*4,st=m.hit>0?(rg?'#a06060':'#8d859c'):rg?'#7a4a4a':'#6b6478';ctx.save();ctx.translate(m.x,y);ctx.scale(1.1,1.1);
 ctx.fillStyle='#0005';ctx.beginPath();ctx.ellipse(0,34,46,10,0,0,7);ctx.fill();
 ctx.fillStyle='#1a0f2a';ctx.fillRect(-20,-70,40,72);ctx.fillStyle=st;ctx.fillRect(-36,-72,16,74);ctx.fillRect(20,-72,16,74);ctx.fillRect(-44,-88,88,18);ctx.fillRect(-30,-98,60,10);
 ctx.fillStyle='#0003';for(let i=0;i<4;i++){ctx.fillRect(-36,-60+i*16,16,2);ctx.fillRect(20,-60+i*16,16,2)}
 const ec=rg?'#ff4d4d':'#c77dff';ctx.shadowColor=ec;ctx.shadowBlur=22+Math.sin(T*4)*6;ctx.fillStyle=ec;ctx.beginPath();ctx.ellipse(0,-38,13,10,0,0,7);ctx.fill();ctx.shadowBlur=0;ctx.fillStyle='#14081f';ctx.beginPath();ctx.ellipse(0,-38,4,8,0,0,7);ctx.fill();
 for(const sd of[-1,1]){const hy=-28+Math.sin(T*2+sd)*6;ctx.fillStyle=st;rr(ctx,sd*62-12,hy-10,24,22,6);ctx.fill();ctx.fillStyle='#0003';for(let i=0;i<3;i++)ctx.fillRect(sd*62-10+i*7,hy-8,2,8)}
 ctx.restore();bar(m.x,y-124,130,m.hp/m.mhp,'#c77dff');ctx.font='800 14px Nunito,sans-serif';ctx.textAlign='center';ctx.fillStyle='#000a';ctx.fillText(m.name,m.x+1,y-129);ctx.fillStyle=rg?'#ff8a8a':'#e9d6ff';ctx.fillText(m.name,m.x,y-130);ctx.textAlign='left'}
function zone4(T){if(!hi())return;const B=S.bs,mm=v=>Math.floor(v/60)+':'+String(Math.floor(v%60)).padStart(2,'0'),X=BOSSP.x,Y=BOSSP.y-60;
 if(B.st=='ready'){const p=1+Math.sin(T*4)*0.08;ctx.save();ctx.translate(X,Y);ctx.scale(p*1.3,p*1.3);ctx.shadowColor='#c77dff';ctx.shadowBlur=20;ctx.fillStyle='#3d2160';ctx.beginPath();ctx.arc(0,0,26,0,7);ctx.fill();ctx.strokeStyle='#c77dff';ctx.lineWidth=3;ctx.stroke();ctx.shadowBlur=0;ctx.fillStyle='#c77dff';ctx.beginPath();ctx.ellipse(0,0,13,8,0,0,7);ctx.fill();ctx.fillStyle='#14081f';ctx.beginPath();ctx.ellipse(0,0,3.5,7,0,0,7);ctx.fill();ctx.restore()}
 const t=B.st=='ready'?'Bấm để gọi boss':B.st=='called'?'Boss xuất hiện sau '+Math.ceil(B.t)+' giây':B.st=='live'?'Còn '+mm(B.t)+(B.t<=60?' · CUỒNG BẠO':''):'Hồi lại sau '+mm(B.t);
 ctx.font='800 16px Nunito,sans-serif';const tw=ctx.measureText(t).width,ty=B.st=='live'?BOSSP.y+150:Y+60;ctx.fillStyle='#000a';rr(ctx,X-tw/2-10,ty-18,tw+20,26,8);ctx.fill();ctx.fillStyle=B.st=='live'&&B.t<=60?'#ff8a8a':'#e9d6ff';ctx.textAlign='center';ctx.fillText(t,X,ty+1);ctx.textAlign='left'}
function ambient(sc,T){const[w,h]=SCW[sc];for(let i=0;i<26;i++){const a=(i*0.618)%1,b=(i*0.371)%1;let x,y,c,s=2;
 if(sc==0){if(i>8)break;const p=(T*0.25+a)%1;x=BLD.tree.x+Math.cos(i*1.7)*40;y=BLD.tree.y-60-p*70;c=`rgba(190,255,230,${1-p})`}
 else if(sc==1){x=a*w+Math.sin(T*.6+i)*40;y=b*h+Math.cos(T*.5+i*2)*30;c=`rgba(220,255,140,${.35+.35*Math.sin(T*3+i)})`}
 else if(sc==2){const p=(T*.4+a)%1;x=a*w;y=b*h-p*20;c=`rgba(190,220,150,${.5*(1-p)})`;s=3}
 else if(sc==3){const p=(T*.18+a)%1;x=a*w+Math.sin(T+i)*15;y=h-p*h;c=`rgba(255,${120+i*4},40,${.8*(1-p)})`}
 else{x=a*w;y=b*h;c=`rgba(210,170,255,${.5+.5*Math.sin(T*2+i*3)})`}
 ctx.fillStyle=c;ctx.beginPath();ctx.arc(x,y,s,0,7);ctx.fill()}}
const BS=1.3;
function scaled(b,fn){ctx.save();ctx.translate(b.x,b.y);ctx.scale(BS,BS);ctx.translate(-b.x,-b.y);fn();ctx.restore()}
function draw(T){const sc=VS,c=cam(sc),d=dpr(),cw=cv.clientWidth,ch=cv.clientHeight;ZOOM=c.z;
 ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle=SCBG[sc];ctx.fillRect(0,0,cv.width,cv.height);
 ctx.setTransform(d*c.z,0,0,d*c.z,d*(cw/2-c.x*c.z),d*(ch/2-c.y*c.z));
 if(bgSc!=sc)buildBG(sc);const[w,h]=SCW[sc];ctx.drawImage(bg,0,0,w,h);
 const ents=[];
 if(sc==0){scaled(FOUNT,()=>fountain(T));ents.push({y:BLD.tree.y+20,d:()=>scaled(BLD.tree,()=>drawTree(T))},{y:BLD.train.y+20,d:()=>scaled(BLD.train,()=>drawTrain(T))},{y:BLD.altar.y+20,d:()=>scaled(BLD.altar,()=>drawAltar(T))});
  for(const k in BLD)if(BLD[k].c)ents.push({y:BLD[k].y+20,d:()=>scaled(BLD[k],()=>house(k,T))})}
 if(sc==4)zone4(T);
 for(const m of mons)if(m.z==sc-1)ents.push({y:m.y,d:()=>m.type==3?drawBoss(m,T):drawM(m,T)});
 for(const o of S.hunters)if(o.st!='in'&&(o.sc||0)==sc)ents.push({y:o.y,d:()=>drawH(o,T)});
 ents.sort((a,b)=>a.y-b.y).forEach(e=>e.d());
 ambient(sc,T);
 if(sc==0){const inside={};for(const o of S.hunters)if(o.st=='in')inside[o.inside]=(inside[o.inside]||0)+1;
  for(const k in inside){const b=BLD[k],x=b.x+52,y=b.y-42;ctx.fillStyle='#f2b134';ctx.beginPath();ctx.arc(x,y,13,0,7);ctx.fill();ctx.strokeStyle='#2a1c05';ctx.lineWidth=2;ctx.stroke();ctx.fillStyle='#2a1c05';ctx.font='800 15px Nunito,sans-serif';ctx.textAlign='center';ctx.fillText(inside[k],x,y+5);ctx.textAlign='left'}}
 for(const s of shots){if(s.sc!=sc)continue;const x=s.x+(s.tx-s.x)*s.t,y=s.y+(s.ty-s.y)*s.t;if(s.k=='arc'||s.k=='pierce'){const a=Math.atan2(s.ty-s.y,s.tx-s.x),pz=s.k=='pierce';ctx.strokeStyle=pz?'#ffe27a':'#f5e6c8';ctx.lineWidth=pz?4:2;if(pz){ctx.shadowColor='#ffe27a';ctx.shadowBlur=10}ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-Math.cos(a)*(pz?18:10),y-Math.sin(a)*(pz?18:10));ctx.stroke();ctx.shadowBlur=0}else{const fi=s.k=='fire',cl=fi?'#ff8a3d':'#8fe3ff';ctx.fillStyle=cl;ctx.shadowColor=cl;ctx.shadowBlur=10;ctx.beginPath();ctx.arc(x,y,fi?6:4,0,7);ctx.fill();ctx.shadowBlur=0}}
 for(const r of rings){if(r.sc!=sc)continue;const k=0.4+0.6*r.t;ctx.globalAlpha=clamp(1-r.t,0,1);ctx.strokeStyle=r.col;ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(r.x,r.y,r.r*k,r.r*k*0.5,0,0,7);ctx.stroke();ctx.globalAlpha=1}
 const small=c.z<0.75;
 for(const f of fx){if(f.sc!=sc||!f.big&&small)continue;const life=f.big?1.1:.75;ctx.globalAlpha=clamp((life-f.t)/.35,0,1);ctx.font=(f.big?'800 16px':'800 11px')+' Nunito,sans-serif';ctx.textAlign='center';const yy=f.y-f.t*(f.big?26:22);ctx.fillStyle='#000';ctx.fillText(f.txt,f.x+1,yy+1);ctx.fillStyle=f.col;ctx.fillText(f.txt,f.x,yy);ctx.textAlign='left';ctx.globalAlpha=1}}
// ---------- camera & input ----------
const dpr=()=>Math.min(2,devicePixelRatio||1);
const z0=()=>clamp(Math.min(cv.clientWidth/1250,cv.clientHeight/700),0.72,1.15);
function zmin(sc){const[w,h]=SCW[sc];return Math.min(z0(),Math.min(cv.clientWidth/w,cv.clientHeight/h))}
function defCam(sc){const[w,h]=SCW[sc];return clampCam({x:sc==0?FOUNT.x:sc==4?BOSSP.x:w*.45,y:sc==0?FOUNT.y-60:sc==4?BOSSP.y+40:h/2,z:Math.min(1.6,Math.max(z0(),cv.clientHeight/h,cv.clientWidth/w))},sc)}
function clampCam(c,sc){const[w,h]=SCW[sc],cw=cv.clientWidth||1,ch=cv.clientHeight||1;c.z=clamp(c.z,zmin(sc),2.6);const pad=70/c.z;
 const hx=cw/2/c.z,hy=ch/2/c.z;c.x=2*hx>=w?w/2:clamp(c.x,hx-pad,w-hx+pad);c.y=2*hy>=h?h/2:clamp(c.y,hy-pad,h-hy+pad);return c}
function cam(sc){return cams[sc]||(cams[sc]=defCam(sc))}
function setScene(sc){if(sc==4&&!hi()){toast('Hư Không mở ở thế giới bậc 5');return}VS=sc;hud()}
function toWorld(sx,sy){const c=cam(VS),r=cv.getBoundingClientRect();return{x:(sx-r.left-cv.clientWidth/2)/c.z+c.x,y:(sy-r.top-cv.clientHeight/2)/c.z+c.y}}
function zoomAt(sx,sy,nz){const c=cam(VS),r=cv.getBoundingClientRect(),p=toWorld(sx,sy);c.z=clamp(nz,zmin(VS),2.6);c.x=p.x-(sx-r.left-cv.clientWidth/2)/c.z;c.y=p.y-(sy-r.top-cv.clientHeight/2)/c.z;clampCam(c,VS)}
function camFollow(dt){if(!follow)return;if(!S.hunters.includes(follow)){follow=null;return}const h=follow,sc=h.st=='in'?0:h.sc||0;if(sc!=VS)setScene(sc);const c=cam(VS),b=h.st=='in'?BLD[h.inside]:h,k=Math.min(1,dt*5),off=shOpen&&innerWidth>760?Math.min(430,innerWidth*.46)/2/c.z:0;c.x+=(b.x+off-c.x)*k;c.y+=(b.y-30-c.y)*k;clampCam(c,VS)}
const PT=new Map();let drag=null,pinch=null,moved=false;
function pinchStart(){const[a,b]=[...PT.values()],mx=(a.x+b.x)/2,my=(a.y+b.y)/2;pinch={d:Math.hypot(a.x-b.x,a.y-b.y)||1,z:cam(VS).z,w:toWorld(mx,my)};drag=null}
cv.addEventListener('pointerdown',e=>{try{cv.setPointerCapture(e.pointerId)}catch(_){}PT.set(e.pointerId,{x:e.clientX,y:e.clientY});if(PT.size==1){moved=false;const c=cam(VS);drag={x:e.clientX,y:e.clientY,cx:c.x,cy:c.y}}else if(PT.size==2){moved=true;pinchStart()}});
cv.addEventListener('pointermove',e=>{const p=PT.get(e.pointerId);if(!p)return;p.x=e.clientX;p.y=e.clientY;const c=cam(VS);
 if(PT.size>=2&&pinch){const[a,b]=[...PT.values()],nd=Math.hypot(a.x-b.x,a.y-b.y),mx=(a.x+b.x)/2,my=(a.y+b.y)/2,r=cv.getBoundingClientRect();c.z=clamp(pinch.z*nd/pinch.d,zmin(VS),2.6);c.x=pinch.w.x-(mx-r.left-cv.clientWidth/2)/c.z;c.y=pinch.w.y-(my-r.top-cv.clientHeight/2)/c.z;clampCam(c,VS);follow=null}
 else if(drag){const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(!moved&&Math.hypot(dx,dy)>8){moved=true;follow=null;cv.classList.add('drag')}if(moved){c.x=drag.cx-dx/c.z;c.y=drag.cy-dy/c.z;clampCam(c,VS)}}});
function pend(e){if(!PT.has(e.pointerId))return;PT.delete(e.pointerId);if(PT.size==1){const[p]=[...PT.values()],c=cam(VS);pinch=null;drag={x:p.x,y:p.y,cx:c.x,cy:c.y}}else if(!PT.size){cv.classList.remove('drag');if(!moved&&e.type=='pointerup')tap(e.clientX,e.clientY);drag=null;pinch=null}}
cv.addEventListener('pointerup',pend);cv.addEventListener('pointercancel',pend);
cv.addEventListener('wheel',e=>{e.preventDefault();zoomAt(e.clientX,e.clientY,cam(VS).z*Math.exp(-e.deltaY*0.0015))},{passive:false});
function tap(sx,sy){const{x,y}=toWorld(sx,sy),z=cam(VS).z;
 if(VS==4&&hi()&&S.bs.st=='ready'&&Math.hypot(x-BOSSP.x,y-(BOSSP.y-60))<50){doAct('bcall');return}
 let best=null,bd=Math.max(26,22/z);for(const h of S.hunters){if(h.st=='in'||(h.sc||0)!=VS)continue;const d=Math.hypot(h.x-x,h.y-22-y);if(d<bd){bd=d;best=h}}
 if(best){doAct('card',best.id);return}
 if(VS==0)for(const k in BLD){const b=BLD[k];if(Math.abs(x-b.x)<62&&y>b.y-100&&y<b.y+62){const inn=S.hunters.find(h=>h.st=='in'&&h.inside==k);if(inn)doAct('card',inn.id)else openTab(k=='hall'?'hall':k=='smith'||k=='eq'?'forge':'town',1);return}}}
// ---------- UI ----------
const cap=()=>1+2*S.hall, active=()=>S.hunters.filter(h=>!h.toRoom).length, hallCost=()=>Math.round(300*Math.pow(1.8,S.hall-1));
const allH=()=>[...S.hunters,...S.room], cntAw=n=>allH().filter(h=>h.aw>=n).length, bossBusy=()=>S.bs.st=='called'||S.bs.st=='live', canRaise=()=>!bossBusy()&&(S.D<6?cntAw(Math.min(5,S.D))>=REQ[S.D-1]:S.D<31&&S.D==S.maxD&&(S.cores[S.D-1]||0)>0);
function stTxt(h){if(h.toRoom)return 'Đang về Hội quán để vào phòng chờ';if(h.st=='wait')return 'Chờ quyên góp ở '+BLD[h.goal].n+' (thiếu '+fmt(costAt(h,h.goal)-h.gold)+' vàng)';if(h.dead)return h.st=='in'?'Đang hồi sinh':'Linh hồn đang về Thánh đàn';
 if(h.st=='hunt')return h.zone==3?'Đánh Kẻ Giữ Cửa ở Hư Không':'Đang săn ở '+ZONES[h.zone].n;if(h.st=='in'){const m=Math.ceil(h.t);return({temple:'Hồi HP',food:'Đang ăn',tavern:'Ở quán rượu',inn:'Nghỉ ở nhà trọ',shop:'Mua thuốc',aca:'Học kỹ năng',market:'Bán nguyên liệu',eq:'Mua trang bị',train:'Tập luyện',tree:'Thức tỉnh',altar:'Hồi sinh'})[h.inside]+(m>20?' · còn '+Math.floor(m/60)+':'+String(m%60).padStart(2,'0'):'')}
 if(h.st=='walk')return h.goal=='field'?'Ra '+zname(zoneFor(h)):h.goal=='home'?(h.bm?'Về chuẩn bị đánh boss':'Về thị trấn'):'Đi tới '+BLD[h.goal].n;return 'Dạo phố'}
const tierBadge=h=>{const t=tierOf(h);return`<span class="tier" style="background:${t[2]}">${t[1]} · ${ptsSum(h)}</span>`};
const stars=h=>h.aw?' · Thức tỉnh '+h.aw:'';
function statVal(h,i){const k=ST[i][0];if(MK.includes(k))return fmt(h.mx[k]);if(k=='atk'||k=='def')return fmt(h[k]);if(k=='aspd')return h.aspd.toFixed(2).replace('.',',')+'s';if(k=='cdmg')return h.cdmg+'%';return h[k]+'%'}
let card=null,ctab='info',sortM=0,plan=false;
const TAB3=['BT','H','SV','AH','HT','TT'],SLOTI={wpn:'⚔️',arm:'🥋',pant:'👖',glv:'🧤',nek:'📿',ring:'💍'},SLOTC={wpn:'wpn',arm:'armor',pant:'armor',glv:'armor',nek:'jew',ring:'jew'},SORTS=['Cấp','Bậc','Nghề','Trạng thái'];
const tcol=t=>t[2]=='#8a9199'?'#d6dbe0':t[2];
const tabbr=h=>{const t=tierOf(h);return`<span class="tb" style="background:${t[2]}" title="${t[1]}">${TAB3[TIERS.indexOf(t)]}</span>`};
const starRow=(n,max=5)=>'<span class="stars" aria-label="'+n+' sao">'+'★'.repeat(n)+'<i>'+'★'.repeat(Math.max(0,max-n))+'</i></span>';
function stShort(h){if(h.toRoom)return'Về phòng chờ';if(h.dead)return'Đang hồi sinh';if(h.st=='wait')return'Chờ quyên góp';if(h.st=='hunt')return h.zone==3?'Đánh boss':'Săn · '+ZONES[h.zone].n;if(h.st=='in')return BLD[h.inside].n;if(h.st=='walk')return h.goal=='field'?'Ra '+zname(h.zone):h.goal=='home'?'Về thị trấn':'Tới '+BLD[h.goal].n;return'Dạo phố'}
function portrait(cnv,h,sc){const d=dpr(),w=cnv.clientWidth,hh=cnv.clientHeight;if(!w)return;cnv.width=Math.round(w*d);cnv.height=Math.round(hh*d);const g=cnv.getContext('2d'),o=ctx;ctx=g;g.setTransform(d*sc,0,0,d*sc,d*w/2,d*hh*.9);try{drawH({...h,x:0,y:0,dead:false,path:[],st:'idle',swing:0,anim:0,face:1},performance.now()/1000,1)}finally{ctx=o}}
function paintP(root){root.querySelectorAll('canvas[data-h]').forEach(c=>{const id=+c.dataset.h,h=S.hunters.find(x=>x.id==id)||S.room.find(x=>x.id==id);if(h)portrait(c,h,+c.dataset.sc)})}
function slotBtn(h,s){const it=h.eq[s],n=s=='wpn'?WPN[h.cls]:SLN[s];return`<button class="slot${it?'':' no'}" data-act="slot" data-v="${s}" style="${it?'border-color:'+QL[it.q][2]:''}" title="${n}${it?' · '+QL[it.q][0]:''}"><span class="ic">${SLOTI[s]}</span>${it?`<b>${MAIN[s][0].toUpperCase()} +${fmt(it.v)}</b>`:n}</button>`}
function setAz(h,v){h.az=v<0?null:v;if(h.st=='hunt'&&!h.bm){const nz=zoneFor(h);if(nz!=h.zone){h.zone=nz;h.tgt=null;h.st='walk';h.goal='field';h.path=route(h,fpt(nz))}}}
function cardHTML(h){const t=TRAITS[h.trait],t0=tierOf(h),dn=h.st=='wait'?costAt(h,h.goal)-h.gold:h.debt,xp=h.lv>=100?100:Math.floor(h.xp/need(h.lv)*100);
 let o=`<div class="mh"><button class="${follow===h?'on':''}" data-act="follow" aria-label="Theo dõi trên bản đồ" title="Theo dõi trên bản đồ">📍</button><h2 style="color:${tcol(t0)}">${esc(t[0])} ${esc(h.name)}</h2><button class="${h.lock?'on':''}" data-act="lock" aria-label="${h.lock?'Mở khóa thợ săn':'Khóa thợ săn'}" title="${h.lock?'Đang khóa · bấm để mở':'Khóa thợ săn'}">${h.lock?'🔒':'🔓'}</button></div><div class="mb">
 <div class="mtop">${starRow(h.aw)}<span class="gbox">🪙 ${fmt(h.gold)}${h.debt?` <span class="neg">· nợ ${fmt(h.debt)}</span>`:''}</span></div>
 <div class="doll"><div class="slots">${['wpn','glv','ring'].map(s=>slotBtn(h,s)).join('')}</div><canvas data-h="${h.id}" data-sc="3.6" aria-label="Hình ${esc(h.name)}"></canvas><div class="slots">${['arm','pant','nek'].map(s=>slotBtn(h,s)).join('')}</div></div>
 <div class="bl"><span><b>Lv ${h.lv}</b></span><span class="bar"><i style="width:${xp}%;background:#c9a2ff"></i></span><span>${h.lv>=100?'Tối đa':'EXP '+xp+'%'}</span></div>
 <div class="ctabs">${[['info','📄','Thông tin'],['skill','✨','Kỹ năng'],['eq','🛡️','Trang bị'],['mng','⚙️','Quản lý']].map(([k,i,n])=>`<button class="${ctab==k?'on':''}" data-act="ctab" data-v="${k}"><span class="ic">${i}</span>${n}</button>`).join('')}</div>`;
 if(ctab=='info')o+=`<div class="row"><div><b class="tname" style="color:${t0[2]}">${t0[1]}</b> <span class="sub">${ptsSum(h)} điểm</span><br><b>Lv ${h.lv}</b> <b style="color:${CLS[h.cls].col}">${CLS[h.cls].n}</b></div><div style="text-align:right"><span class="sub">DPS</span><br><b class="tname">${p1(h.dps)}</b></div></div>
 <div class="sub">${stTxt(h)}</div>
 <div class="bars">${MK.map(k=>`<div class="bl"><span>${MKN[k]}</span><span class="bar"><i style="width:${clamp(h[k]/h.mx[k]*100,0,100)}%;background:${MKC[k]}"></i></span><span>${fmt(h[k])}/${fmt(h.mx[k])}</span></div>`).join('')}</div>
 <div class="grid">${ST.map((s,i)=>`<div class="st"><span class="pt" style="background:${PTC[h.pts[i]]}">${h.pts[i]}</span>${s[1]}<span class="v">${statVal(h,i)}</span>${S.cry>0&&h.pts[i]<4&&ptsSum(h)<40?`<button class="plus" data-act="pt" data-v="${i}" aria-label="Cộng điểm ${s[1]}">+</button>`:''}</div>`).join('')}</div>
 <div class="sub">Tính cách: <b class="${t[1]?'pos':'neg'}">${t[0]}</b> — ${t[3]}</div>
 <div class="sub">Dược phẩm: ${BUFF.map(([k,n])=>n.replace('Thuốc ','')+' '+(h.bf[k]>0?Math.floor(h.bf[k]/60)+':'+String(Math.floor(h.bf[k]%60)).padStart(2,'0'):'—')).join(' · ')}</div>
 <div class="kv"><div><span>Thuốc HP</span>${h.pots}/5</div><div><span>Hạ gục</span>${fmt(h.kills)}</div><div><span>Giá thức tỉnh</span>${h.aw<5?fmt(awCost(h)):'—'}</div></div>`;
 else if(ctab=='skill')o+=SKD[h.cls].map((k,i)=>{const L=h.sk[i],c=skCost(L+1);let b;
  if(L>=10)b='<button disabled>Tối đa</button>';else if(h.req===i)b='<button disabled>Đang đi học</button>';else if(L+1>skCap())b=`<button disabled>Cần Học viện cấp ${Math.ceil((L+1)/2)}</button>`;
  else b=`<button class="buy" data-act="skup" data-v="${i}" ${h.req!=null||h.buy!=null||h.gold<c?'disabled':''}>Nâng · ${fmt(c)}</button>`;
  return`<div class="sk"><div class="row"><b>${k.n} · Lv ${L}</b>${b}</div><div class="sub">${k.cd?'Hồi '+k.cd+' giây':'Bị động'} · ${k.d(sf(L))}</div></div>`}).join('');
 else if(ctab=='eq')o+=`<div class="eqg">${SLOTS.map(([s,n])=>{const it=h.eq[s];return`<div>${s=='wpn'?WPN[h.cls]:n}: ${it?`<b style="color:${QL[it.q][2]}">${MAIN[s][0].toUpperCase()} +${fmt(it.v)}</b>`:'<span class="sub">trống</span>'}</div>`}).join('')}</div>${eqPanel(h)}`;
 else o+=`<div class="card"><b>Quyên góp</b><div class="sub">Vàng của thị trấn chuyển cho thợ săn, ưu tiên trả nợ.</div><div class="btns" style="margin-top:6px"><button data-act="don" data-v="100" ${S.gold<100?'disabled':''}>100</button><button data-act="don" data-v="1000" ${S.gold<1000?'disabled':''}>1.000</button>${dn>0?`<button class="buy" data-act="don" data-v="${dn}" ${S.gold<dn?'disabled':''}>${h.st=='wait'?'Góp đủ':'Trả nợ'} ${fmt(dn)}</button>`:''}</div></div>
 ${hi()?`<div class="card"><b>Khu săn</b><div class="seg" style="margin-top:6px">${['Tự động',...ZONES.map(z=>z.n)].map((n,i)=>`<button class="${(h.az==null?0:h.az+1)==i?'on':''}" data-act="az" data-v="${i-1}">${n}</button>`).join('')}</div></div>`:''}
 <div class="btns"><button data-act="rest" ${h.toRoom?'disabled':''}>Cho nghỉ (về phòng chờ)</button>${h.lock?'<button disabled>🔒 Đang khóa, không trục xuất được</button>':`<button class="warn" data-act="exp" data-v="t${h.id}">${armed['t'+h.id]?'Bấm lần nữa để trục xuất':'Trục xuất'+(ptsSum(h)>=20?' (+1 tinh thể)':'')}</button>`}</div>`;
 return o+'</div><div class="mf"><button data-act="cclose">Đóng</button></div>'}
function renderCard(){const ov=$('ov');if(card==null){ov.hidden=true;return}const h=S.hunters.find(x=>x.id==card);if(!h){card=null;ov.hidden=true;return}ov.hidden=false;const mb=$('mc').querySelector('.mb'),st=mb?mb.scrollTop:0;$('mc').innerHTML=cardHTML(h);$('mc').querySelector('.mb').scrollTop=st;paintP($('mc'))}
function hcard(h){return`<div class="hc${h===sel?' on':''}"><div><span class="nm">${esc(h.name)}</span>${tabbr(h)}</div><div class="sub">Lv ${h.lv} <b style="color:${CLS[h.cls].col}">${CLS[h.cls].n}</b></div><canvas data-h="${h.id}" data-sc="2.1" aria-label="Hình ${esc(h.name)}"></canvas>${h.aw?starRow(h.aw):''}<div class="sub">${stShort(h)}</div><span class="mini">${MK.map(k=>`<span class="bar"><i style="width:${clamp(h[k]/h.mx[k]*100,0,100)}%;background:${MKC[k]}"></i></span>`).join('')}</span><div class="row"><button class="buy" data-act="card" data-v="${h.id}">Thông tin</button><button class="${follow===h?'buy':''}" data-act="follow" data-v="${h.id}" aria-label="Theo dõi ${esc(h.name)}" title="Theo dõi trên bản đồ">📍</button></div></div>`}
function hunterList(){const hs=[...S.hunters],K=[h=>-(h.aw*1000+h.lv),h=>-ptsSum(h),h=>Object.keys(CLS).indexOf(h.cls)*1000-h.lv,h=>['hunt','walk','in','wait','idle'].indexOf(h.st)][sortM];hs.sort((a,b)=>K(a)-K(b));
 let o=`<div class="row"><b>Trong thị trấn ${active()}/${cap()}</b><span class="btns">${hi()?`<button class="${plan?'buy':''}" data-act="plan">🗺️ Bố trí bãi săn</button>`:''}<button data-act="sort">⇅ ${SORTS[sortM]}</button></span></div>`;
 if(!hs.length)return o+'<div class="card">Chưa có thợ săn. Mở tab <b>Hội quán</b> để triệu hồi.</div>';
 if(plan&&hi()){const ZN=['Tự động',...ZONES.map(z=>z.n)];return o+`<div class="card"><b>Tất cả</b><div class="seg" style="margin-top:6px">${ZN.map((n,i)=>`<button data-act="azall" data-v="${i-1}">${n}</button>`).join('')}</div></div>`+hs.map(h=>`<div class="card"><div class="row"><span><b>${esc(h.name)}</b>${tabbr(h)} <span class="sub">Lv ${h.lv} · ${CLS[h.cls].n} · ${stShort(h)}</span></span></div><div class="seg" style="margin-top:6px">${ZN.map((n,i)=>`<button class="${(h.az==null?0:h.az+1)==i?'on':''}" data-act="azh" data-v="${h.id}:${i-1}">${n}</button>`).join('')}</div></div>`).join('')}
 return o+`<div class="hgrid">${hs.map(hcard).join('')}</div>`}
const subTxt=it=>it.subs.map(([a,v])=>SUBN[a]+' +'+v+'%').join(' · ');
function itemCard(it,btn,cmp){return`<div class="itm"><div class="row"><b style="color:${QL[it.q][2]}">${iname(it)}</b>${btn||''}</div><div>${QL[it.q][0]} · ${MAIN[it.slot][0].toUpperCase()} +${fmt(it.v)}${cmp||''} · giá ${fmt(it.p)}</div><div class="sub">${subTxt(it)}</div></div>`}
function eqPanel(h){const busy=h.buy!=null||h.req!=null;let o=`<div class="seg" style="margin-top:6px">${Object.entries(CAT).map(([k,c])=>`<button class="${eqCat==k?'on':''}" data-act="eqcat" data-v="${k}">Mua ${c[0].toLowerCase()}</button>`).join('')}</div>`;
 if(h.buy!=null){const it=S.inv.find(i=>i.id==h.buy);o+=`<div class="sub">Đang đi mua ${it?iname(it):'trang bị'}</div>`}
 if(!eqCat)return o;const its=S.inv.filter(it=>CAT[eqCat][1].includes(it.slot)&&(it.slot!='wpn'||it.cls==h.cls)&&(it.rsv==null||it.rsv==h.id));
 if(!its.length)return o+`<div class="sub">Kho chưa có ${CAT[eqCat][0].toLowerCase()} phù hợp. Chế ở tab Lò rèn.</div>`;
 return o+`<div class="list" style="max-height:300px;margin-top:6px">`+its.map(it=>{const cur=h.eq[it.slot],d=it.v-(cur?cur.v:0),cmp=` <b class="${d>=0?'pos':'neg'}">(${d>=0?'+':''}${fmt(d)} so với ${cur?'đồ đang mặc':'không mặc'})</b>`;
  const b=!okT('eq',it.tier)?`<button disabled>Cần Shop cấp ${it.tier}</button>`:it.rsv==h.id?'<button disabled>Đang đi mua</button>':`<button class="buy" data-act="buy" data-v="${it.id}" ${busy||h.gold<it.p?'disabled':''}>Mua</button>`;
  return itemCard(it,b,cmp)}).join('')+'</div>'}
function forgeTab(){const tmax=Math.max(0,...Object.keys(S.mat).map(mtier),tierNow());let o=`<div class="card"><div class="row"><b>Lò rèn · cấp ${lvB('smith')}</b><span class="sub">Rèn được đồ tới ${lvB('smith')<=1?'bậc 1':'bậc '+lvB('smith')}</span></div>`;
 if(S.forge.length){const j=S.forge[0];o+=`<div class="sub">Đang rèn: <b>${j.slot=='wpn'?WPN[j.cls]:SLN[j.slot]} ${ZADJ[j.z]}</b> · còn ${Math.ceil(j.t)} giây${S.forge.length>1?' · chờ '+(S.forge.length-1)+' món':''}</div>`}else o+='<div class="sub">Lò đang trống. Mỗi món rèn 30 giây, không tốn vàng.</div>';
 o+=`</div><div class="seg">${ZONES.map((z,i)=>`<button class="${fz==i?'on':''}" data-act="fz" data-v="${i}">${z.n}</button>`).join('')}</div>`;
 if(tmax>0)o+=`<div class="seg">${Array.from({length:tmax+1},(_,t)=>`<button class="${ftier==t?'on':''}" data-act="ft" data-v="${t}">${t?'Bậc '+t:'Không số'}</button>`).join('')}</div>`;
 const t=ftier=Math.min(ftier,tmax),ks=[mkey(fz,0,0,t),mkey(fz,1,0,t),mkey(fz,0,1,t),mkey(fz,1,1,t)],have=ks.map(k=>S.mat[k]||0);
 o+=`<div class="card"><b>Nguyên liệu trong kho</b><div class="sub">${ks.map((k,i)=>MAT[fz][i%2][i>>1]+': <b>'+have[i]+'</b>').join(' · ')}${t>=5?'<br>Đồ bậc 5 cần thêm nguyên liệu thường của 2 khu còn lại.':''}</div>`;
 o+=SLOTS.map(([s,n])=>{const rc=recipe(fz,t,s),ok=rc.every(([k,v])=>(S.mat[k]||0)>=v)&&okT('smith',t),M=MAIN[s],x=Math.pow(2,t);
  const btn=s=='wpn'?`<span class="seg">${Object.keys(WPN).map(c=>`<button class="buy" data-act="craft" data-v="${s}:${c}" ${ok?'':'disabled'}>${WPN[c]}</button>`).join('')}</span>`:`<button class="buy" data-act="craft" data-v="${s}" ${ok?'':'disabled'}>Rèn</button>`;
  return`<div class="rc"><span><b>${n}</b> · ${M[0].toUpperCase()} +${fmt(M[1][fz]*x)} · giá ${fmt(M[2][fz]*x)}<br><span class="sub">Cần ${rc.map(([k,v])=>v+' '+rname(k)).join(', ')}</span></span>${s=='wpn'?'':btn}${s=='wpn'?btn:''}</div>`}).join('')+(okT('smith',t)?'':`<div class="sub neg">Lò rèn cần cấp ${t} để rèn đồ bậc ${t}</div>`)+'</div>';
 o+=`<h4>Kho trang bị (${S.inv.length})</h4><div class="sub">Chọn thợ săn ở tab Thợ săn rồi bấm "Mua …" để thợ săn tự ra Shop trang bị mua.</div><div class="list" style="max-height:420px">`+(S.inv.length?S.inv.map(it=>itemCard(it,it.rsv!=null?'<span class="sub">có người đang mua</span>':'')).join(''):'<div class="sub">Trống.</div>')+'</div>';
 return o}
function renderTab(){
 if(!shOpen)return;let o='';
 if(tab=='hunters')o=hunterList();
 else if(tab=='hall'){const free=cap()-active()+50-S.room.length;
  o=`<div class="card"><div class="row"><b>Triệu hồi</b><span class="sub">Đá quý: ${fmt(S.gems)}</span></div><div class="btns" style="margin-top:6px"><button class="buy" data-act="sum" data-v="1" ${S.gems<10||free<1?'disabled':''}>×1 · 10 đá</button><button class="buy" data-act="sum" data-v="10" ${S.gems<90||free<10?'disabled':''}>×10 · 90 đá</button></div>${free<10?'<div class="sub neg">Phòng chờ sắp đầy, hãy trục xuất bớt</div>':''}
  ${lastPull.length?'<div class="sub" style="margin-top:6px">Vừa triệu hồi: '+lastPull.map(h=>`<b style="color:${tierOf(h)[2]}">${esc(h.name)}</b>`).join(', ')+'</div>':''}</div>
  <div class="card"><div class="row"><b>Hội quán · cấp ${S.hall}</b><button class="buy" data-act="hallup" ${S.hall>=Math.min(10,S.D*2)||S.gold<hallCost()?'disabled':''}>${S.hall>=10?'Tối đa':S.hall>=S.D*2?'Cần thế giới cao hơn':'Nâng cấp '+fmt(hallCost())}</button></div><div class="sub">Sức chứa thị trấn ${cap()} thợ săn, mỗi cấp +2. Cấp tối đa hiện tại ${Math.min(10,S.D*2)}.</div></div>
  <h4>Phòng chờ (${S.room.length}/50)</h4><div class="list">`+(S.room.length?S.room.map(h=>{const t=tierOf(h);return`<div class="it"><i class="dot" style="background:${t[2]}"></i><span><span class="nm">${esc(h.name)}</span> <span class="sub">${CLS[h.cls].n} · Lv ${h.lv}${stars(h)}</span><br><span class="sub" style="color:${t[2]}">${t[1]} · ${ptsSum(h)} điểm · ${TRAITS[h.trait][0]}</span></span><span></span><span class="btns" style="grid-column:1/4"><button data-act="call" data-v="${h.id}" ${active()>=cap()?'disabled':''}>Gọi vào</button>${sel&&!sel.lock&&S.hunters.includes(sel)?`<button data-act="swap" data-v="${h.id}">Đổi với ${esc(sel.name)}</button>`:''}${h.lock?'<button disabled>🔒 Đang khóa</button>':`<button class="warn" data-act="exp" data-v="r${h.id}">${armed['r'+h.id]?'Bấm lần nữa':'Trục xuất'}</button>`}</span></div>`}).join(''):'<div class="sub">Trống. Thợ săn triệu hồi khi thị trấn đã đầy sẽ vào đây.</div>')+'</div>'+dailyCard();}
 else if(tab=='daily')o=dailyCard();else if(tab=='set')o=setTab();
 else{const N=S.D-1,nx=S.D>=31?'Đã đạt bậc cao nhất':S.D<6?`Mở ${wN(S.D+1).toLowerCase()}: cần ${REQ[S.D-1]} thợ săn đã thức tỉnh ${S.D<5?'ít nhất '+S.D:'5'} lần (hiện có ${cntAw(Math.min(5,S.D))})`:S.D<S.maxD?`Đã mở tới bậc ${S.maxD-1}`:`Mở bậc ${N+1}: dùng 1 Lõi thế giới ${N} (đang có ${S.cores[N]||0})`;
  const cores=Object.keys(S.cores).filter(k=>S.cores[k]>0).map(k=>'Lõi '+k+': '+S.cores[k]).join(' · ');
  o=`<div class="card"><div class="row"><b>Thế giới: ${wN(S.D)}</b><button class="buy" data-act="raise" ${canRaise()?'':'disabled'}>Mở ${wN(Math.min(31,S.D+1)).toLowerCase()}</button></div><div class="sub">${nx}. Quái, vàng, exp và thuế ×${fmx(dm())}. Thợ săn chưa đủ bậc sẽ đi tập luyện rồi thức tỉnh.${hi()?' Từ bậc 5 quái ở 3 khu như nhau; chọn khu săn cho từng thợ săn trong thẻ thợ săn.':''}</div>
  ${hi()&&S.maxD>6?`<div class="btns" style="margin-top:6px"><button data-act="wsh" data-v="-1" ${S.D<=6||bossBusy()?'disabled':''}>◀ ${S.D>6?'Bậc '+(N-1):'Thấp nhất'}</button><button data-act="wsh" data-v="1" ${S.D>=S.maxD||bossBusy()?'disabled':''}>${S.D<S.maxD?'Bậc '+(N+1):'Cao nhất'} ▶</button></div>`:''}${cores?`<div class="sub" style="margin-top:4px">Lõi thế giới: ${cores}</div>`:''}</div>
  ${hi()?`<div class="card"><div class="row"><b>Kẻ Giữ Cửa Vạn Giới</b><button class="buy" data-act="bcall" ${S.bs.st=='ready'?'':'disabled'}>Gọi boss</button></div><div class="sub">${S.bs.st=='ready'?'Sẵn sàng. Thợ săn đang săn sẽ về chuẩn bị rồi ra Hư Không':S.bs.st=='called'?'Boss xuất hiện sau '+Math.ceil(S.bs.t)+' giây':S.bs.st=='live'?'Đang đánh · còn '+Math.ceil(S.bs.t)+' giây':'Hồi lại sau '+Math.ceil(S.bs.t)+' giây'}. Rơi Lõi thế giới ${N} với tỉ lệ 10%.</div></div>`:''}
  <div class="card"><b>Thuế</b><div class="sub">Thu mỗi phút theo số quái bị hạ. Đang tích lũy: ${fmt(S.taxAcc)} vàng · thu sau ${Math.ceil(taxT)} giây.</div></div>
  <h4>Công trình</h4><div class="list">`+[['hall','Triệu hồi, sức chứa, phòng chờ'],['food','Hồi No đủ · 0,3 vàng/điểm'],['tavern','Hồi Tâm trạng · 0,3 vàng/điểm'],['inn','Hồi Thể lực · 0,1 vàng/điểm'],['temple','Hồi HP · 0,01 vàng/HP'],['altar','Hồi sinh · 20 × cấp × (1 + thức tỉnh)'],['shop','Thuốc HP · 25 vàng/bình, tối đa 5. Dược phẩm (giáp, cuồng nộ, may mắn) '+fmt(bp())+' vàng/lọ, tác dụng 10 phút'],['aca','Nâng cấp kỹ năng. Mỗi cấp Học viện mở thêm 2 cấp kỹ năng (hiện tới cấp '+skCap()+')'],['market','Mua nguyên liệu của thợ săn: 5 vàng loại thường, 20 vàng loại hiếm, ×2 mỗi bậc. Mua được tới bậc '+lvB('market')],['smith','Người chơi rèn trang bị từ nguyên liệu (tab Lò rèn). Rèn được tới bậc '+lvB('smith')],['eq','Thợ săn mua trang bị theo yêu cầu. Bán được tới bậc '+lvB('eq')],['train','Lên thẳng cấp 100 khi chưa đủ bậc · 5 phút × lần thức tỉnh'],['tree','Thức tỉnh ở cấp 100 · 10 phút × lần thức tỉnh']].map(([k,d])=>`<div class="card"><div class="row"><b>${BLD[k].n}${k=='hall'?' · cấp '+S.hall:UPG.includes(k)?' · cấp '+lvB(k):''}</b><span class="sub">${S.hunters.filter(h=>h.st=='in'&&h.inside==k).length} người bên trong</span></div><div class="sub">${d}${SVC[k]&&lvB(k)>1?' · hồi nhanh ×'+(1+0.5*(lvB(k)-1)).toString().replace('.',','):''}</div>${UPG.includes(k)?(L=>`<div class="btns" style="margin-top:6px"><button class="buy" data-act="bup" data-v="${k}" ${L>=bMax()||S.gold<ACAC[L-1]?'disabled':''}>${L>=5?'Tối đa':L>=bMax()?'Cần thế giới cao hơn':'Nâng lên cấp '+(L+1)+' · '+fmt(ACAC[L-1])}</button></div>`)(lvB(k)):''}</div>`).join('')+`</div>`}
 if(tab=='forge')o=forgeTab();
 $('tab').innerHTML=o;if(tab=='hunters')paintP($('tab'))}
const SCN=()=>['Thị trấn',...ZONES.map(z=>z.n+(hi()?'':' · cấp '+z.lv)),'Hư Không'];
function hud(){$('gold').textContent=fmt(S.gold);$('gems').textContent=fmt(S.gems);$('cry').textContent=fmt(S.cry);$('cryR').hidden=!S.cry;$('dif').textContent='Thế giới '+wN(S.D).toLowerCase();$('hc').textContent=active()+'/'+cap()+(S.room.length?' · chờ '+S.room.length:'');
 const span=Math.min(120,Math.max(now,1)),r=inc.reduce((a,e)=>a+e[1],0)*60/span;if(now>30)S.rate=Math.round(r);$('inc').textContent='+'+fmt(S.rate)+'/phút';
 const dl=canDaily();$('bDaily').classList.toggle('new',dl);$('nHall').classList.toggle('new',dl);$('bBoss').hidden=!hi();$('bBoss').classList.toggle('new',hi()&&S.bs.st=='ready');
 const n=[0,0,0,0,0];for(const h of S.hunters)n[h.st=='in'?0:h.sc||0]++;
 document.querySelectorAll('.zbtn').forEach(b=>{const s2=+b.dataset.v,c=b.querySelector('b');b.classList.toggle('on',s2==VS);b.classList.toggle('lock',s2==4&&!hi());c.textContent=n[s2];c.hidden=!n[s2]});
 $('zn').textContent=SCN()[VS];{const d=$('dens'),z=VS>=1&&VS<=3;d.hidden=!z;if(z){const L=S.dens[VS-1]||1;d.innerHTML='Mật độ <b>'+'●'.repeat(L)+'○'.repeat(3-L)+'</b>'}}$('log').innerHTML=S.log.slice(0,2).map(l=>`<li>${esc(l)}</li>`).join('')}
const TT={hunters:'Thợ săn',hall:'Hội quán',town:'Xây dựng',forge:'Lò rèn',daily:'Điểm danh',set:'Cài đặt'};
function applySheet(){$('side').classList.toggle('open',shOpen);$('app').classList.toggle('sh',shOpen);$('shT').textContent=TT[tab]||'';document.querySelectorAll('.nav button').forEach(b=>b.classList.toggle('on',shOpen&&b.dataset.v==tab))}
function openTab(t,force){if(shOpen&&tab==t&&!force){closeSheet();return}if(tab!=t||force)$('tab').scrollTop=0;tab=t;shOpen=true;applySheet();renderTab()}
function closeSheet(){shOpen=false;applySheet()}
const today=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()},canDaily=()=>S.dly.last!=today();
function claimDaily(){if(!canDaily())return;const v=DLY[S.dly.i];S.gems+=v;S.dly.i=(S.dly.i+1)%7;S.dly.last=today();logm('Điểm danh nhận '+v+' đá quý');toast('Điểm danh: +'+v+' đá quý')}
function dailyCard(){const td=canDaily(),i0=S.dly.i;return`<div class="card"><div class="row"><b>Điểm danh hằng ngày</b><button class="buy" data-act="daily" ${td?'':'disabled'}>${td?'Nhận '+DLY[i0]+' đá quý':'Đã nhận hôm nay'}</button></div><div class="dly">${DLY.map((v,i)=>`<span class="${i<i0?'got':i==i0?(td?'cur':'nxt'):''}">Ngày ${i+1}<b>${v}</b></span>`).join('')}</div><div class="sub">Vòng 7 ngày. Bỏ lỡ ngày nào thì giữ nguyên tiến độ, hôm sau nhận tiếp. Quái cũng có tỉ lệ nhỏ rơi đá quý, tinh anh, thủ lĩnh và boss rơi nhiều hơn.</div></div>`}
function setTab(){return`<div class="card"><b>Tốc độ game</b><div class="seg" style="margin-top:6px">${[1,2,4].map(v=>`<button class="${speed==v?'on':''}" data-act="spdv" data-v="${v}">x${v}</button>`).join('')}</div></div>
 <div class="card"><b>Điều khiển bản đồ</b><div class="sub">Kéo hoặc vuốt để di chuyển. Lăn chuột hoặc chụm 2 ngón để phóng to, thu nhỏ. Các nút 🏠 I II III ☠ ở góc dưới phải để chuyển khu. Bấm vào thợ săn hoặc công trình để mở bảng; trong thẻ thợ săn có nút Theo dõi.</div></div>
 <div class="card"><b>Lưu tiến trình</b><div class="sub">Tự lưu mỗi 5 giây trong trình duyệt này.</div></div>
 <div class="btns"><button class="warn" data-act="reset">${armed.reset?'Bấm lần nữa để xóa tiến trình':'Chơi lại từ đầu'}</button></div>`}
function arm(k){armed[k]=Date.now();setTimeout(()=>{if(Date.now()-armed[k]>=2900){delete armed[k];renderTab()}},3000)}
function summon(n){const c=n==10?90:10;if(S.gems<c)return;S.gems-=c;lastPull=[];
 for(let i=0;i<n;i++){const h=mkHunter();lastPull.push(h);if(active()<cap()){place(h);S.hunters.push(h)}else S.room.push(h)}
 const best=lastPull.reduce((a,b)=>ptsSum(b)>ptsSum(a)?b:a);logm('Triệu hồi '+n+' thợ săn, tốt nhất: '+best.name+' ('+tierOf(best)[1]+')');if(ptsSum(best)>=15)toast(best.name+' – '+tierOf(best)[1]+'!')}
function expel(id,inRoom){const list=inRoom?S.room:S.hunters,h=list.find(x=>x.id==id);if(!h)return;unres(h);
 if(inRoom)S.room=S.room.filter(x=>x!==h);else{S.hunters=S.hunters.filter(x=>x!==h);for(const m of mons)if(m.aggro===h)m.aggro=null;if(sel===h)sel=null}
 if(ptsSum(h)>=20){S.cry++;logm('Trục xuất '+h.name+', nhận 1 tinh thể cộng điểm');toast('Nhận 1 tinh thể cộng điểm')}else logm('Đã trục xuất '+h.name)}
function doAct(a,v){
 if(a=='tab')return openTab(v);
 else if(a=='close')closeSheet();
 else if(a=='sc'){follow=null;setScene(+v)}
 else if(a=='spd'||a=='spdv'){speed=a=='spdv'?+v:speed==1?2:speed==2?4:1;$('spdT').textContent='x'+speed}
 else if(a=='daily')claimDaily();
 else if(a=='follow'){if(v!=null){const h=S.hunters.find(x=>x.id==v);if(h)sel=h}if(sel){follow=follow===sel?null:sel;if(follow){card=null;if(innerWidth<=760)closeSheet()}}}
 else if(a=='card'){const h=S.hunters.find(x=>x.id==v);if(h){if(card!==h.id)ctab='info';sel=h;card=h.id}}
 else if(a=='cclose')card=null;
 else if(a=='ctab')ctab=v;
 else if(a=='slot'){ctab='eq';eqCat=SLOTC[v]}
 else if(a=='lock'&&sel){sel.lock=!sel.lock;toast(sel.name+(sel.lock?' đã khóa':' đã mở khóa'))}
 else if(a=='sort')sortM=(sortM+1)%SORTS.length;
 else if(a=='plan')plan=!plan;
 else if(a=='azh'){const[id,z]=v.split(':').map(Number),h=S.hunters.find(x=>x.id==id);if(h)setAz(h,z)}
 else if(a=='azall'){for(const h of S.hunters)setAz(h,+v)}
 else if(a=='dens'&&VS>=1&&VS<=3){const i=VS-1;S.dens[i]=(S.dens[i]||1)%3+1;toast(ZONES[i].n+': mật độ mức '+S.dens[i]+(S.dens[i]>1?' (quái ×'+(S.dens[i]==2?'1,5':'3')+')':''))}
 else if(a=='sel')sel=S.hunters.find(h=>h.id==v)||null;
 else if(a=='don'&&sel){const n=Math.round(+v);if(S.gold>=n){S.gold-=n;gain(sel,n);logm('Quyên góp '+fmt(n)+' vàng cho '+sel.name)}}
 else if(a=='rest'&&sel){sel.toRoom=true;if(sel.st=='idle'||sel.st=='wait'&&!sel.dead)go(sel,'hall')}
 else if(a=='exp'&&(v[0]=='r'?S.room:S.hunters).some(x=>x.id==+v.slice(1)&&x.lock))toast('Thợ săn đang khóa');
 else if(a=='exp'){if(armed[v]){delete armed[v];expel(+v.slice(1),v[0]=='r')}else arm(v)}
 else if(a=='pt'&&sel){const i=+v;if(S.cry>0&&sel.pts[i]<4&&ptsSum(sel)<40){S.cry--;sel.pts[i]++;recalc(sel);logm(sel.name+' +1 điểm '+ST[i][1])}}
 else if(a=='skup'&&sel){const i=+v,L=sel.sk[i]+1;if(sel.req==null&&sel.buy==null&&L<=skCap()&&sel.gold>=skCost(L)){sel.req=i;logm(sel.name+' đi Học viện nâng '+SKD[sel.cls][i].n);
  if(!sel.dead&&(sel.st=='hunt'||sel.st=='idle'||sel.st=='walk'&&(sel.goal=='field'||sel.goal=='home')))go(sel,'aca')}}
 else if(a=='bup'){const L=lvB(v),c=ACAC[L-1];if(L<bMax()&&S.gold>=c){S.gold-=c;S.bl[v]=L+1;logm(BLD[v].n+' lên cấp '+(L+1))}}
 else if(a=='wsh'&&hi()&&!bossBusy()){const d=S.D+(+v);if(d>=6&&d<=S.maxD){S.D=d;mons=[];logm('Chuyển sang thế giới '+wN(S.D).toLowerCase())}}
 else if(a=='bcall')callBoss();
 else if(a=='az'&&sel)setAz(sel,+v);
 else if(a=='eqcat')eqCat=eqCat==v?null:v;
 else if(a=='fz')fz=+v;else if(a=='ft')ftier=+v;
 else if(a=='craft'){const[s2,c2]=v.split(':');craft(fz,ftier,s2,c2)}
 else if(a=='buy'&&sel){const it=S.inv.find(i=>i.id==v);if(it&&it.rsv==null&&sel.buy==null&&sel.req==null&&sel.gold>=it.p&&okT('eq',it.tier)){it.rsv=sel.id;sel.buy=it.id;logm(sel.name+' đi Shop trang bị mua '+iname(it));
  if(!sel.dead&&(sel.st=='hunt'||sel.st=='idle'||sel.st=='walk'&&(sel.goal=='field'||sel.goal=='home')))go(sel,'eq')}}
 else if(a=='sum')summon(+v);
 else if(a=='hallup'){const c=hallCost();if(S.gold>=c&&S.hall<Math.min(10,S.D*2)){S.gold-=c;S.hall++;logm('Hội quán lên cấp '+S.hall)}}
 else if(a=='call'){const h=S.room.find(x=>x.id==v);if(h&&active()<cap()){S.room=S.room.filter(x=>x!==h);place(h);S.hunters.push(h);logm(h.name+' vào thị trấn')}}
 else if(a=='swap'&&sel){const h=S.room.find(x=>x.id==v);if(h){S.room=S.room.filter(x=>x!==h);sel.toRoom=true;if(sel.st=='idle')go(sel,'hall');place(h);S.hunters.push(h);logm(h.name+' thay chỗ '+sel.name)}}
 else if(a=='raise'&&canRaise()){if(S.D>=6)S.cores[S.D-1]--;S.D++;S.maxD=Math.max(S.maxD,S.D);if(S.D==6){S.bs={st:'ready',t:0};toast('Khu 4 Hư Không đã mở!')}mons=[];logm('Thế giới lên '+wN(S.D).toLowerCase());toast('Thế giới: '+wN(S.D)+'!')}
 else if(a=='reset'){if(armed.reset){try{localStorage.removeItem(KEY)}catch(e){}S=fresh();mons=[];sel=null;follow=null;VS=0;cams=[];tab='hall';lastPull=[];delete armed.reset}else arm('reset')}
 hud();renderTab();renderCard()}
$('side').addEventListener('pointerdown',()=>ptr=true);$('ov').addEventListener('pointerdown',e=>{ptr=true;if(e.target.id=='ov'){card=null;renderCard()}});
addEventListener('pointerup',()=>setTimeout(()=>ptr=false,80));
document.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(b&&!b.disabled)doAct(b.dataset.act,b.dataset.v)});
addEventListener('keydown',e=>{if(e.key!='Escape')return;if(card!=null){card=null;renderCard()}else if(shOpen)closeSheet()});
{let sy=null;const sh=$('side');const dn=e=>{if(innerWidth>760||e.target.closest('button'))return;sy=e.clientY;sh.style.transition='none';try{e.currentTarget.setPointerCapture(e.pointerId)}catch(_){}};
 const mv=e=>{if(sy==null)return;sh.style.transform=`translateY(${Math.max(0,e.clientY-sy)}px)`};
 const up=e=>{if(sy==null)return;const d=e.clientY-sy;sy=null;sh.style.transition='';sh.style.transform='';if(d>80)closeSheet()};
 for(const el of[$('grab'),$('shd')]){el.addEventListener('pointerdown',dn);el.addEventListener('pointermove',mv);el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up)}}
function fresh(){return{gold:500,gems:250,cry:0,D:1,hall:1,bl:{},kc:{},mat:{},inv:[],forge:[],nit:1,bs:{st:'ready',t:0},cores:{},maxD:1,dly:{i:0,last:''},dens:[1,1,1],hunters:[],room:[],nid:1,rate:0,taxAcc:0,kills:0,t:Date.now(),log:['Chào mừng! Hãy triệu hồi thợ săn ở Hội quán.']}}
function save(){S.t=Date.now();const o={...S,hunters:S.hunters.map(h=>({...strip(h),toRoom:h.toRoom}))};try{localStorage.setItem(KEY,JSON.stringify(o))}catch(e){}}
function load(){try{const o=JSON.parse(localStorage.getItem(KEY));if(o&&Array.isArray(o.hunters)&&o.D){S=Object.assign(fresh(),o);if(o.aca&&!S.bl.aca)S.bl.aca=o.aca;delete S.aca;S.maxD=Math.max(S.maxD||1,S.D);if(S.bs.st=='called'||S.bs.st=='live')S.bs={st:'ready',t:0};S.hunters.forEach(h=>{const tr2=h.toRoom;place(h);h.toRoom=!!tr2});S.room.forEach(calc);
 const el=Math.min((Date.now()-(o.t||Date.now()))/1000,4*3600);if(el>60&&S.rate>0&&S.hunters.length){const g=Math.round(S.rate/60*el*0.5);S.gold+=g;logm('Khi bạn vắng mặt, thị trấn thu được '+fmt(g)+' vàng');setTimeout(()=>toast('Khi bạn vắng mặt, thị trấn thu được '+fmt(g)+' vàng'),400)}
 tab=S.hunters.length?'hunters':'hall';return}}catch(e){}S=fresh()}
function fit(){const d=Math.min(2,devicePixelRatio||1);cv.width=Math.round(cv.clientWidth*d);cv.height=Math.round(cv.clientHeight*d);cams.forEach((c,i)=>c&&clampCam(c,i))}
const ro=new ResizeObserver(fit);ro.observe(cv);
addEventListener('visibilitychange',()=>{if(document.hidden)save()});
load();for(let i=0;i<5;i++)spawnMon(0);fit();if(!S.hunters.length){tab='hall';shOpen=true}applySheet();hud();renderTab();
window.__game={get S(){return S},tick,doAct,recalc,get mons(){return mons},setScene,cam,openTab,get VS(){return VS}};
requestAnimationFrame(t=>{last=t;frame(t)});
}
