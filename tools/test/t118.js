// Công thành không làm đứng game: thợ săn đi giữ thành ghi "Ra giữ thành"/"Giữ thành" ở tab Thợ săn, thẻ thợ săn và tab Ngục (trước đây tìm tên khu săn -1 → lỗi, vòng lặp game dừng); lưới an toàn: một lỗi trong vòng lặp không làm dừng game, hiện thông báo + ghi Nhật ký một lần; điện thoại và iPad (env OUT = thư mục ảnh)
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const O=process.env.OUT||require('os').tmpdir();let errs=[];const bad=(c,m)=>{if(!c)errs.push(m)};
for(const [vw,vh,tag] of [[390,844,'phone'],[1024,1366,'ipad']]){const p=await b.newPage({viewport:{width:vw,height:vh}});const pe=[];p.on('pageerror',e=>pe.push(e.message));
await p.addInitScript(()=>{Storage.prototype.setItem=function(){}});
await p.goto('file://'+require('path').resolve(__dirname,'../../game/index.html'));await p.waitForTimeout(800);
await p.evaluate(()=>{const g=__game,S=g.S;S.sgOn=false;S.askF=false;S.D=4;S.maxD=4;S.hall=6;S.gems=99999;S.gold=1e8;g.doAct('close');g.doAct('sum','10');g.doAct('close');
 S.hunters.forEach(h=>{h.lv=60;h.aw=3;g.recalc(h);for(const k of['hp','sat','mood','sta'])h[k]=h.mx[k]});for(let i=0;i<1200;i++)g.tick(.05);g.ev('sgWarn(true)');for(let i=0;i<20;i++)g.tick(.05);g.openTab('hunters')});
// vòng lặp thật phải chạy tiếp khi đang mở tab Thợ săn lúc báo động
const t0=await p.evaluate(()=>__game.S.sg.t);await p.waitForTimeout(1500);
const a=await p.evaluate(()=>{const g=__game,S=g.S,w=S.hunters.find(h=>h.zone==-1&&h.st=='walk'&&h.goal=='field');return{t:S.sg.t,st:S.sg.st,w:!!w,tab:document.getElementById('tab').textContent,id:w&&w.id}});
bad(a.st=='warn'&&a.t<t0-.5,tag+' đồng hồ báo động không chạy '+t0+'→'+a.t);bad(a.w,tag+' không có thợ săn đang ra giữ thành');bad(a.tab.includes('Ra giữ thành'),tag+' tab Thợ săn thiếu "Ra giữ thành"');
if(tag=='ipad')await p.screenshot({path:O+'/t118_'+tag+'_tho_san.png'});
const c=await p.evaluate(id=>{const g=__game;g.doAct('card',id);g.ev("modH=''");g.ev('renderCard()');const t=document.getElementById('ov').textContent;g.doAct('close');g.openTab('dg');return{c:t,d:document.getElementById('tab').textContent}},a.id);
await p.waitForTimeout(600);const d=await p.evaluate(()=>document.getElementById('tab').textContent);
bad(c.c.includes('giữ thành'),tag+' thẻ thợ săn thiếu chữ giữ thành');bad(d.includes('giữ thành')&&d.includes('Vào Ngục'),tag+' tab Ngục không hiện đủ');
// đợt quái: thợ săn đánh ở cổng → "Giữ thành"
// đọc ngay trong cùng một lần (máy nhanh: chờ thật vài trăm ms là đợt quái đã bị đánh xong)
const e=await p.evaluate(()=>{const g=__game,S=g.S;S.sg.t=.01;for(let i=0;i<2400&&!(i>100&&S.hunters.some(h=>h.zone==-1&&h.st=='hunt'));i++)g.tick(.05);g.openTab('hunters');g.ev("tabH='';renderTab()");return{st:S.sg.st,n:S.hunters.filter(h=>h.zone==-1&&h.st=='hunt').length,tab:document.getElementById('tab').textContent}});
bad(e.st=='wave'&&e.n>0,tag+' không có ai đang giữ thành '+JSON.stringify(e.st)+' '+e.n);bad(e.tab.includes('Giữ thành'),tag+' tab Thợ săn thiếu "Giữ thành"');
// lưới an toàn: cố tình gây lỗi 1 lần trong vòng lặp
await p.evaluate(()=>{const g=__game;g.ev("window.__h0=hud;hud=function(){hud=window.__h0;throw new Error('thử lưới an toàn')}")});
const k0=await p.evaluate(()=>__game.S.sg.t);await p.waitForTimeout(1200);
const f=await p.evaluate(()=>({t:__game.S.sg.t,log:__game.S.log.filter(x=>x.includes('thử lưới an toàn')).length,toast:document.getElementById('toast').textContent}));
bad(f.t<k0-.3,tag+' vòng lặp dừng sau lỗi');bad(f.log==1,tag+' Nhật ký ghi lỗi '+f.log+' lần');bad(f.toast.includes('Lỗi game: thử lưới an toàn'),tag+' không hiện thông báo lỗi');
if(tag=='ipad')await p.screenshot({path:O+'/t118_'+tag+'_luoi_an_toan.png'});
const pe2=pe.filter(m=>m!='thử lưới an toàn');bad(pe.length-pe2.length==1,tag+' lỗi thử phải ném lại đúng 1 lần, có '+(pe.length-pe2.length));for(const m of pe2)errs.push(tag+' pageerror: '+m);
console.log(tag,JSON.stringify({t0:Math.round(t0),t:Math.round(a.t),wave:e.n,toast:f.toast.slice(0,70)}));await p.close()}
console.log('ERR',errs);await b.close();process.exit(errs.length?1:0)})();
