// Đợt BT: nhật ký thám hiểm — dòng chuyện + rương tìm dần trong lúc đi, đồ Hiếm quyết định lúc xuất phát, bảng tổng kết khi về (tự mở, mở lại được)
const{chromium}=require('playwright');const O=process.env.OUT||'.';let errs=0;const bad=(c,m)=>{if(!c){errs++;console.log('LỖI',m)}};
(async()=>{const b=await chromium.launch();for(const[vw,vh,tag]of[[390,844,'phone'],[1024,1366,'ipad']]){const p=await b.newPage({viewport:{width:vw,height:vh}});p.on('pageerror',e=>{errs++;console.log('pageerror',e.message)});
await p.addInitScript(()=>{Storage.prototype.setItem=function(){}});await p.goto('file://'+require('path').resolve(__dirname,'../../game/index.html'));await p.waitForTimeout(700);const E=(f,a)=>p.evaluate(f,a),W=t=>p.waitForTimeout(t);
const a=await E(()=>{const g=__game,S=g.S,ev=g.ev;S.sgOn=false;S.gems=9999;g.doAct('sum','10');g.doAct('close');S.hunters.forEach(h=>{h.lv=40;h.jn=false});S.hunters.slice(0,3).forEach(h=>g.doAct('exs',String(h.id)));g.doAct('exd','1');g.doAct('exgo');const X=S.ex;
 return{lg:X.lg.length,ri:X.ri.length,ch:X.lg.filter(l=>l[1].startsWith('📦')).length,sorted:X.lg.every((l,i)=>!i||X.lg[i-1][0]<=l[0]),names:X.lg.filter(l=>!l[1].startsWith('📦')).every(l=>!/\{[ABPM]\}/.test(l[1])),js:JSON.parse(JSON.stringify(S)).ex.lg.length}});
bad(a.lg==7&&a.ri==2&&a.ch==2&&a.sorted&&a.names&&a.js==7,'nhật ký lúc đi sai '+JSON.stringify(a));
await E(()=>{const X=__game.S.ex,d=X.end-X.t0;X.t0=Date.now()-d*.6;X.end=X.t0+d;__game.openTab('hall',1)});await W(1200);
const n=await p.locator('#tab .exc .exlg div').count();const want=await E(()=>{const X=__game.S.ex,p=(Date.now()-X.t0)/(X.end-X.t0);return Math.min(4,X.lg.filter(l=>l[0]<=p).length)});bad(n==want&&n>0,'thẻ chưa hiện dòng nhật ký '+n+'/'+want);
await E(()=>document.querySelector('#tab .exc').scrollIntoView({block:'center'}));await W(150);await p.screenshot({path:`${O}/t104_${tag}_run.png`});
const r=await E(()=>{const g=__game,S=g.S;g.ev('card=null;mod=null');S.ex.ri=[true,false];S.kpm=3;S.ex.end=Date.now()-1;const n0=S.inv.length;g.ev('exTick()');const R=S.exL;return{mod:g.ev('mod'),per:R.per.length,ch:R.per.map(p=>p.ch).join(),sum:R.per.reduce((a,p)=>a+Object.values(p.m).reduce((x,y)=>x+y,0),0),m:R.m,it:S.inv.length-n0,pit:R.per[0].it.length,who:R.lg.filter(l=>l[1].startsWith('📦')).map(l=>l[1].split(' ')[1]).join()==R.per.filter(p=>p.ch).map(p=>p.name.split(' ')[0]).join()}});
bad(r.who,'người tìm rương không khớp người nhận');bad(r.mod=='exr'&&r.per==3&&r.ch=='1,1,0','tổng kết sai '+JSON.stringify(r));bad(r.sum==r.m&&r.m>0,'tổng nguyên liệu lệch '+r.sum+'/'+r.m);bad(r.it==1&&r.pit==1,'đồ Hiếm phải theo lúc xuất phát '+r.it);
await W(400);const t=await p.locator('#mc').textContent();bad(t.includes('Đoàn thám hiểm trở về')&&t.includes('Nhật ký')&&t.includes('vào Kho'),'bảng tổng kết thiếu');
const u=await E(()=>{const m=document.querySelector('#mc');return{ov:m.scrollWidth-m.clientWidth,c:m.querySelectorAll('.exp').length}});bad(u.ov<=0&&u.c==3,'tràn/thiếu ô '+JSON.stringify(u));await p.screenshot({path:`${O}/t104_${tag}_end.png`});
await p.click('#mc .mf [data-act=cclose]');await W(300);await E(()=>{__game.ev("tabH=''")});await W(300);await E(()=>document.querySelector('#tab .exc').scrollIntoView({block:'center'}));
await p.click('#tab .exc [data-act=exr]');await W(300);bad(await E(()=>__game.ev('mod'))=='exr','không mở lại được tổng kết');
// đang có hộp thoại khác thì không tự mở
const k=await E(()=>{const g=__game,S=g.S;g.doAct('cclose');g.ev("mod='bk'");S.hunters.forEach(h=>h.jn=false);S.hunters.slice(0,2).forEach(h=>g.doAct('exs',String(h.id)));g.doAct('exgo');S.ex.end=Date.now()-1;g.ev('exTick()');return g.ev('mod')});bad(k=='bk','tự mở đè lên hộp thoại khác '+k);
await p.close()}await b.close();console.log('errs',errs);process.exit(errs?1:0)})();
