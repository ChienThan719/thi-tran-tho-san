// Đợt BK: Kho lọc theo dòng phụ (chọn loại dòng + "có ít nhất N"), nút Kiểm tra máy trong Cài đặt (điện thoại + iPad)
const{chromium}=require('playwright');const O=process.env.OUT||'.';let errs=0;const bad=(c,m)=>{if(!c){errs++;console.log('LỖI',m)}};
(async()=>{const b=await chromium.launch();for(const[vw,vh,tag]of[[390,844,'phone'],[1024,1366,'ipad']]){const p=await b.newPage({viewport:{width:vw,height:vh}});p.on('pageerror',e=>{errs++;console.log('pageerror',e.message)});
await p.addInitScript(()=>{Storage.prototype.setItem=function(){}});await p.goto('file://'+require('path').resolve(__dirname,'../../game/index.html'));await p.waitForTimeout(700);const E=(f,a)=>p.evaluate(f,a),W=t=>p.waitForTimeout(t);
await E(()=>{const g=__game,S=g.S;S.sgOn=false;S.gems=999;g.doAct('sum','10');g.doAct('close');S.inv.length=0;
 const mk=(sl,subs)=>{const it=g.ev(`makeItem({z:1,tier:4,slot:'${sl}'})`);it.subs=subs.map(a=>[a,10]);S.inv.push(it)};
 mk('ring',['crit','atk','cdmg','aspd']);mk('ring',['crit','hp']);mk('nek',['atk']);mk('glv',['crit','atk','cdmg','aspd','eva']);mk('arm',['hp','def','dr']);mk('pant',[]);g.openTab('store',1);g.doAct('stab','eq')});await W(300);
const vis=()=>E(()=>[...document.querySelectorAll('#tab .gt .gti')].map(e=>__game.S.inv.findIndex(i=>i.id==+e.dataset.v)).sort().join(','));
bad(await vis()=='0,1,2,3,4,5','ban đầu phải đủ 6 món');await p.click('#tab [data-act=ksfo]');await W(200);bad(await p.locator('#tab .ksf').count()==1,'không mở bảng lọc');
// chưa chọn loại: số dòng phụ
await p.click('#tab [data-act=ksfn][data-v="4"]');await W(150);bad(await vis()=='0,3','≥4 dòng phụ sai '+await vis());
await p.click('#tab [data-act=ksfn][data-v="5"]');await W(150);bad(await vis()=='3','5 dòng phụ sai '+await vis());
// chọn CRIT + ATK: ít nhất 1 / ít nhất 2
await p.click('#tab [data-act=ksfk][data-v=crit]');await p.click('#tab [data-act=ksfk][data-v=atk]');await W(150);bad(await E(()=>__game.S.kSf.n)==2,'chọn 2 loại phải giới hạn N ≤ 2');bad(await p.locator('#tab [data-act=ksfn][data-v="3"]').isDisabled(),'N=3 phải bị khóa');
bad(await vis()=='0,3','CRIT+ATK đủ 2 sai '+await vis());await p.click('#tab [data-act=ksfn][data-v="1"]');await W(150);bad(await vis()=='0,1,2,3','CRIT hoặc ATK sai '+await vis());
bad((await p.locator('#tab .gt').nth(0).textContent()).includes('✓'),'ô thiếu dòng khớp');
const cnt=await E(()=>document.querySelector('#tab [data-act=ksfk][data-v=crit] small').textContent);bad(cnt=='3','đếm CRIT sai '+cnt);
// kết hợp lọc loại đồ
await p.click('#tab .fch [data-act=sfil][data-v=ring]');await W(150);bad(await vis()=='0,1','lọc nhẫn + dòng phụ sai '+await vis());await p.click('#tab .fch [data-act=sfil][data-v=all]');
// chọn hết chỉ chọn món đang hiện
await p.click('#tab [data-act=ksm]');await p.click('#tab [data-act=ksa]');bad(await E(()=>__game.ev('kSel.size'))==4,'chọn hết phải theo bộ lọc');await p.click('#tab [data-act=ksx]');
await p.click('#tab [data-act=ksfo]').catch(()=>{});await W(100);if(!await p.locator('#tab .ksf').count())await p.click('#tab [data-act=ksfo]');await W(150);await p.screenshot({path:`${O}/t96_${tag}_ksf.png`});
const o=await E(()=>{const t=document.getElementById('tab');return{o:t.scrollWidth-t.clientWidth,h:Math.min(...[...t.querySelectorAll('.ksf button')].filter(e=>e.getBoundingClientRect().width).map(e=>e.getBoundingClientRect().height))}});bad(o.o<=0&&o.h>=34,'tràn/nút nhỏ '+JSON.stringify(o));
await p.click('#tab [data-act=ksf0]');await W(150);bad(await vis()=='0,1,2,3,4,5','Bỏ lọc không trả đủ');
// kiểm tra máy
await E(()=>__game.openTab('set',1));await W(200);const cb=await E(()=>[__game.ev('VS'),__game.cam().z]);await p.click('#tab [data-act=perfgo]');await W(500);bad(await E(()=>__game.ev('perf.st'))=='run','chưa chạy kiểm tra');
for(let i=0;i<40&&await E(()=>__game.ev('perf.st'))!='done';i++)await W(500);bad(await E(()=>__game.ev('mod'))=='perf','không hiện kết quả');
const t=await E(()=>document.getElementById('perfT').value);console.log(tag,t.replace(/\n/g,' | '));for(const k of['Máy','Khung hình','Ảnh nền','Mở game'])bad(t.includes(k+':'),'thiếu '+k);bad(/[\d,]+ khung\/giây/.test(t),'thiếu số khung/giây');
const ca=await E(()=>[__game.ev('VS'),__game.cam().z]);bad(ca[0]==cb[0]&&Math.abs(ca[1]-cb[1])<.01,'không trả lại camera '+cb+' → '+ca);await p.screenshot({path:`${O}/t96_${tag}_perf.png`});await E(()=>__game.doAct('cclose'));
await p.close()}await b.close();console.log('errs',errs);process.exit(errs?1:0)})();
