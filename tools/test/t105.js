// Đợt BU: Thống kê thị trấn (Hội quán) — vàng thị trấn mỗi giờ (24 giờ), quái mỗi ngày (14 ngày), top đóng góp 7 ngày, bấm cột xem số, dạng bảng, tự dọn số liệu cũ
const{chromium}=require('playwright');const O=process.env.OUT||'.';let errs=0;const bad=(c,m)=>{if(!c){errs++;console.log('LỖI',m)}};
(async()=>{const b=await chromium.launch();for(const[vw,vh,tag]of[[390,844,'phone'],[1024,1366,'ipad']]){const p=await b.newPage({viewport:{width:vw,height:vh}});p.on('pageerror',e=>{errs++;console.log('pageerror',e.message)});
await p.addInitScript(()=>{Storage.prototype.setItem=function(){}});await p.goto('file://'+require('path').resolve(__dirname,'../../game/index.html'));await p.waitForTimeout(700);const E=(f,a)=>p.evaluate(f,a),W=t=>p.waitForTimeout(t);
const o=await E(()=>{const g=__game,S=g.S,ev=g.ev;S.sgOn=false;S.gems=999;g.doAct('sum','10');g.doAct('close');g.tick=()=>{};const h=S.hunters[0];ev('stTick()');
 const hk=ev('stHK()'),dk=ev('stDK()'),H0=(S.st.h[hk]||[0,0]).slice(),D0=(S.st.d[dk]||[0,0]).slice();ev('earn')(1000);ev('gain')(h,500);h.kills+=3;S.kills+=3;ev('stTick()');
 const H=S.st.h[hk],D=S.st.d[dk],P=S.st.p[dk][h.id];S.st.h[hk-50]=[9,9];S.st.d['2000-01-01']=[1,1];for(let i=1;i<20;i++){S.st.d['2026-0'+(i<10?1:2)+'-'+String(i).padStart(2,'0')]=[1,1]}S.st.p['2000-01-01']={};S.st.p[(()=>{const d=new Date();d.setDate(d.getDate()-6);return ev('stDK')(d)})()]={};
 const R=Math.random;Math.random=()=>0;ev('stTick()');Math.random=R;
 return{h:[H[0]-H0[0],H[1]-H0[1]],d:[D[0]-D0[0],D[1]-D0[1]],p:P.slice(0,2).join(),nm:P[2]==h.name,old:!(hk-50 in S.st.h)&&!('2000-01-01' in S.st.d)&&!('2000-01-01' in S.st.p),nd:Object.keys(S.st.d).length,np:Object.keys(S.st.p).length,name:h.name}});
bad(o.h.join()=='1000,3'&&o.d.join()=='1000,3','ghi giờ/ngày sai '+JSON.stringify(o));bad(o.p=='3,500'&&o.nm,'ghi đóng góp sai '+o.p);bad(o.old&&o.nd<=14&&o.np==2,'chưa dọn số liệu cũ '+JSON.stringify(o));
await E(()=>__game.openTab('hall',1));await W(400);await p.click('#tab [data-act=stopen]');await W(400);
bad(await p.locator('#mc .stc').nth(0).locator('.stb').count()==24&&await p.locator('#mc .stc').nth(1).locator('.stb').count()==14,'số cột sai');
const t=await p.locator('#mc').textContent();bad(t.includes(o.name)&&t.includes('Quái hôm nay'),'thiếu ô số / top đóng góp');
const c0=await p.locator('#mc .stcap').first().textContent();await p.locator('#mc .stc').first().locator('.stb').nth(5).click();await W(200);const c1=await p.locator('#mc .stcap').first().textContent();bad(c0!=c1&&/: 0 vàng/.test(c1),'bấm cột không đổi chú thích '+c0+' | '+c1);
const u=await E(()=>{const m=document.querySelector('#mc .mb');return{ov:m.scrollWidth-m.clientWidth,bw:document.querySelector('#mc .stb').getBoundingClientRect().width,ch:document.querySelector('#mc .stc').getBoundingClientRect().height}});bad(u.ov<=0,'tràn ngang '+u.ov);bad(u.bw>=8,'cột quá hẹp '+u.bw);bad(u.ch>=110,'biểu đồ bị ép thấp '+u.ch);
await p.screenshot({path:`${O}/t105_${tag}.png`});await p.click('#mc [data-act=stt]');await W(200);bad(await p.locator('#mc .stt').count()==3,'dạng bảng thiếu');await E(()=>document.querySelector('#mc .stt').scrollIntoView());await p.screenshot({path:`${O}/t105_${tag}_tb.png`});
await p.close()}await b.close();console.log('errs',errs);process.exit(errs?1:0)})();
