// Đợt BV: Cài đặt dễ nhìn — cỡ chữ Vừa/To/Rất to (không tràn ngang mọi tab + hộp thoại), tương phản cao (đêm bớt tối, viền tên/thanh máu), giảm hiệu ứng
const{chromium}=require('playwright');const O=process.env.OUT||'.';let errs=0;const bad=(c,m)=>{if(!c){errs++;console.log('LỖI',m)}};
(async()=>{const b=await chromium.launch();for(const[vw,vh,tag]of[[390,844,'phone'],[1024,1366,'ipad']]){const p=await b.newPage({viewport:{width:vw,height:vh}});p.on('pageerror',e=>{errs++;console.log('pageerror',e.message)});
await p.addInitScript(()=>{Storage.prototype.setItem=function(){}});await p.goto('file://'+require('path').resolve(__dirname,'../../game/index.html'));await p.waitForTimeout(700);const E=(f,a)=>p.evaluate(f,a),W=t=>p.waitForTimeout(t);
await E(()=>{const g=__game,S=g.S;S.sgOn=false;S.gems=999;S.D=3;S.maxD=3;g.doAct('sum','10');g.doAct('close');g.openTab('set',1)});await W(400);
bad(await p.locator('#tab .a11y [data-act=fz]').count()==3,'thiếu nút cỡ chữ');await E(()=>document.querySelector('#tab .a11y').scrollIntoView({block:'center'}));
await p.click('#tab .a11y [data-act=fz][data-v="2"]');await W(300);const z=await E(()=>[__game.S.fz,document.body.classList.contains('fz2'),getComputedStyle(document.getElementById('tab')).zoom]);bad(z[0]==2&&z[1]&&z[2]=='1.25','cỡ chữ không áp '+z);
await E(()=>document.querySelector('#tab .a11y').scrollIntoView({block:'center'}));await W(150);await p.screenshot({path:`${O}/t106_${tag}_set.png`});
const tabs=['set','hunters','hall','town','store','shop','dg','ach','board','daily'],ov=[];
for(const t of tabs){await E(t=>{__game.doAct('close');__game.openTab(t,1)},t);await W(350);const o=await E(()=>{const t=document.getElementById('tab');return t.scrollWidth-t.clientWidth});if(o>0)ov.push(t+':'+o)}
bad(!ov.length,'Rất to bị tràn ngang: '+ov.join(' '));await E(()=>__game.openTab('hunters',1));await W(300);await p.screenshot({path:`${O}/t106_${tag}_hunters.png`});
const mo=[];for(const[a,v]of[['card',null],['stopen',''],['bkopen','']]){await E(([a,v])=>{const g=__game;g.doAct('cclose');g.doAct(a,v==null?String(g.S.hunters[0].id):v)},[a,v]);await W(400);const o=await E(()=>{const m=document.querySelector('#mc .mb');return m?m.scrollWidth-m.clientWidth:0});if(o>0)mo.push(a+':'+o)}
bad(!mo.length,'Rất to: hộp thoại tràn '+mo.join(' '));await p.screenshot({path:`${O}/t106_${tag}_card.png`});await E(()=>__game.doAct('cclose'));
// tương phản cao: ban đêm sáng hơn
const lum=async()=>{await W(450);return E(()=>{const c=document.querySelector('canvas'),d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let s=0;for(let i=0;i<d.length;i+=64)s+=d[i]+d[i+1]+d[i+2];return s/(d.length/64)})};
await E(()=>{const g=__game;g.doAct('close');g.setScene(0,1);g.ev('S.dayT=DAYL-60');g.S.hc=false;g.S.speed=0});const l0=await lum();await E(()=>{__game.doAct('hct')});const l1=await lum();
bad(l1>l0*1.15,'tương phản cao chưa làm đêm sáng hơn '+Math.round(l0)+' → '+Math.round(l1));bad(await E(()=>document.body.classList.contains('hcm')),'thiếu lớp tương phản cao');await p.screenshot({path:`${O}/t106_${tag}_hc.png`});
// giảm hiệu ứng
const rm=await E(()=>{const g=__game;g.doAct('rmt');const S=g.S;return[S.rm,document.body.classList.contains('rm'),g.ev("RMK.has('meteor')")]});bad(rm.every(Boolean),'giảm hiệu ứng không bật '+rm);
await E(()=>{const g=__game;g.doAct('fz','0');g.doAct('hct');g.doAct('rmt')});bad(await E(()=>{const c=document.body.classList;return!c.contains('fz2')&&!c.contains('hcm')&&!c.contains('rm')}),'tắt lại không được');
await p.close()}await b.close();console.log('errs',errs);process.exit(errs?1:0)})();
