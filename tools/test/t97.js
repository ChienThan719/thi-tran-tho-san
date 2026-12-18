// Đợt BL: kỷ lục thị trấn + danh hiệu (Hội quán, thẻ thợ săn); trang trí theo mùa (Giáng sinh, Tết, Trung thu) + nút tắt
const{chromium}=require('playwright');const O=process.env.OUT||'.';let errs=0;const bad=(c,m)=>{if(!c){errs++;console.log('LỖI',m)}};
(async()=>{const b=await chromium.launch();for(const[vw,vh,tag]of[[390,844,'phone'],[1024,1366,'ipad']]){const p=await b.newPage({viewport:{width:vw,height:vh}});p.on('pageerror',e=>{errs++;console.log('pageerror',e.message)});
await p.addInitScript(()=>{Storage.prototype.setItem=function(){}});await p.goto('file://'+require('path').resolve(__dirname,'../../game/index.html'));await p.waitForTimeout(700);const E=(f,a)=>p.evaluate(f,a),W=t=>p.waitForTimeout(t);
// mùa theo ngày
const sa=await E(()=>['2026-12-14','2026-12-15','2026-12-31','2027-01-01','2027-01-26','2027-01-28','2027-02-21','2027-02-22','2026-09-15','2026-09-28','2026-09-29','2028-01-16'].map(d=>__game.ev('seaAt')(new Date(d+'T12:00:00'))||'-').join(','));
bad(sa=='-,xmas,xmas,-,-,tet,tet,-,moon,moon,-,tet','mùa theo ngày sai '+sa);
// đếm kỷ lục
const o=await E(()=>{const g=__game,S=g.S;S.sgOn=false;S.gems=999;g.doAct('sum','10');g.doAct('close');g.tick=()=>{};const[a,b2,c]=S.hunters,o={};
 const m=t=>Object.assign({},g.mons[0],{type:t,hp:0});g.ev('kill')(a,m(1));g.ev('kill')(a,m(1));g.ev('kill')(b2,m(2));o.kE=a.kE;o.kL=b2.kL;o.k=a.kills;
 a.lf=100;a.lfB=100;g.ev('die')(a,null);o.lf=a.lf;o.lfB=a.lfB;c.lfB=500;c.cg=9e9;a.dgD=305;g.ev('recC=null');
 const T=g.ev('recTop()').map(([R,h,v])=>R[0]+':'+(h?h.name:'-'));o.top=T.join(',');o.tA=g.ev('ttls')(a).map(x=>x[0]).join('|');o.tC=g.ev('ttls')(c).map(x=>x[0]).join('|');o.names=[a.name,b2.name,c.name];o.save=['kE','kL','lf','lfB','dgD'].every(k=>g.ev('SAVEK').includes(k));return o});
bad(o.kE==2&&o.kL==1&&o.k==2,'đếm tinh anh/thủ lĩnh sai '+JSON.stringify(o));bad(o.lf==0&&o.lfB==100,'gục phải về 0, giữ kỷ lục');bad(o.save,'chưa lưu trường kỷ lục');
bad(o.top.includes('kE:'+o.names[0])&&o.top.includes('kL:'+o.names[1])&&o.top.includes('lfB:'+o.names[2])&&o.top.includes('dgD:'+o.names[0]),'người giữ kỷ lục sai '+o.top);
bad(o.tA.includes('Kẻ Săn Tinh Anh')&&o.tA.includes('Kẻ Lặn Vực Sâu'),'thiếu danh hiệu '+o.tA);bad(o.tC.includes('Bất Khuất')&&o.tC.includes('Đại Phú Hộ'),'thiếu danh hiệu '+o.tC);
// bảng kỷ lục trong Hội quán
await E(()=>__game.openTab('hall',1));await W(400);const rc=await p.locator('#tab .rec').count();bad(rc==6,'bảng kỷ lục thiếu ô '+rc);await E(()=>document.querySelector('#tab .rec').scrollIntoView({block:'center'}));await W(200);
const ov=await E(()=>{const t=document.getElementById('tab');return t.scrollWidth-t.clientWidth});bad(ov<=0,'tràn ngang '+ov);await p.screenshot({path:`${O}/t97_${tag}_rec.png`});
// danh hiệu trong thẻ
await E(()=>{const g=__game;g.ev('sel=S.hunters[0]');g.doAct('card',String(g.S.hunters[0].id))});await W(300);bad((await p.locator('#mc').textContent()).includes('Kẻ Săn Tinh Anh'),'thẻ thiếu danh hiệu');await E(()=>__game.doAct('cclose'));
// trang trí: vẽ được, tắt được
const px=async()=>{await E(async()=>{const g=__game;g.doAct('close');const c=g.cam();g.setScene(0,1);c.z=1.3;c.x=2200;c.y=600;g.ev('S.dayT=1000');await new Promise(r=>setTimeout(r,600))});return E(()=>{const cv=document.querySelector('canvas'),d=cv.getContext('2d').getImageData(0,0,cv.width,cv.height).data;let s=0;for(let i=0;i<d.length;i+=40)s=(s*31+d[i]+d[i+1]*3+d[i+2]*7)>>>0;return s})};
for(const k of['xmas','tet','moon']){await E(k=>{__game.S.seaOff=false;__game.S.seaF=k},k);await W(100);const a=await px();await p.screenshot({path:`${O}/t97_${tag}_${k}.png`});await E(()=>{__game.S.seaOff=true});const b2=await px();bad(a!=b2,k+' không thấy trang trí')}
await E(()=>{const g=__game;g.S.seaOff=false;g.S.seaF=null;g.ev('seaC=null');g.openTab('set',1)});await W(300);bad((await p.locator('#tab').textContent()).includes('Trang trí theo mùa'),'thiếu nút trong Cài đặt');await p.click('#tab [data-act=seatog]');bad(await E(()=>__game.S.seaOff===true&&__game.ev('seaK()')==null),'tắt không chạy');
await p.close()}await b.close();console.log('errs',errs);process.exit(errs?1:0)})();
