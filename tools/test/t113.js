// Đợt CC: tái thiết tường thành — 6 đoạn, giá 20.000 × n vàng + 10 × n mỗi nguyên liệu thường của khu săn gần đó; đoạn đã sửa vẽ thành tường đá (bố cục còn lại không đổi); mỗi đoạn chặn 5% quái công thành định lọt vào
const{chromium}=require('playwright');const O=process.env.OUT||'.';let errs=0;const bad=(c,m)=>{if(!c){errs++;console.log('LỖI',m)}};
(async()=>{const b=await chromium.launch();for(const[vw,vh,tag]of[[390,844,'phone'],[1024,1366,'ipad']]){const p=await b.newPage({viewport:{width:vw,height:vh}});p.on('pageerror',e=>{errs++;console.log('pageerror',e.message)});
await p.addInitScript(()=>{Storage.prototype.setItem=function(){}});await p.goto('file://'+require('path').resolve(__dirname,'../../game/index.html'));await p.waitForTimeout(700);const E=(f,a)=>p.evaluate(f,a),W=t=>p.waitForTimeout(t);
// thẻ ở Xây dựng: 6 ô, chưa đủ tiền thì nút tắt
const a=await E(()=>{const g=__game,S=g.S;S.sgOn=false;S.seaOff=true;g.doAct('close');g.openTab('build',1);const c=document.querySelector('#tab .wrc');return{n:c?c.querySelectorAll('.wrt').length:0,dis:c?[...c.querySelectorAll('[data-act=wrd]')].every(b=>b.disabled):false,t:c?c.textContent:''}});
bad(a.n==6&&a.dis&&a.t.includes('0/6'),'thẻ tường thành sai '+JSON.stringify(a).slice(0,200));
// dựng nền trước khi sửa
const px=()=>E(()=>{const g=__game;g.ev('for(const k in bgs)delete bgs[k]');const o=g.ev('mkBG("T",0,1,0,0,0,0)');return o.tl.map(([x,y,c])=>{const d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let h=0;for(let i=0;i<d.length;i+=7)h=(h*31+d[i])|0;return x+','+y+':'+h})});
const p0=await px();
// đủ tiền + nguyên liệu → bấm sửa đoạn 0
const b1=await E(()=>{const g=__game,S=g.S,ev=g.ev,t=ev('tierNow()');S.gold=1e6;for(let z=0;z<3;z++)for(let mi=0;mi<2;mi++)S.mat[ev('mkey')(z,mi,0,t)]=100;g.openTab('build',1);return{t,k:ev('mkey')(0,0,0,t)}});
await p.locator('#tab .wrc').scrollIntoViewIfNeeded();await W(150);await p.screenshot({path:`${O}/t113_${tag}_card.png`});
await p.click('#tab .wrc [data-act=wrd][data-v="0"]');await W(200);
const c=await E(k=>{const g=__game,S=g.S;return{wr:S.wr.join(''),gold:S.gold,m:S.mat[k],B:g.ev('wrB()'),c2:g.ev('wrCost(3)')}},b1.k);
bad(c.wr=='100000'&&c.gold==1e6-2e4&&c.m==90&&Math.abs(c.B-.05)<1e-9,'sửa đoạn 1 sai '+JSON.stringify(c));bad(c.c2.g==4e4&&c.c2.m.every(x=>x[1]==20)&&c.c2.m[0][0].startsWith('1-'),'giá đoạn 2 sai '+JSON.stringify(c.c2));
const d=await E(()=>{const g=__game;g.openTab('build',1);const c=document.querySelector('#tab .wrc');return{t:c.textContent,on:c.querySelectorAll('.wrt.on').length}});bad(d.t.includes('1/6')&&d.t.includes('Chặn 5%')&&d.on==1,'thẻ sau khi sửa sai '+d.t.slice(0,120));
// nền: chỉ mảnh có tường đổi, phần còn lại giữ nguyên
const p1=await px();const diff=p0.filter((x,i)=>x!=p1[i]).length;bad(p0.length==p1.length&&diff>0&&diff<p0.length/3,'nền sau khi sửa: đổi '+diff+'/'+p0.length+' mảnh');
// sửa đủ 6 đoạn → chặn 30%
const e=await E(()=>{const g=__game,S=g.S,ev=g.ev;S.gold=1e7;for(let i=1;i<6;i++){for(const[k,n]of ev('wrCost')(i).m)S.mat[k]=(S.mat[k]||0)+n;g.doAct('wrd',String(i))}
 S.sg={st:'live',lk:0,stolen:0,g0:1e6,br:{},kills:0};let lk=0;for(let i=0;i<2000;i++){ev('sgLeak')({x:1100,y:600,name:'Quái',hp:1})}return{wr:S.wr.join(''),lk:S.sg.lk}});
bad(e.wr=='111111','chưa sửa đủ 6 đoạn '+e.wr);bad(e.lk>1300&&e.lk<1500,'tỉ lệ chặn sai: lọt '+e.lk+'/2000 (mong ~1400)');
// ảnh bản đồ: tường đã sửa
await E(()=>{const g=__game;g.doAct('close');g.ev('for(const k in bgs)delete bgs[k]');g.setScene(0,1);g.ev('follow=null;fly=null');const c=g.cam(),F=g.ev('OFF[0]');c.x=F[0]+700;c.y=F[1]+600;c.z=.7});await W(1800);await p.screenshot({path:`${O}/t113_${tag}_map.png`});
await p.close()}await b.close();console.log('errs',errs);process.exit(errs?1:0)})();
