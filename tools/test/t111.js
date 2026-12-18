// Nền tự nhiên + đường liền mạch (Đợt CA): ground() vẽ một lượt (vùng loang, đường đá cuội uốn lượn chỉ ở thị trấn, hồ mép tan dần), không còn đóng mảng chồng; hình mới (cây cỏ, mộ, xương, thùng hòm, tháp tròn, ô đá cuội) có trong atlas và ghi nguồn; 4 cảnh + Ngục dựng không lỗi, giữa đường thị trấn kín màu, thời gian dựng hợp lý; ảnh điện thoại và iPad (env OUT)
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const O=process.env.OUT||require('os').tmpdir();const errs=[];
for(const [vw,vh,tag] of [[390,844,'phone'],[1024,1366,'ipad']]){const p=await b.newPage({viewport:{width:vw,height:vh}});p.on('pageerror',e=>errs.push(tag+': '+e.message));
await p.addInitScript(()=>{Storage.prototype.setItem=function(){}});
await p.goto('file://'+require('path').resolve(__dirname,'../../game/index.html'));await p.waitForTimeout(700);
const o=await p.evaluate(()=>{const g=__game,S=g.S;S.sgOn=false;S.askF=false;S.seaOff=true;g.doAct('close');
 const src=buildPix.toString(),r={};r.fn=src.includes('const ground=')&&src.includes('const RD=')&&!src.includes("path('Gravel_1',P,1.2)")&&!/bl2\('Grass_Dead',40/.test(src);
 r.spr=['p_cat1','p_lily1','p_log1','p_mub3','g_tomb','g_rip','d_skull','d_web1','c_bar3','c_crs','k_tw','k_twb','f_Cob'].filter(k=>!BGA.r[k]);
 r.cred=['Flowers / Plants','Grave Markers','Dungeon Elements','Containers','Castle Mega-Pack','Cobble stone'].filter(k=>!BGA.cred.some(c=>String(c[0]).includes(k)));
 g.ev('for(const k in bgs)delete bgs[k];bgBT.length=0');const t=[];for(const sc of [1,2,3,0]){const t0=performance.now();g.ev('mkBG("T'+sc+'",'+sc+',BGD,DMX,DMT,DMX,DMB)');t.push(Math.round(performance.now()-t0))}r.bt=t;
 g.ev('mkBG("T5",5,BGS,0,0,0,0)');r.dg=!!g.ev('bgs.T5&&bgs.T5.tl.length');
 // giữa đường chính (giếng → cổng nam) kín màu
 const B=g.ev('bgs.T0'),[ml,mt]=B.mg,bs=B.bs,F=g.ev('FOUNT');let hole=0,n=0;for(let i=1;i<10;i++){const x=F.x,y=F.y+(1320-F.y)*i/12,X=(x+ml)*bs,Y=(y+mt)*bs;const q=B.tl.find(([a,b2,c])=>X>=a&&X<a+c.width&&Y>=b2&&Y<b2+c.height);if(!q){hole++;continue}const d=q[2].getContext('2d').getImageData(Math.floor(X-q[0]),Math.floor(Y-q[1]),1,1).data;n++;if(d[3]<250)hole++}r.n=n;r.hole=hole;
 g.ev('for(const k in bgs)delete bgs[k]');g.setScene(0,1);g.ev('follow=null;fly=null');const c=g.cam();c.x=2200;c.y=700;c.z=1.1;return r});
await p.waitForTimeout(1800);await p.screenshot({path:O+'/t111_'+tag+'.png'});
console.log(tag,JSON.stringify(o));if(!o.fn||o.spr.length||o.cred.length||!o.dg||o.hole||o.n<9||Math.max(...o.bt)>4000)errs.push(tag+': '+JSON.stringify(o));await p.close()}
await b.close();console.log('errs',errs.length,errs.join(' | '));if(errs.length)console.log('ERR [t111]');process.exit(errs.length?1:0)})();
