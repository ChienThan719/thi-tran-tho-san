// Đấu Trường (đấu nhanh 3 đấu 3 với đội AI): thẻ ở Hội quán, gợi ý đội, 3 đối thủ Dễ/Ngang tài/Khó (Dễ thắng nhiều hơn Khó), mọi nghề 2/3 chạy không lỗi, 5 lượt/ngày + mua thêm 20 💎, điểm 10/20/35 (thua 3), quầy đổi điểm, danh hiệu Đấu Sĩ, rương bậc tuần, sang ngày mới; điện thoại và iPad (env OUT = thư mục ảnh)
const {chromium}=require('playwright'),path=require('path');
(async()=>{const b=await chromium.launch();const O=process.env.OUT||require('os').tmpdir();const errs=[];const bad=(c,m)=>{if(!c)errs.push(m)};
for(const [vw,vh,tag] of [[390,844,'phone'],[1024,1366,'ipad']]){const p=await b.newPage({viewport:{width:vw,height:vh}});p.on('pageerror',e=>errs.push(tag+' pageerror: '+e.message));
await p.addInitScript(()=>{Storage.prototype.setItem=function(){}});
await p.goto('file://'+path.resolve(__dirname,'../../game/index.html'));await p.waitForTimeout(800);
const r=await p.evaluate(()=>{const g=__game,S=g.S,ev=g.ev,o={};S.sgOn=false;S.askF=false;S.D=4;S.maxD=4;S.hall=6;S.gems=1000;S.gold=1e9;g.doAct('close');g.doAct('sum','10');g.doAct('close');
 S.hunters.forEach(h=>{h.lv=60;h.aw=3;g.recalc(h);for(const k of['hp','sat','mood','sta'])h[k]=h.mx[k]});
 g.openTab('hall');g.ev("tabH='';renderTab()");o.card=document.getElementById('tab').textContent.includes('Đấu Trường');
 g.doAct('tab','arena');g.doAct('atS');const A=ev('atS')();o.team=A.team.length;const O=ev('atOps')(A);o.ops=O&&O.L.length;
 const T=A.team.map(id=>S.hunters.find(h=>h.id==id)).map(ev('atF')),wr=k=>{let w=0;for(let i=0;i<150;i++){const op=ev('atOpp')(T,k);if(ev('atSim')(T,op.fs).win)w++}return w/150};
 o.wr=[wr(0),wr(1),wr(2)];
 // mọi nghề 2/3 (cấp 30) chạy không lỗi, trận không quá 90 giây
 let mx=0,err='';try{for(const c of Object.keys(ev('CLS')))for(let j=0;j<3;j++){const H=T.map(f=>({...f,cls:c,j2:j,j3:j,L2:30,L3:30,x:{...f.x,rgn:15,thn:30,skd:30,cdr:10,dr:15}}));for(let i=0;i<4;i++){const op=ev('atOpp')(H,1);op.fs.forEach(f=>{f.j2=RI0(3);f.j3=RI0(3);f.L2=30;f.L3=30});const x=ev('atSim')(H,op.fs);mx=Math.max(mx,x.t);if(!x.lg.length)err='không có nhật ký'}}}catch(e){err=e.message}
 function RI0(n){return Math.floor(Math.random()*n)}o.mx=mx;o.err=err;
 // 5 lượt
 const pt0=A.pt;g.doAct('atG','0');o.n1=A.n;o.g1=A.pt-pt0;o.last=!!A.last&&A.last.lg.length>0&&A.last.lg.length<=13;
 for(let i=0;i<6;i++)g.doAct('atG','1');o.n5=A.n;o.left0=ev('atLeft')(A);const gm=S.gems;g.doAct('atB');o.buy=[S.gems-gm,ev('atLeft')(A)];
 // quầy
 A.pt=2000;const e0=S.it.ens||0;g.doAct('atX','0');o.shopEns=[(S.it.ens||0)-e0,2000-A.pt];const ld=S.hunters.find(h=>h.id==A.team[0]);g.doAct('atX','4:'+ld.id);o.ttl=[!!ld.arT,ev('ttls')(ld).some(t=>t[0].includes('Đấu Sĩ')),A.pt];
 // rương tuần + sang ngày
 A.w=A.w-1;A.r=600;A.pl=3;const G=S.gems,E=S.it.ens||0,P=S.it.prot||0;ev('atS')();o.chest=[S.gems-G,(S.it.ens||0)-E,(S.it.prot||0)-P,A.r,A.pl];
 A.d=-5;ev('atS')();o.day=[A.n,A.b];
 g.doAct('atG','2');g.ev("tabH='';renderTab()");o.txt=document.getElementById('tab').textContent;o.sw=document.documentElement.scrollWidth;return o});
await p.waitForTimeout(400);await p.screenshot({path:O+'/t125_'+tag+'.png'});
bad(r.card,tag+' Hội quán thiếu thẻ Đấu Trường');bad(r.team==3&&r.ops==3,tag+' gợi ý đội/đối thủ sai '+r.team+' '+r.ops);
bad(r.wr[0]>r.wr[2]+.2&&r.wr[0]>=.6,tag+' tỉ lệ thắng Dễ/Ngang/Khó không hợp lý '+r.wr);
bad(!r.err&&r.mx<=90,tag+' mô phỏng lỗi '+r.err+' / '+r.mx+' giây');
bad(r.n1==1&&(r.g1==10||r.g1==3)&&r.last,tag+' trận đầu sai '+[r.n1,r.g1,r.last]);
bad(r.n5==5&&r.left0==0&&r.buy[0]==-20&&r.buy[1]==1,tag+' lượt/mua lượt sai '+JSON.stringify([r.n5,r.left0,r.buy]));
bad(r.shopEns[0]==1&&r.shopEns[1]==10,tag+' đổi Đá cường hóa sai '+r.shopEns);
bad(r.ttl[0]&&r.ttl[1]&&r.ttl[2]==2000-10-1000,tag+' danh hiệu sai '+r.ttl);
bad(JSON.stringify(r.chest)==JSON.stringify([100,25,1,0,0]),tag+' rương tuần sai '+r.chest);
bad(r.day[0]==0&&r.day[1]==0,tag+' sang ngày không đặt lại lượt '+r.day);
bad(r.txt.includes('Quầy Đấu Trường')&&/Thắng|Thua/.test(r.txt),tag+' tab thiếu nội dung');bad(r.sw<=vw+1,tag+' tràn ngang '+r.sw);
console.log(tag,JSON.stringify({...r,txt:undefined}));await p.close()}
console.log('ERR',errs);await b.close();process.exit(errs.length?1:0)})();
