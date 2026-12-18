// Đợt BI: Kho lọc theo từng loại đồ, sắp xếp, khóa đồ, chọn nhiều để phân rã, nhãn "Mới" + chấm đỏ; Lò rèn lọc theo loại (điện thoại + iPad)
const{chromium}=require('playwright');const O=process.env.OUT||'.';let errs=0;const bad=(c,m)=>{if(!c){errs++;console.log('LỖI',m)}};
(async()=>{const b=await chromium.launch();for(const[vw,vh,tag]of[[390,844,'phone'],[1024,1366,'ipad']]){const p=await b.newPage({viewport:{width:vw,height:vh}});p.on('pageerror',e=>{errs++;console.log('pageerror',e.message)});
await p.addInitScript(()=>{Storage.prototype.setItem=function(){}});await p.goto('file://'+require('path').resolve(__dirname,'../../game/index.html'));await p.waitForTimeout(700);const E=(f,a)=>p.evaluate(f,a),W=t=>p.waitForTimeout(t),shot=n=>p.screenshot({path:`${O}/t94_${tag}_${n}.png`});
await E(()=>{const g=__game,S=g.S;S.sgOn=false;S.gems=999;S.D=7;S.maxD=7;S.bl.smith=5;g.doAct('sum','10');g.doAct('close');S.inv.length=0;g.tick=()=>{};
 const SL=['wpn','arm','pant','glv','nek','ring','helm','belt'];for(let i=0;i<24;i++){const it=g.ev(`makeItem({z:${i%3},tier:${i%6},slot:'${SL[i%8]}',cls:${i%8?null:"'war'"}})`);it.q=i%5;S.inv.push(it)}S.kSeen=S.nit;g.ev('kOpenT=null')});
const ids=()=>E(()=>[...document.querySelectorAll('#tab .gt .gti')].map(e=>+e.dataset.v));
// chấm đỏ Kho khi có đồ mới, nhãn Mới trong Kho, mở Kho thì chấm đỏ tắt
await E(()=>{const g=__game,it=g.ev("makeItem({z:1,tier:2,slot:'ring'})");g.S.inv.push(it);window.NEW=it.id});await W(1300);bad(await E(()=>document.getElementById('nStore').classList.contains('new')),'thiếu chấm đỏ Kho');
await E(()=>{const g=__game;g.openTab('store',1);g.doAct('stab','eq')});await W(1300);bad(await p.locator('#tab .gt .nw').count()==1,'nhãn Mới phải đúng 1 món');bad(!await E(()=>document.getElementById('nStore').classList.contains('new')),'mở Kho chưa tắt chấm đỏ');
// lọc theo từng loại
const ch=await E(()=>[...document.querySelectorAll('#tab .fch button')].map(b=>b.dataset.v+':'+b.textContent));bad(ch.length==9,'thiếu ô lọc '+ch);
for(const[k,n]of[['wpn',3],['arm',3],['pant',3],['glv',3],['nek',3],['ring',4],['helm',3],['belt',3]]){await p.click(`#tab .fch [data-v=${k}]`);await W(120);const L=await E(k=>[...document.querySelectorAll('#tab .gt .gti')].map(e=>__game.S.inv.find(i=>i.id==+e.dataset.v).slot),k);bad(L.length==n&&L.every(s=>s==k),`lọc ${k} sai ${L}`)}
await p.click('#tab .fch [data-v=all]');await W(120);
await p.click('#tab .fch [data-v=helm]');await W(120);await p.click('#tab [data-act=fOpen]');await W(200);bad(await E(()=>__game.ev('mod'))=='forge','Mũ → mở Lò rèn');await E(()=>{__game.doAct('cclose');__game.openTab('store',1)});await p.click('#tab .fch [data-v=all]');await W(120);
// sắp xếp
const srt=async()=>{await p.click('#tab [data-act=ksort]');await W(150);return E(()=>[...document.querySelectorAll('#tab .gt .gti')].map(e=>__game.S.inv.find(i=>i.id==+e.dataset.v)))};
let L=await srt();bad(L.every((x,i)=>!i||L[i-1].q>=x.q),'sắp theo chất lượng sai');await srt();bad(await E(()=>{const v=[...document.querySelectorAll('#tab .gt .gti')].map(e=>__game.ev('ev')(__game.S.inv.find(i=>i.id==+e.dataset.v)));return v.every((x,i)=>!i||v[i-1]>=x)}),'sắp theo chỉ số sai');L=await srt();bad(L.every((x,i)=>!i||L[i-1].id>x.id),'sắp mới nhất sai');await srt();

// khóa: không phân rã được, kể cả phân rã đồ kém
const lk=await E(()=>{const g=__game,it=g.S.inv.find(i=>i.q<=1);g.doAct('idet',String(it.id));return it.id});await W(150);await p.locator('#mc [data-act=ilk]').click();await W(150);bad(await E(id=>!!__game.S.inv.find(i=>i.id==id).lock,lk),'khóa không chạy');bad(await p.locator('#mc [data-act=ds]').count()==0,'đồ khóa vẫn có nút phân rã');await E(()=>__game.doAct('idclose'));await W(200);
bad(await p.locator(`#tab .gt:has([data-v="${lk}"]) .lkd`).count()==1,'ô đồ khóa thiếu 🔒');await p.click('#tab [data-act=dsj]');await p.click('#tab [data-act=dsj]');await W(150);bad(await E(id=>!!__game.S.inv.find(i=>i.id==id),lk),'phân rã đồ kém xóa cả đồ khóa');
// chọn nhiều
const n0=await E(()=>__game.S.inv.length);await p.click('#tab [data-act=ksm]');await W(150);await shot('sel0');const T=p.locator('#tab .gt [data-act=ksel]');await T.nth(0).click();await T.nth(2).click();await T.nth(3).click();await T.nth(3).click();await W(150);
bad((await p.locator('#tab .kbar b').textContent()).includes('Đã chọn 2'),'đếm chọn sai');bad(await p.locator('#tab .gt.sel').count()==2,'ô đã chọn chưa sáng');await E(()=>document.querySelector('#tab .gt.sel').scrollIntoView({block:'center'}));await W(150);await shot('sel');
const kb=await E(()=>{const t0=document.querySelector('#tab');t0.scrollTop=t0.scrollHeight;const k=document.querySelector('#tab .kbar').getBoundingClientRect(),t=document.querySelector('#tab').getBoundingClientRect();return [k.top,t.top,k.bottom,t.bottom]});bad(kb[0]>=kb[1]-12&&kb[2]<=kb[3],'thanh chọn không dính ở trên '+kb);
await p.click('#tab [data-act=ksd]');await W(100);bad(await E(()=>__game.S.inv.length)==n0,'chưa xác nhận đã phân rã');await p.click('#tab [data-act=ksd]');await W(150);bad(await E(()=>__game.S.inv.length)==n0-2,'phân rã nhiều sai');
await p.click('#tab [data-act=ksm]');await p.click('#tab [data-act=ksa]');await W(150);const ns=await E(()=>__game.ev('kSel.size'));bad(ns==n0-3,'chọn hết phải bỏ đồ khóa '+ns);await p.click('#tab [data-act=ksx]');await W(100);bad(await E(()=>__game.ev('kSel'))==null,'Xong không thoát');
// tràn ngang, nút đủ lớn
const r=await E(()=>{const t=document.querySelector('#tab');return{o:t.scrollWidth-t.clientWidth,h:Math.min(...[...t.querySelectorAll('.fch button,.row button')].map(e=>e.getBoundingClientRect().height))}});bad(r.o<=0&&r.h>=33.5,'tràn/nút nhỏ '+JSON.stringify(r));await E(()=>document.querySelector('#tab').scrollTop=0);await W(100);await shot('kho');
// lò rèn lọc theo loại
await E(()=>{const g=__game;g.doAct('fOpen','');g.doAct('ftab','enh');g.doAct('ffil','ring')});await W(200);const fr=await E(()=>[...document.querySelectorAll('#mc .gt .gti')].map(e=>__game.ev('findIt('+e.dataset.v+')[0].slot')));bad(fr.length>0&&fr.every(s=>s=='ring'),'lò rèn lọc sai '+fr);await shot('forge');await E(()=>__game.doAct('ffil','all'));
await p.close()}await b.close();console.log('errs',errs);process.exit(errs?1:0)})();
