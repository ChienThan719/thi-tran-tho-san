// Đợt BO: nhà riêng (thẻ thợ săn → Quản lý): cấp 30, giá = 10 × giá nâng Nhà trọ lên cấp 5, nghỉ hồi Thể lực nhanh ×1,5
const{chromium}=require('playwright');const O=process.env.OUT||'.';let errs=0;const bad=(c,m)=>{if(!c){errs++;console.log('LỖI',m)}};
(async()=>{const b=await chromium.launch();for(const[vw,vh,tag]of[[390,844,'phone'],[1024,1366,'ipad']]){const p=await b.newPage({viewport:{width:vw,height:vh}});p.on('pageerror',e=>{errs++;console.log('pageerror',e.message)});
await p.addInitScript(()=>{Storage.prototype.setItem=function(){}});await p.goto('file://'+require('path').resolve(__dirname,'../../game/index.html'));await p.waitForTimeout(700);const E=(f,a)=>p.evaluate(f,a),W=t=>p.waitForTimeout(t);
const c=await E(()=>{const g=__game,S=g.S;S.sgOn=false;S.gems=999;g.doAct('sum','10');g.doAct('close');S.gold=5e6;const h=S.hunters[0];h.lv=29;g.doAct('card',String(h.id));g.doAct('ctab','mng');return g.ev('hmC()')});
bad(c==3200000,'giá nhà sai '+c);await W(300);
let bt=p.locator('#mc .hmc button');bad((await bt.textContent()).includes('Cần cấp 30')&&await bt.isDisabled(),'cấp 29 vẫn mua được');
await E(()=>{const g=__game;g.S.hunters[0].lv=30;g.ev('modH=""');g.ev('renderCard()')});await W(300);bt=p.locator('#mc .hmc button');bad((await bt.textContent()).includes('3.200.000')||(await bt.textContent()).includes('3,2'),'nút giá sai '+await bt.textContent());
await E(()=>document.querySelector('#mc .hmc').scrollIntoView({block:'center'}));await W(150);await p.screenshot({path:`${O}/t100_${tag}_buy.png`});
const hb=await E(()=>document.querySelector('#mc .hmc button').getBoundingClientRect().height);bad(hb>=34,'nút nhỏ '+hb);
await bt.click();await W(300);const o=await E(()=>{const g=__game,S=g.S,h=S.hunters[0];const r={hm:h.hm,gold:S.gold,save:g.ev('SAVEK').includes('hm'),txt:document.querySelector('#mc .hmc').textContent};h.sta=h.mx.sta*.2;const t1=g.ev('svcT')(h,'inn');h.hm=0;const t0=g.ev('svcT')(h,'inn');h.hm=1;r.k=t0/t1;r.f=g.ev('svcT')(h,'food')==(h.hm=0,g.ev('svcT')(h,'food'));h.hm=1;h.st='in';h.inside='inn';h.t=100;r.st=g.ev('stTxt')(h);return r});
bad(o.hm==1&&o.gold>=1.8e6&&o.gold<1.81e6,'mua nhà sai '+JSON.stringify(o));bad(o.save,'chưa lưu nhà');bad(o.txt.includes('Đã có'),'thẻ chưa đổi '+o.txt);bad(Math.abs(o.k-1.5)<1e-9,'hồi thể lực phải nhanh ×1,5: '+o.k);bad(o.f,'nhà riêng không được đổi chỗ khác');bad(o.st.includes('nhà riêng'),'trạng thái sai '+o.st);
await W(200);await p.screenshot({path:`${O}/t100_${tag}_own.png`});const ov=await E(()=>{const m=document.querySelector('#mc');return m.scrollWidth-m.clientWidth});bad(ov<=0,'tràn ngang '+ov);
await p.close()}await b.close();console.log('errs',errs);process.exit(errs?1:0)})();
